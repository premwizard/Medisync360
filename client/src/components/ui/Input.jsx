import React from 'react';

const Input = React.forwardRef(({ className = '', label, error, helperText, ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`w-full px-4 py-2 bg-white border rounded-lg text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-500 ${error ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'} ${className}`}
                {...props}
            />
            {error && <p className="mt-1.5 text-xs text-red-500 font-medium animate-fade">{error}</p>}
            {helperText && !error && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
