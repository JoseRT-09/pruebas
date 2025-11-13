import DataStoreCreator from "./components/DataStoreCreator";

const DataStoresPage = () => (
    <div className="min-h-full">
        <h2 className="text-2xl font-medium mb-4 border-b pb-2 text-gray-900">
            Almacenes de Datos (Discovery Engine)
        </h2>
        <DataStoreCreator />
    </div>
);
export default DataStoresPage;