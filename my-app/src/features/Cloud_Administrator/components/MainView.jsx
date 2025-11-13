import React, { useState, useEffect } from 'react';
import { API_BASE_URL, GLOBAL_CONFIG } from '../../../AppConfig.js';

const MainView = ({ navigate, config, apiUrl }) => {
    const [agentsList, setAgentsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAgents = async () => {
            setLoading(true);
            setError(null);
            try {
                const url = `${apiUrl}/listAgents?projectId=${config.PROJECT_ID}&locationId=${config.LOCATION_LOCATION_ID}`;
                
                const response = await fetch(url);
                
                if (!response.ok) {
                    const errorJson = await response.json();
                    throw new Error(errorJson.message || `Error HTTP: ${response.status}`);
                }

                const data = await response.json();
                setAgentsList(data); 
            } catch (e) {
                setError(`Error al cargar agentes: ${e.message}`);
                setAgentsList([]); 
            } finally {
                setLoading(false);
            }
        };
        fetchAgents();
    }, [config.PROJECT_ID, config.LOCATION_ID, apiUrl]);


    const handleAgentClick = (agent) => {
        navigate('agentDetails', agent);
    };

    return (
        <div>
            <div className="gcc-view-header">
                <h2 style={{ fontSize: '1.5em', fontWeight: 'normal', margin: 0 }}>
                    Aplicaciones basadas en IA
                </h2>
                <button 
                    className="gcc-button-primary"
                    onClick={() => navigate('createAgent')}
                >
                    <span className="gcc-create-icon">+</span> Crear App
                </button>
            </div>

            <div style={{ padding: '0 0 15px' }}>
                <p>Mostrando agentes para **{config.PROJECT_ID}** ({config.LOCATION_ID})</p>
                <p style={{ fontSize: '0.9em', color: '#666' }}>
                    Gestione y configure sus aplicaciones de IA conversacional.
                </p> 
            </div>

            <h3>Agentes Activos ({agentsList.length})</h3>
            {error && <div className="gcc-message gcc-error">⚠️ {error}</div>}
            
            {loading ? (
                <p>Cargando lista de agentes...</p>
            ) : agentsList.length === 0 ? (
                <p className="gcc-card" style={{padding: '15px', textAlign: 'center'}}>
                    No se encontraron agentes activos en esta ubicación.
                </p>
            ) : (
                <div className="gcc-agent-grid">
                    {agentsList.map((agent) => (
                        <div 
                            key={agent.name} 
                            onClick={() => handleAgentClick(agent)}
                            className="gcc-agent-card"
                        >
                            <h4>{agent.displayName}</h4>
                            <p><strong>Resource ID:</strong> {agent.name.split('/').pop()}</p>
                            <p><strong>Ubicación:</strong> {config.LOCATION_ID}</p>
                            <p><strong>Estado:</strong> 
                                <span className={agent.status === 'READY' ? 'gcc-status-ready' : 'gcc-status-error'}>
                                    {agent.status === 'READY' ? '✔️ Activo' : '❌ Error'}
                                </span>
                            </p>
                            <p style={{marginTop: '15px', textAlign: 'right', fontSize: '0.8em', color: '#9aa0a6'}}>
                                {/* Aquí puedes agregar una fecha si la API la proporciona */}
                                Tipo: Chat
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MainView;