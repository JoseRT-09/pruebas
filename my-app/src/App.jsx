import React, { useState } from 'react';
import MainLayout from './components/layout';
import AgentsPage from './features/Agents/components/AgentsPage';
import BucketManager from './features/Buckets/components/BucketManager';
import DataStoreCreator from './features/DataStore/components/DataStoreCreator';

const VIEWS = {
  AGENTS: 'agentes',
  BUCKETS: 'buckets',
  DATA_STORES: 'dataStores',
};

function App() {
  const [currentView, setCurrentView] = useState(VIEWS.AGENTS);

  const renderContent = () => {
    switch (currentView) {
      case VIEWS.AGENTS:
        return <AgentsPage />;
      case VIEWS.BUCKETS:
        return <BucketManager />;
      case VIEWS.DATA_STORES:
        return <DataStoreCreator />;
      default:
        return (
          <div className="p-6 text-xl text-gray-600">
            Selecciona una opción del menú lateral para comenzar a gestionar tus recursos.
          </div>
        );
    }
  };

  return (
    <MainLayout
      currentPage={currentView}
      setCurrentPage={setCurrentView}
    >
      {renderContent()}
    </MainLayout>
  );
}

export default App;