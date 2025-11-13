import React, { useState, useEffect, useMemo } from 'react';
import { API_BASE_URL, GLOBAL_CONFIG } from '../../../AppConfig.js';
//hola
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
            engineId: isConnected ? engineName.split('/').pop() : 'N/A',
            dataStoreId: isConnected ? engineName.split('/').pop().replace('-engine', '') : 'N/A'
        };
    }, [details]);

    const handleIndexDocument = () => {
        if (details && kbInfo?.isConnected) {
            alert(`Indexando nuevo documento para: ${details.displayName}\nEngine: ${kbInfo.engineId}`);
        }
    };

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6 flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-2xl p-12 border border-slate-200">
                    <div className="flex flex-col items-center space-y-4">
                        <div className="relative">
                            <div className="w-24 h-24 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl">🤖</span>
                            </div>
                        </div>
                        <p className="text-blue-600 font-bold text-lg animate-pulse">
                            Cargando detalles del agente...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 border border-red-200">
                        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
                            <div className="flex items-start gap-4">
                                <span className="text-5xl">⚠️</span>
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-red-800 mb-3">
                                        Error al cargar detalles
                                    </h2>
                                    <p className="text-red-600 mb-6">{error}</p>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => window.location.reload()}
                                            className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg"
                                        >
                                            Reintentar
                                        </button>
                                        <button
                                            onClick={() => navigate('main')}
                                            className="px-6 py-3 bg-slate-600 text-white rounded-xl font-semibold hover:bg-slate-700 transition-colors"
                                        >
                                            Volver
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // No Details State
    if (!details) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl p-12 border border-slate-200 text-center">
                        <span className="text-6xl block mb-4">🔍</span>
                        <p className="text-xl text-slate-600 mb-6">
                            No se encontraron detalles para el agente
                        </p>
                        <button
                            onClick={() => navigate('main')}
                            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                        >
                            Volver a Aplicaciones
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-2xl p-8 text-white">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                            <span className="text-6xl">🤖</span>
                            <div>
                                <h1 className="text-4xl font-bold mb-2">
                                    {details.displayName}
                                </h1>
                                <p className="text-blue-100 text-lg">
                                    Interfaz de configuración del agente
                                </p>
                            </div>
                        </div>
                        <span className={`
                            inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold
                            ${details.status === 'READY' 
                                ? 'bg-green-500 text-white' 
                                : 'bg-red-500 text-white'
                            }
                        `}>
                            <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                            {details.status === 'READY' ? 'OPERATIVO' : details.status}
                        </span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Configuration Card */}
                    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-slate-100 to-slate-50 px-6 py-4 border-b border-slate-200">
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <span className="text-2xl">⚙️</span>
                                Resumen y Configuración
                            </h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                    Resource Name
                                </label>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                    <span className="text-sm">🔑</span>
                                    <code className="text-sm font-mono text-slate-700 break-all">
                                        {details.name}
                                    </code>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                        Ubicación
                                    </label>
                                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                        <span className="text-sm">📍</span>
                                        <span className="text-sm font-medium text-slate-700">
                                            {details.name.split('/')[3]}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                        Idioma
                                    </label>
                                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                        <span className="text-sm">🌐</span>
                                        <span className="text-sm font-medium text-slate-700">
                                            {details.defaultLanguageCode}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                    Zona Horaria
                                </label>
                                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                    <span className="text-sm">🕐</span>
                                    <span className="text-sm font-medium text-slate-700">
                                        {details.timeZone}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Knowledge Base Card */}
                    <div className={`
                        rounded-2xl shadow-xl border overflow-hidden
                        ${kbInfo?.isConnected 
                            ? 'bg-white border-green-200' 
                            : 'bg-white border-amber-200'
                        }
                    `}>
                        <div className={`
                            px-6 py-4 border-b
                            ${kbInfo?.isConnected 
                                ? 'bg-gradient-to-r from-green-100 to-green-50 border-green-200' 
                                : 'bg-gradient-to-r from-amber-100 to-amber-50 border-amber-200'
                            }
                        `}>
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <span className="text-2xl">
                                    {kbInfo?.isConnected ? '🔗' : '⚠️'}
                                </span>
                                Almacén de Datos
                            </h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className={`
                                flex items-center gap-3 p-4 rounded-xl font-semibold
                                ${kbInfo?.isConnected 
                                    ? 'bg-green-50 text-green-700 border-2 border-green-200' 
                                    : 'bg-amber-50 text-amber-700 border-2 border-amber-200'
                                }
                            `}>
                                <span className={`
                                    w-3 h-3 rounded-full
                                    ${kbInfo?.isConnected ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}
                                `}></span>
                                <span>{kbInfo?.message}</span>
                            </div>

                            {kbInfo?.isConnected ? (
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                            Engine ID
                                        </label>
                                        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                                            <span className="text-sm">⚡</span>
                                            <code className="text-sm font-mono text-slate-700">
                                                {kbInfo.engineId}
                                            </code>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                            Data Store ID
                                        </label>
                                        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                                            <span className="text-sm">💾</span>
                                            <code className="text-sm font-mono text-slate-700">
                                                {kbInfo.dataStoreId}
                                            </code>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                            Resource Completo
                                        </label>
                                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                                            <code className="text-xs font-mono text-slate-600 break-all">
                                                {kbInfo.fullResource}
                                            </code>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                                    <span className="text-2xl">ℹ️</span>
                                    <div>
                                        <p className="font-semibold text-amber-800 mb-1">
                                            Sin conexión activa
                                        </p>
                                        <p className="text-sm text-amber-600">
                                            Este agente no está vinculado a ninguna base de conocimiento.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Actions Section */}
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        Acciones Disponibles
                    </h3>
                    <div className="flex flex-wrap gap-4">
                        <button 
                            onClick={handleIndexDocument}
                            disabled={!kbInfo?.isConnected}
                            className={`
                                group relative px-8 py-4 rounded-xl font-bold text-sm
                                transition-all duration-300 transform hover:-translate-y-0.5
                                flex items-center gap-3
                                ${kbInfo?.isConnected
                                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-lg hover:shadow-xl'
                                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }
                            `}
                        >
                            <span className="text-2xl">📄</span>
                            <span>Indexar Nuevo Documento</span>
                            {!kbInfo?.isConnected && (
                                <span className="ml-2 text-xs bg-slate-300 px-2 py-1 rounded-full">
                                    Requiere KB
                                </span>
                            )}
                        </button>

                        <button 
                            onClick={() => navigate('main')}
                            className="group relative px-8 py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-3 shadow-lg hover:shadow-xl"
                        >
                            <span className="text-2xl">◀️</span>
                            <span>Volver a Aplicaciones</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentDetailsView;