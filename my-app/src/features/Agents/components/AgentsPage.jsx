import React, { useState, useEffect } from 'react';
import AgentList from './AgentsList';
import AgentDetails from './AgentsDetails';
import { GLOBAL_CONFIG } from '../../../AppConfig';

const DEFAULT_PROJECT_ID = GLOBAL_CONFIG.projectId;
const DEFAULT_LOCATION_ID = GLOBAL_CONFIG.locationId; 

const AgentsPage = () => {
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null); // agentNameResource
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/listAgents?projectId=${DEFAULT_PROJECT_ID}&locationId=${DEFAULT_LOCATION_ID}`
      );
      
      const data = await response.json();
      
      if (data[0] && data[0].status === "ERROR") {
        throw new Error(data[0].displayName);
      }
      
      setAgents(data);
      if (data.length > 0 && !selectedAgent) {
        setSelectedAgent(data[0].name); 
      }
    } catch (e) {
      setError("Error al listar agentes: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full space-y-6">
      <h2 className="text-3xl font-light text-gray-800 border-b pb-2">
        Aplicaciones (Agentes de IA)
      </h2>
      
      {/* Barra de Herramientas Principal */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <button 
          onClick={() => { /* Esto deberÃ­a cambiar la vista a DataStoresPage */ }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-md"
        >
          + CREAR APLICACIÃ“N DE AGENTE
        </button>
        <span className="text-sm text-gray-500">
            Ãšltima SincronizaciÃ³n: {new Date().toLocaleTimeString()}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna de Listado de Agentes (1/3) */}
        <div className="lg:col-span-1 border border-gray-200 rounded-lg shadow-md bg-white overflow-hidden">
          <AgentList 
            agents={agents} 
            loading={loading} 
            error={error}
            selectedAgent={selectedAgent}
            onSelectAgent={setSelectedAgent}
            onRefresh={fetchAgents}
          />
        </div>
        
        {/* Columna de Detalles del Agente (2/3) */}
        <div className="lg:col-span-2">
          {selectedAgent ? (
            <AgentDetails 
              agentNameResource={selectedAgent}
              projectId={DEFAULT_PROJECT_ID}
              locationId={DEFAULT_LOCATION_ID}
            />
          ) : (
            <div className="p-6 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 shadow-md">
              Selecciona un agente de la lista para ver o modificar sus detalles.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentsPage;