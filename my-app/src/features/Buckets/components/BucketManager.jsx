import React, { useState, useEffect } from 'react';
import { InputGroup, SelectGroup, StatusMessage } from '../../../components/Helpers';

const BucketManager = () => {
    // --- Estado para Creación y Carga ---
    const [newBucketName, setNewBucketName] = useState('');
    const [bucketLocation, setBucketLocation] = useState('US-WEST1');
    const [storageClass, setStorageClass] = useState('STANDARD');
    const [fileToUpload, setFileToUpload] = useState(null);
    const [objectName, setObjectName] = useState('');
    const [creationStatus, setCreationStatus] = useState(null);
    const [uploadStatus, setUploadStatus] = useState(null);

    // --- Estado para Visualización ---
    const [buckets, setBuckets] = useState([]);
    const [selectedBucket, setSelectedBucket] = useState(null);
    const [files, setFiles] = useState([]);
    const [loadingBuckets, setLoadingBuckets] = useState(false);
    const [loadingFiles, setLoadingFiles] = useState(false);
    const [bucketError, setBucketError] = useState(null);
    const [fileError, setFileError] = useState(null);

    useEffect(() => {
        fetchBuckets();
    }, []);

    useEffect(() => {
        if (selectedBucket) {
            fetchFiles(selectedBucket);
        } else {
            setFiles([]);
        }
    }, [selectedBucket]);

    const fetchBuckets = async () => {
        setLoadingBuckets(true);
        setBucketError(null);
        try {
            const response = await fetch('/api/listBuckets'); 
            const data = await response.json();
            
            if (!response.ok || (data.length > 0 && data[0].startsWith('Error'))) {
                throw new Error(data[0] || 'Error al listar buckets.');
            }
            
            setBuckets(data);
            if (data.length > 0 && !selectedBucket) {
                setSelectedBucket(data[0]);
            }
        } catch (e) {
            setBucketError("Error al listar buckets: " + e.message);
        } finally {
            setLoadingBuckets(false);
        }
    };

    const fetchFiles = async (bucketName) => {
        setLoadingFiles(true);
        setFileError(null);
        try {
            const response = await fetch(`/api/listFile?bucketName=${bucketName}`); 
            const data = await response.json();
            
            if (!response.ok || (data.length > 0 && data[0].startsWith('Error'))) {
                if (data[0].includes("El bucket no existe")) {
                    setFiles([]);
                }
                throw new Error(data[0] || 'Error al listar archivos.');
            }
            
            setFiles(data);
        } catch (e) {
            if (!e.message.includes("El bucket no existe")) {
                 setFileError("Error al listar archivos: " + e.message);
            } else {
                 setFiles([]);
                 setFileError(null); 
            }
        } finally {
            setLoadingFiles(false);
        }
    };

    const handleCreateBucket = async (e) => {
        e.preventDefault();
        setCreationStatus('loading');
        try {
            const params = new URLSearchParams({ 
                bucketName: newBucketName, 
                bucketLocation, 
                storageClass 
            });
            const res = await fetch(`/bucket?${params.toString()}`, { method: 'POST' }); 
            const message = await res.text();
            
            if (!res.ok || message.startsWith('Error')) {
                throw new Error(message);
            }
            setCreationStatus({ success: true, message });
            setNewBucketName('');
            fetchBuckets();
        } catch (e) {
            setCreationStatus({ success: false, message: e.message });
        }
    };
    
    const handleFileUpload = async (e) => {
        e.preventDefault();
        if (!fileToUpload || !selectedBucket || !objectName) {
            setUploadStatus({ success: false, message: "Faltan datos para la subida o el bucket no está seleccionado." });
            return;
        }

        setUploadStatus('loading');
        const formData = new FormData();
        formData.append('bucketName', selectedBucket);
        formData.append('objectName', objectName);
        formData.append('file', fileToUpload);

        try {
            const res = await fetch('/uploadfile', {
                method: 'POST',
                body: formData,
            });
            const message = await res.text();

            if (!res.ok || message.startsWith('Error')) {
                throw new Error(message);
            }
            setUploadStatus({ success: true, message });
            fetchFiles(selectedBucket);
            setFileToUpload(null);
            setObjectName('');
            document.getElementById('file-upload-input').value = ''; 
        } catch (e) {
            setUploadStatus({ success: false, message: e.message });
        }
    };

    return (
        <div className="space-y-6">
            
            {/* Main Grid: Buckets List + Files View */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 1. Buckets List Sidebar (1/3) */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        
                        {/* Header */}
                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <span className="text-2xl">🗂️</span>
                                    <span>Buckets</span>
                                </h3>
                                <button 
                                    onClick={fetchBuckets} 
                                    className="group relative p-2 text-purple-600 hover:text-purple-700 rounded-lg hover:bg-purple-50 transition-all duration-200 disabled:opacity-50"
                                    disabled={loadingBuckets}
                                >
                                    <svg 
                                        className={`w-5 h-5 ${loadingBuckets ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`}
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-xs text-white bg-slate-800 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        Recargar lista
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Buckets List Content */}
                        <div className="p-4">
                            
                            {/* Loading State */}
                            {loadingBuckets && (
                                <div className="flex flex-col items-center justify-center py-8 space-y-3">
                                    <div className="relative">
                                        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                                    </div>
                                    <p className="text-purple-600 text-sm font-medium animate-pulse">
                                        Cargando buckets...
                                    </p>
                                </div>
                            )}
                            
                            {/* Error State */}
                            {bucketError && (
                                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                                    <div className="flex items-start gap-2">
                                        <span className="text-xl">⚠️</span>
                                        <p className="text-sm text-red-600">{bucketError}</p>
                                    </div>
                                </div>
                            )}
                            
                            {/* Empty State */}
                            {!loadingBuckets && buckets.length === 0 && !bucketError && (
                                <div className="flex flex-col items-center justify-center py-8 space-y-3">
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                                        <span className="text-3xl">🗂️</span>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-slate-600 font-medium mb-1">
                                            No hay buckets
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            Crea tu primer bucket abajo
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Buckets List */}
                            {!loadingBuckets && buckets.length > 0 && (
                                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                    {/* Count Badge */}
                                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                                        <span className="text-sm text-slate-600">
                                            Total de buckets
                                        </span>
                                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {buckets.length}
                                        </span>
                                    </div>

                                    {/* Bucket Items */}
                                    {buckets.map((name, index) => {
                                        const isSelected = selectedBucket === name;
                                        return (
                                            <div
                                                key={name}
                                                onClick={() => setSelectedBucket(name)}
                                                style={{ animationDelay: `${index * 50}ms` }}
                                                className={`
                                                    group relative p-3 cursor-pointer rounded-xl transition-all duration-300 transform
                                                    animate-fadeIn
                                                    ${isSelected 
                                                        ? 'bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-400 shadow-md scale-[1.02]' 
                                                        : 'bg-white border border-slate-200 hover:border-purple-300 hover:shadow-sm hover:scale-[1.01]'
                                                    }
                                                `}
                                            >
                                                {/* Selected Indicator */}
                                                {isSelected && (
                                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-purple-600 rounded-r-full"></div>
                                                )}

                                                <div className="flex items-center gap-2 pl-2">
                                                    <span className="text-xl">🧺</span>
                                                    <span className={`text-sm font-medium truncate ${
                                                        isSelected ? 'text-purple-900 font-semibold' : 'text-slate-700'
                                                    }`}>
                                                        {name}
                                                    </span>
                                                </div>

                                                {/* Hover Effect Overlay */}
                                                <div className={`
                                                    absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300
                                                    ${isSelected ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}
                                                    bg-gradient-to-r from-purple-50/50 to-transparent
                                                `}></div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* 2. Files View (2/3) */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        
                        {/* Header */}
                        <div className="bg-gradient-to-r from-slate-50 to-purple-50 px-6 py-4 border-b border-slate-200">
                            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <span className="text-2xl">📁</span>
                                <span>Archivos en:</span>
                                <code className="text-purple-700 font-mono bg-purple-100 px-3 py-1 rounded-lg">
                                    {selectedBucket || '[Selecciona un bucket]'}
                                </code>
                            </h3>
                        </div>

                        {/* Files Content */}
                        <div className="p-6">
                            
                            {/* Loading State */}
                            {selectedBucket && loadingFiles && (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                    <div className="relative">
                                        <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-2xl">📄</span>
                                        </div>
                                    </div>
                                    <p className="text-purple-600 font-medium animate-pulse">
                                        Cargando archivos...
                                    </p>
                                </div>
                            )}
                            
                            {/* Error State */}
                            {fileError && (
                                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                                    <div className="flex items-start gap-3">
                                        <span className="text-3xl">⚠️</span>
                                        <div>
                                            <p className="font-semibold text-red-800 mb-1">Error al cargar archivos</p>
                                            <p className="text-sm text-red-600">{fileError}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {/* Empty State */}
                            {!loadingFiles && files.length === 0 && selectedBucket && !fileError && (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                                        <span className="text-4xl">📂</span>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-slate-600 font-medium mb-1">
                                            Bucket vacío
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            No se encontraron archivos en este bucket
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* No Bucket Selected */}
                            {!selectedBucket && (
                                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                                        <span className="text-4xl">👈</span>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-slate-600 font-medium mb-1">
                                            Selecciona un bucket
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            Elige un bucket de la lista para ver sus archivos
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Files Table */}
                            {!loadingFiles && files.length > 0 && (
                                <div className="overflow-x-auto max-h-[500px] rounded-lg border border-slate-200">
                                    <table className="min-w-full divide-y divide-slate-200">
                                        <thead className="bg-slate-100 sticky top-0">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                    Nombre del Archivo
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider hidden sm:table-cell">
                                                    Ruta GCS
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-slate-200">
                                            {files.map((fullPath, index) => {
                                                const fileName = fullPath.substring(fullPath.lastIndexOf('/') + 1);
                                                const relativePath = fullPath.replace('gs://' + selectedBucket + '/', '');
                                                return (
                                                    <tr 
                                                        key={fullPath} 
                                                        style={{ animationDelay: `${index * 30}ms` }}
                                                        className="hover:bg-purple-50 transition-colors duration-200 animate-fadeIn"
                                                    >
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-lg">📄</span>
                                                                <span className="text-sm font-medium text-slate-900">
                                                                    {fileName}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                                                            <code className="text-xs font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded">
                                                                gs://{selectedBucket}/{relativePath}
                                                            </code>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Forms Section: Create Bucket + Upload File */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Create Bucket Form */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <span className="text-2xl">➕</span>
                            <span>Crear Nuevo Bucket</span>
                        </h3>
                    </div>
                    
                    <form onSubmit={handleCreateBucket} className="p-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <InputGroup 
                                label="Nombre del Bucket" 
                                name="newBucketName" 
                                value={newBucketName} 
                                onChange={(e) => setNewBucketName(e.target.value)} 
                                required={true} 
                                placeholder="mi-bucket-unico" 
                            />
                            <SelectGroup 
                                label="Ubicación" 
                                name="bucketLocation" 
                                value={bucketLocation} 
                                onChange={(e) => setBucketLocation(e.target.value)}
                            >
                                <option value="US-WEST1">US-WEST1 (Oregón)</option>
                                <option value="GLOBAL">Global</option>
                            </SelectGroup>
                        </div>
                        
                        <SelectGroup 
                            label="Clase de Almacenamiento" 
                            name="storageClass" 
                            value={storageClass} 
                            onChange={(e) => setStorageClass(e.target.value)}
                        >
                            <option value="STANDARD">STANDARD</option>
                            <option value="NEARLINE">NEARLINE</option>
                        </SelectGroup>
                        
                        <button 
                            type="submit" 
                            disabled={creationStatus === 'loading' || !newBucketName}
                            className="group relative w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                        >
                            {creationStatus === 'loading' ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Creando...</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-xl">🗂️</span>
                                    <span>CREAR BUCKET</span>
                                </>
                            )}
                        </button>
                        
                        {creationStatus && creationStatus !== 'loading' && (
                            <StatusMessage 
                                status={creationStatus.success ? 'success' : 'error'} 
                                message={creationStatus.message} 
                            />
                        )}
                    </form>
                </div>
                
                {/* Upload File Form */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <span className="text-2xl">📤</span>
                            <span>Subir Nuevo Documento</span>
                        </h3>
                    </div>
                    
                    <form onSubmit={handleFileUpload} className="p-6 space-y-4">
                        <InputGroup 
                            label="Bucket de Destino" 
                            name="selectedBucket" 
                            value={selectedBucket || ''} 
                            required 
                            disabled 
                            placeholder="Selecciona un bucket de la lista" 
                        />
                        
                        <InputGroup 
                            label="Nombre del Objeto" 
                            name="objectName" 
                            value={objectName} 
                            onChange={(e) => setObjectName(e.target.value)} 
                            required={true} 
                            placeholder="ej: manual_proceso.pdf" 
                        />
                        
                        <div className="space-y-2">
                            <label htmlFor="file-upload-input" className="block text-sm font-semibold text-slate-700 mb-2">
                                Seleccionar Archivo
                            </label>
                            <div className="relative">
                                <input
                                    type="file"
                                    id="file-upload-input"
                                    name="file"
                                    onChange={(e) => {
                                        setFileToUpload(e.target.files[0]);
                                        setObjectName(e.target.files[0]?.name || '');
                                    }}
                                    required
                                    className="block w-full text-sm text-slate-500 
                                        file:mr-4 file:py-3 file:px-4 
                                        file:rounded-lg file:border-0 
                                        file:text-sm file:font-semibold 
                                        file:bg-purple-100 file:text-purple-700 
                                        hover:file:bg-purple-200 
                                        file:transition-colors file:duration-200
                                        border border-slate-300 rounded-lg
                                        focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                            {fileToUpload && (
                                <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                                    <span className="text-lg">✓</span>
                                    <span className="font-medium">{fileToUpload.name}</span>
                                    <span className="text-xs text-slate-500">
                                        ({(fileToUpload.size / 1024).toFixed(2)} KB)
                                    </span>
                                </div>
                            )}
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={uploadStatus === 'loading' || !selectedBucket || !fileToUpload}
                            className="group relative w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                        >
                            {uploadStatus === 'loading' ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Subiendo...</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-xl">☁️</span>
                                    <span>SUBIR ARCHIVO</span>
                                </>
                            )}
                        </button>
                        
                        {uploadStatus && uploadStatus !== 'loading' && (
                            <StatusMessage 
                                status={uploadStatus.success ? 'success' : 'error'} 
                                message={uploadStatus.message} 
                            />
                        )}
                    </form>
                </div>
            </div>

            {/* Custom Scrollbar Styles */}
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #f1f5f9;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default BucketManager;