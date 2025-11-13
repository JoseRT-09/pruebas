import React from 'react';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { 
      name: 'Agentes de IA', 
      key: 'agentes', 
      icon: '🤖',
      description: 'Apps conversacionales'
    },
    { 
      name: 'Buckets Storage', 
      key: 'buckets', 
      icon: '☁️',
      description: 'Almacenamiento cloud'
    },
    { 
      name: 'Almacén de Datos', 
      key: 'dataStores', 
      icon: '💾',
      description: 'Bases de conocimiento'
    },
  ];

  return (
    <aside className="flex flex-col w-64 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 shadow-2xl">
      
      {/* Logo Section */}
      <div className="flex items-center justify-center h-16 border-b border-slate-700 bg-slate-900/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Macrobot
          </span>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2 custom-scrollbar-dark">
        {navItems.map((item) => {
          const isActive = currentPage === item.key;
          
          return (
            <button
              key={item.key}
              onClick={() => setCurrentPage(item.key)}
              className={`
                group relative w-full flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-300 ease-in-out
                ${isActive 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/50 scale-[1.02]' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white hover:scale-[1.01]'
                }
              `}
            >
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full shadow-lg"></div>
              )}
              
              {/* Icon */}
              <span className={`text-2xl transition-transform duration-300 ${
                isActive ? 'scale-110' : 'group-hover:scale-110'
              }`}>
                {item.icon}
              </span>
              
              {/* Text Content */}
              <div className="flex flex-col items-start flex-1 min-w-0">
                <span className={`text-sm font-semibold truncate w-full ${
                  isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                }`}>
                  {item.name}
                </span>
                <span className={`text-xs truncate w-full ${
                  isActive ? 'text-blue-100' : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {item.description}
                </span>
              </div>
              
              {/* Hover Effect Overlay */}
              {!isActive && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/0 to-indigo-600/0 group-hover:from-blue-600/10 group-hover:to-indigo-600/10 transition-all duration-300 pointer-events-none"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar-dark::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar-dark::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar-dark::-webkit-scrollbar-thumb {
          background: rgba(71, 85, 105, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar-dark::-webkit-scrollbar-thumb:hover {
          background: rgba(71, 85, 105, 0.8);
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;