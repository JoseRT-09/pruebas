import React, { useState } from 'react';

const Header = ({ title }) => {
    const [showCredits, setShowCredits] = useState(true);

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 bg-white border-b border-slate-200 px-6 shadow-sm backdrop-blur-sm bg-white/95">
            
            {/* Title Section */}
            <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    {title}
                </h1>
            </div>
            
            {/* Actions Section */}
            <div className="flex items-center gap-4">
                
                {/* Credits Display */}
                <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-xl border border-blue-200 shadow-sm">
                    <span className="text-xl">💳</span>
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-600 font-medium">
                            Créditos
                        </span>
                        <span className="text-sm font-bold text-blue-700">
                        </span>
                    </div>
                </div>

                {/* Divider */}
                <div className="hidden sm:block h-8 w-px bg-slate-200"></div>
                
                {/* Settings Button */}
                <button 
                    className="group relative p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                    aria-label="Configuración"
                >
                    <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="absolute bottom-full right-0 mb-2 px-3 py-1 text-xs text-white bg-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Configuración
                    </span>
                </button>
                
                {/* User Profile Button */}
                <button 
                    className="group relative flex items-center gap-2 p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                    aria-label="Perfil de usuario"
                >
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
                        U
                    </div>
                    <span className="absolute bottom-full right-0 mb-2 px-3 py-1 text-xs text-white bg-slate-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Mi Perfil
                    </span>
                </button>
            </div>
        </header>
    );
};

export default Header;