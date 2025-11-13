import React, { useState, useEffect, useMemo } from 'react';
import { API_BASE_URl} from '../../AppConfig';

const AgentDetailsView = ({ navigate, apiUrl, agentNameResource }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            if (!agentNameResource) {
                setError("Resource Name no proporcionado.");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);
            
            try {
                const url = `${apiUrl}/agentDetails?agentNameResource=${agentNameResource}`;
                const response = await fetch(url);
                
                if (!response.ok) {
                    const errorData = await response.json(); 
                    throw new Error(errorData.error || `Error HTTP: ${response.status}`);
                }

                const data = await response.json();
                setDetails(data);

            } catch (e) {
                setError(`Error al obtener detalles: ${e.message}`);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [apiUrl, agentNameResource]);

    const kbInfo = useMemo(() => {
        if (!details) return null;
        const engineName = details.connectedDataStoreEngine; 
        const isConnected = !!engineName && engineName.length > 0;
        
        return {
            isConnected, 
            message: isConnected ? 'Conectado a Base de Conocimiento' : 'No conectado',
            fullResource: engineName,
            engineId: isConnected ? engineName.split('/').pop() : 'N/A'
        };
    }, [details]);

    if (loading) return <p className="gcc-message" style={{backgroundColor: '#e0f2f7', color: '#01579b'}}>Cargando detalles del agente...</p>;
    if (error) return <div className="gcc-message gcc-error">âš ï¸ {error}</div>;
    if (!details) return <p className="gcc-message gcc-error">No se encontraron detalles para el agente.</p>;

    return (
        <div>
            <h2 style={{ color: '#007bff' }}>Interfaz del Agente: {details.displayName}</h2>
            <div className="gcc-details-box">
                <h3>Resumen y ConfiguraciÃ³n</h3>
                <hr style={{ margin: '10px 0' }} />
                
                <p><strong>Resource Name:</strong> <code className="gcc-resource-name">{details.name}</code></p>
                <p><strong>UbicaciÃ³n:</strong> {details.name.split('/')[3]}</p>
                <p><strong>Idioma por Defecto:</strong> {details.defaultLanguageCode}</p>
                <p><strong>Zona Horaria:</strong> {details.timeZone}</p>
                <p><strong>Estado:</strong> <span className={details.status === 'READY' ? 'gcc-status-ready' : 'gcc-status-error'}>{details.status}</span></p>

                <h3 style={{ marginTop: '20px', fontSize: '1.1em', color: '#333' }}>AlmacÃ©n de Datos Conectado</h3>
                <p>
                    <strong>ConexiÃ³n:</strong> {kbInfo.message}
                </p>
                {kbInfo.isConnected && (
                    <>
                        <p><strong>Engine ID:</strong> {kbInfo.engineId}</p>
                        <p className="gcc-resource-name">
                            {kbInfo.fullResource}
                        </p>
                    </>
                )}

                <h3 style={{ marginTop: '20px', fontSize: '1.1em', color: '#333' }}>Acciones</h3>
                <button 
                    className="gcc-button-primary"
                    style={{ backgroundColor: '#ffc107', color: '#333', marginRight: '10px' }}
                    onClick={() => alert(`Indexando nuevo documento para ${details.displayName}`)}
                >
                    Indexar Nuevo Documento
                </button>
                <button className="gcc-button-primary" onClick={() => navigate('main')} style={{ backgroundColor: '#6c757d' }}>
                    Volver a Aplicaciones
                </button>
            </div>
        </div>
    );
};

export default AgentDetailsView;