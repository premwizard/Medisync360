import React from 'react';
import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react';

const Alert = ({ children, variant = 'info', title, className = '' }) => {
    const variants = {
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-800',
            iconColor: 'text-blue-500',
            Icon: Info,
        },
        success: {
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            text: 'text-emerald-800',
            iconColor: 'text-emerald-500',
            Icon: CheckCircle2,
        },
        warning: {
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            text: 'text-amber-800',
            iconColor: 'text-amber-500',
            Icon: AlertCircle,
        },
        danger: {
            bg: 'bg-red-50',
            border: 'border-red-200',
            text: 'text-red-800',
            iconColor: 'text-red-500',
            Icon: XCircle,
        },
    };

    const config = variants[variant] || variants.info;
    const { Icon } = config;

    return (
        <div className={`flex gap-3 p-4 rounded-xl border ${config.bg} ${config.border} ${config.text} ${className}`}>
            <Icon className={`w-5 h-5 flex-shrink-0 ${config.iconColor}`} />
            <div>
                {title && <h4 className="text-sm font-bold mb-1">{title}</h4>}
                <div className="text-sm font-medium opacity-90">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Alert;
