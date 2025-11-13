import React from 'react';

const AgentList = ({ agents, loading, error, selectedAgent, onSelectAgent, onRefresh }) => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-3 border-b pb-2 text-gray-800 flex justify-between items-center">
        Lista de Agentes
        <button onClick={onRefresh} className="text-blue-600 hover:text-blue-800 text-sm p-1 rounded-md hover:bg-gray-100 transition">
            â†» Recargar
        </button>
      </h3>
      
      {loading && <div className="text-center py-4 text-blue-600">Cargando agentes...</div>}
      {error && <div className="text-red-500 p-2 bg-red-100 rounded-md text-sm">{error}</div>}
      
      {!loading && !error && agents.length === 0 && (
        <div className="text-center py-4 text-gray-500">No se encontraron agentes.</div>
      )}

      {!loading && !error && agents.length > 0 && (
        <div className="space-y-1 max-h-96 overflow-y-auto">
          {agents.map((agent) => (
            <div
              key={agent.name}
              onClick={() => onSelectAgent(agent.name)}
              className={`flex items-center justify-between p-3 cursor-pointer rounded-md transition duration-150 ease-in-out
                ${selectedAgent === agent.name 
                  ? 'bg-blue-100 border border-blue-400 shadow-inner' 
                  : 'hover:bg-gray-100'
                }`}
            >
              <div>
                <p className="font-medium text-gray-900 text-sm">{agent.displayName}</p>
                <p className="text-xs text-gray-500 font-mono overflow-hidden text-ellipsis whitespace-nowrap">{agent.name.split('/').pop()}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-semibold ${agent.status === 'READY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {agent.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentList;