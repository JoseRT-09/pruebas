import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

// Layout Principal (el shell de la aplicación)
const MainLayout = ({ children, currentPage, setCurrentPage }) => {
  // Items de navegación con sus títulos completos
  const navItems = [
    { name: 'Agentes de IA', key: 'agentes', icon: '🤖' },
    { name: 'Buckets Storage', key: 'buckets', icon: '☁️' },
    { name: 'Almacén de Datos', key: 'dataStores', icon: '💾' },
  ];
  
  const currentTitle = navItems.find(item => item.key === currentPage)?.name || 'Dashboard';
    
  return (
    <div className="flex h-screen bg-slate-100 text-slate-800 font-sans overflow-hidden">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
      />
      
      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        
        {/* Header */}
        <Header title={currentTitle} />
        
        {/* Main Content with Custom Scrollbar */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gradient-to-br from-slate-50 to-blue-50 custom-scrollbar">
          {/* Content Container with max width and padding */}
          <div className="min-h-full">
            {children}
          </div>
        </main>
      </div>

      {/* Global Custom Scrollbar Styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default MainLayout;