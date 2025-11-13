import React, { useState } from 'react';
import { InputGroup, StatusMessage } from '../../../components/Helpers';

const DEFAULT_PROJECT_ID = 'gen-lang-client-0074197450'; 

const DataStoreCreator = () => {
    const [formData, setFormData] = useState({
        dataStoreId: '',
        displayName: '',
        projectId: DEFAULT_PROJECT_ID, 
        gcsUri: '',
        agentDisplayName: '',
    });
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResponse(null);
        setError(null);
        
        const payload = { ...formData };

        try {
            const res = await fetch('/api/datastore/create-complete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            
            if (!res.ok || data.success === false) {
                throw new Error(data.error || data.message || "Error desconocido en el proceso.");
            }

            setResponse(data);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-full space-y-6">
            <h2 className="text-3xl font-light text-gray-800 border-b pb-2">
                Almacenes de Datos
            </h2>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-md">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900">
                        💾 Crear Almacén de Datos con Agente CX
                    </h3>
                </div>
                
                <div className="p-6">
                    <p className="text-sm text-gray-600 mb-6 border-b pb-4">
                        Proceso completo: crea **Data Store**, indexa **PDFs** desde GCS, crea **Chat Engine** y un **Agente de Dialogflow CX**, conectándolos.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Diseño de cuadrícula para distribución limpia */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                            
                            <InputGroup 
                                label="ID de Data Store" 
                                name="dataStoreId" 
                                value={formData.dataStoreId} 
                                onChange={handleChange} 
                                required={true}
                                placeholder="ej: mi_data_store_123" 
                            />
                            
                            <InputGroup 
                                label="Nombre a mostrar (Data Store)" 
                                name="displayName" 
                                value={formData.displayName} 
                                onChange={handleChange} 
                                required={true}
                                placeholder="Mi Base de Conocimiento" 
                            />
                            
                            {/* GCS URI ocupa las dos columnas en escritorio */}
                            <div className="md:col-span-2">
                                <InputGroup 
                                    label="URI de Google Cloud Storage (GCS)" 
                                    name="gcsUri" 
                                    value={formData.gcsUri} 
                                    onChange={handleChange} 
                                    required={true}
                                    placeholder="ej: gs://mi-bucket/documentos/" 
                                />
                                <p className="text-xs text-gray-500 mt-1 pl-1">
                                    Debe comenzar con `gs://`. Si es una carpeta, se indexarán todos los `.pdf`.
                                </p>
                            </div>

                            <InputGroup 
                                label="Nombre a mostrar (Agente CX)" 
                                name="agentDisplayName" 
                                value={formData.agentDisplayName} 
                                onChange={handleChange} 
                                placeholder={`Por defecto: ${formData.displayName || '[Nombre Data Store]'} Agent`} 
                            />

                            <InputGroup 
                                label="ID de Proyecto (Lectura)" 
                                name="projectId" 
                                value={formData.projectId} 
                                onChange={handleChange} 
                                disabled={true}
                            />

                        </div>
                        
                        {/* Botón de Submit */}
                        <div className="pt-6 border-t border-gray-100">
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-base font-semibold hover:bg-blue-700 disabled:opacity-50 transition shadow-md"
                            >
                                {loading ? 'Procesando...' : 'INICIAR PROCESO COMPLETO'}
                            </button>
                        </div>
                    </form>

                    {/* Manejo de Respuesta y Error */}
                    {(response || error) && (
                        <div className="mt-6 border-t pt-6">
                            {response && (
                                <div className="space-y-4">
                                    <StatusMessage status={'success'} message={response.message} />
                                    <div className='mt-3 space-y-2 p-4 bg-gray-50 border border-gray-200 rounded-md text-sm'>
                                        <p className="text-gray-800 font-medium">**Engine Creado:** <span className='font-mono text-blue-700'>{response.agentName}</span></p>
                                        <p className="text-gray-800 font-medium">**ID DataStore:** <span className='font-mono text-blue-700'>{response.dataStoreId}</span></p>
                                    </div>
                                </div>
                            )}
                            {error && (
                                <StatusMessage status={'error'} message={error} />
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DataStoreCreator;