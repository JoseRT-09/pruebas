import React from 'react';
import BucketManager from "./components/BucketManager";

const BucketsPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Header Section */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                                <span className="text-4xl">☁️</span>
                                <span>Almacenamiento (Cloud Storage)</span>
                            </h2>
                            <p className="text-slate-600">
                                Gestiona tus buckets y archivos en la nube
                            </p>
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span>Conectado a GCS</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bucket Manager Component */}
                <BucketManager />
            </div>
        </div>
    );
};

export default BucketsPage;