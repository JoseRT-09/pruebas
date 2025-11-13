import React from 'react';

// Componente para campos de entrada estándar con estilo moderno
export const InputGroup = ({ label, name, value, onChange, required, disabled, placeholder, type = "text" }) => (
    <div className="flex flex-col space-y-2">
        <label htmlFor={name} className="block text-sm font-semibold text-slate-700">
            {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            placeholder={placeholder}
            className={`
                block w-full border rounded-lg shadow-sm py-2.5 px-4 text-sm 
                transition-all duration-200
                ${disabled 
                    ? 'bg-slate-100 text-slate-500 cursor-not-allowed border-slate-200' 
                    : 'bg-white text-slate-900 border-slate-300 hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                }
                placeholder:text-slate-400
            `}
        />
    </div>
);

// Componente para selects con estilo moderno
export const SelectGroup = ({ label, name, value, onChange, children, required }) => (
    <div className="flex flex-col space-y-2">
        <label htmlFor={name} className="block text-sm font-semibold text-slate-700">
            {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className="
                block w-full pl-4 pr-10 py-2.5 text-sm 
                border border-slate-300 rounded-lg shadow-sm 
                bg-white text-slate-900
                hover:border-blue-400
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                transition-all duration-200
                cursor-pointer
            "
        >
            {children}
        </select>
    </div>
);

// Componente para textarea con estilo moderno
export const TextAreaGroup = ({ label, name, value, onChange, required, disabled, placeholder, rows = 4 }) => (
    <div className="flex flex-col space-y-2">
        <label htmlFor={name} className="block text-sm font-semibold text-slate-700">
            {label} {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            placeholder={placeholder}
            rows={rows}
            className={`
                block w-full border rounded-lg shadow-sm py-2.5 px-4 text-sm 
                transition-all duration-200 resize-none
                ${disabled 
                    ? 'bg-slate-100 text-slate-500 cursor-not-allowed border-slate-200' 
                    : 'bg-white text-slate-900 border-slate-300 hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                }
                placeholder:text-slate-400
            `}
        />
    </div>
);

// Componente para mensajes de estado (éxito/error/warning/info)
export const StatusMessage = ({ status, message, onDismiss }) => {
    const configs = {
        success: {
            bgColor: 'bg-green-50',
            borderColor: 'border-green-400',
            textColor: 'text-green-800',
            icon: '✅',
            title: 'Operación Exitosa',
            iconBg: 'bg-green-100'
        },
        error: {
            bgColor: 'bg-red-50',
            borderColor: 'border-red-400',
            textColor: 'text-red-800',
            icon: '❌',
            title: 'Error en la Operación',
            iconBg: 'bg-red-100'
        },
        warning: {
            bgColor: 'bg-amber-50',
            borderColor: 'border-amber-400',
            textColor: 'text-amber-800',
            icon: '⚠️',
            title: 'Advertencia',
            iconBg: 'bg-amber-100'
        },
        info: {
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-400',
            textColor: 'text-blue-800',
            icon: 'ℹ️',
            title: 'Información',
            iconBg: 'bg-blue-100'
        }
    };

    const config = configs[status] || configs.info;

    return (
        <div 
            className={`
                ${config.bgColor} ${config.textColor} ${config.borderColor}
                p-4 rounded-xl border-l-4 shadow-md
                flex items-start gap-3
                animate-slideIn
            `} 
            role="alert"
        >
            {/* Icon */}
            <div className={`${config.iconBg} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                <span className="text-xl">{config.icon}</span>
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
                <p className="font-bold text-sm mb-1">{config.title}</p>
                <p className="text-xs sm:text-sm break-words">{message}</p>
            </div>

            {/* Dismiss Button */}
            {onDismiss && (
                <button
                    onClick={onDismiss}
                    className={`${config.textColor} hover:opacity-70 transition-opacity flex-shrink-0`}
                    aria-label="Cerrar mensaje"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>
            )}

            {/* Animation styles */}
            <style jsx>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-slideIn {
                    animation: slideIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

// Componente auxiliar para mostrar detalles (etiqueta y valor)
export const DetailItem = ({ label, value, icon }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors duration-200 rounded-lg px-2 group">
        <div className="flex items-center gap-2">
            {icon && <span className="text-lg">{icon}</span>}
            <span className="text-sm font-medium text-slate-600">{label}</span>
        </div>
        <span className="text-sm text-slate-900 font-mono break-words max-w-[60%] text-right group-hover:text-blue-600 transition-colors">
            {value || 'N/A'}
        </span>
    </div>
);

// Componente para badge/tag
export const Badge = ({ children, variant = 'default', size = 'md' }) => {
    const variants = {
        default: 'bg-slate-100 text-slate-700 border-slate-300',
        primary: 'bg-blue-100 text-blue-700 border-blue-300',
        success: 'bg-green-100 text-green-700 border-green-300',
        error: 'bg-red-100 text-red-700 border-red-300',
        warning: 'bg-amber-100 text-amber-700 border-amber-300',
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
        lg: 'px-4 py-1.5 text-base'
    };

    return (
        <span className={`
            inline-flex items-center font-semibold rounded-full border
            ${variants[variant]} ${sizes[size]}
        `}>
            {children}
        </span>
    );
};

// Componente para Loading Spinner
export const LoadingSpinner = ({ size = 'md', color = 'blue' }) => {
    const sizes = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-3',
        lg: 'w-12 h-12 border-4',
        xl: 'w-16 h-16 border-4'
    };

    const colors = {
        blue: 'border-blue-200 border-t-blue-600',
        purple: 'border-purple-200 border-t-purple-600',
        green: 'border-green-200 border-t-green-600',
        red: 'border-red-200 border-t-red-600'
    };

    return (
        <div className={`${sizes[size]} ${colors[color]} rounded-full animate-spin`}></div>
    );
};

// Componente para Empty State
export const EmptyState = ({ icon, title, description, action }) => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-4xl">{icon || '📭'}</span>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
            {title || 'No hay datos'}
        </h3>
        <p className="text-sm text-slate-500 text-center max-w-md mb-4">
            {description || 'No se encontró información para mostrar'}
        </p>
        {action && (
            <div className="mt-2">
                {action}
            </div>
        )}
    </div>
);

// Componente para Card Container
export const Card = ({ children, className = '', hover = false }) => (
    <div className={`
        bg-white rounded-xl shadow-lg border border-slate-200
        ${hover ? 'hover:shadow-xl transition-shadow duration-300' : ''}
        ${className}
    `}>
        {children}
    </div>
);

// Componente para Card Header
export const CardHeader = ({ title, subtitle, icon, action }) => (
    <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                {icon && <span className="text-2xl">{icon}</span>}
                <div>
                    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                    {subtitle && <p className="text-sm text-slate-600 mt-0.5">{subtitle}</p>}
                </div>
            </div>
            {action && <div>{action}</div>}
        </div>
    </div>
);

// Componente para Button
export const Button = ({ 
    children, 
    onClick, 
    variant = 'primary', 
    size = 'md', 
    disabled = false,
    loading = false,
    icon,
    fullWidth = false,
    type = 'button'
}) => {
    const variants = {
        primary: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl',
        secondary: 'bg-white border-2 border-slate-300 hover:border-blue-400 hover:bg-blue-50 text-slate-700',
        danger: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl',
        success: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base'
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
                group relative inline-flex items-center justify-center gap-2 
                font-bold rounded-xl
                transition-all duration-300 transform
                ${variants[variant]}
                ${sizes[size]}
                ${fullWidth ? 'w-full' : ''}
                ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}
            `}
        >
            {loading && <LoadingSpinner size="sm" color="white" />}
            {!loading && icon && <span className="text-lg">{icon}</span>}
            <span>{children}</span>
        </button>
    );
};