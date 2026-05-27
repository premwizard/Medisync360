import React from 'react';
import { AlertTriangle, AlertCircle, Info, CheckCircle2, X, ShieldAlert, Sparkles, Wand2 } from 'lucide-react';

/**
 * Advanced AI Conflict Detector
 * Redesigned for the modern SaaS healthcare theme.
 */
const ConflictDetector = ({ conflicts, onResolve }) => {
    if (!conflicts || conflicts.length === 0) {
        return (
            <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-4 animate-fade shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                    <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none mb-1">Drug Regimen Clean</h4>
                    <p className="text-sm font-bold text-emerald-800 uppercase tracking-tight">AI screening complete: No contraindicated interactions detected.</p>
                </div>
            </div>
        );
    }

    const getSeverityStyles = (severity) => {
        switch (severity?.toUpperCase()) {
            case 'CRITICAL':
                return {
                    bg: 'bg-red-50/50',
                    border: 'border-red-200',
                    accent: 'bg-red-600',
                    text: 'text-red-900',
                    icon: <ShieldAlert className="w-5 h-5 text-red-600" />,
                    badge: 'bg-red-600 text-white shadow-lg shadow-red-100'
                };
            case 'WARNING':
                return {
                    bg: 'bg-amber-50/50',
                    border: 'border-amber-200',
                    accent: 'bg-amber-500',
                    text: 'text-amber-900',
                    icon: <AlertCircle className="w-5 h-5 text-amber-600" />,
                    badge: 'bg-amber-500 text-white shadow-lg shadow-amber-100'
                };
            case 'INFO':
            default:
                return {
                    bg: 'bg-blue-50/50',
                    border: 'border-blue-200',
                    accent: 'bg-blue-600',
                    text: 'text-blue-900',
                    icon: <Info className="w-5 h-5 text-blue-600" />,
                    badge: 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                };
        }
    };

    const sortedConflicts = [...conflicts].sort((a, b) => {
        const priority = { CRITICAL: 3, WARNING: 2, INFO: 1 };
        return (priority[b.severity] || 0) - (priority[a.severity] || 0);
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-5">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">AI Safety Analysis</h3>
                        <p className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Interaction Warnings ({conflicts.length})</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className="px-4 py-1.5 bg-red-50 border border-red-100 rounded-lg text-[10px] font-black text-red-600 uppercase tracking-widest">Critical: {conflicts.filter(c => c.severity === 'CRITICAL').length}</span>
                    <span className="px-4 py-1.5 bg-amber-50 border border-amber-100 rounded-lg text-[10px] font-black text-amber-600 uppercase tracking-widest">Warnings: {conflicts.filter(c => c.severity === 'WARNING').length}</span>
                </div>
            </div>

            <div className="grid gap-5">
                {sortedConflicts.map((conflict, idx) => {
                    const styles = getSeverityStyles(conflict.severity);
                    return (
                        <div key={idx} className={`card ${styles.bg} border-none p-8 relative overflow-hidden group transition-all hover:translate-y-[-4px] hover:shadow-2xl`}>
                            {/* Accent Line */}
                            <div className={`absolute top-0 left-0 w-2 h-full ${styles.accent} opacity-80`}></div>

                            <div className="flex items-start justify-between relative z-10">
                                <div className="flex gap-8">
                                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white border border-white/50 flex items-center justify-center shadow-lg">
                                        {styles.icon}
                                    </div>
                                    <div className="space-y-5">
                                        <div className="max-w-3xl">
                                            <div className="flex items-center gap-4 mb-3">
                                                <h4 className={`text-2xl font-black uppercase italic tracking-tighter leading-none ${styles.text}`}>
                                                    {conflict.type || 'Inter-Chemical Conflict'}
                                                </h4>
                                                <span className={`text-[10px] px-3.5 py-1 rounded-full font-black uppercase tracking-[0.2em] ${styles.badge}`}>
                                                    {conflict.severity || 'INFO'}
                                                </span>
                                            </div>
                                            <p className="text-base font-bold text-slate-700 leading-relaxed uppercase tracking-tight">
                                                {conflict.description}
                                            </p>
                                        </div>

                                        {conflict.medications && (
                                            <div className="flex flex-wrap gap-2.5">
                                                {conflict.medications.map((med, i) => (
                                                    <span key={i} className="px-3.5 py-2 bg-white border border-slate-100 rounded-xl text-[10px] font-black text-slate-900 uppercase tracking-widest shadow-sm">
                                                        {med}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {conflict.management && (
                                            <div className="bg-white/90 p-6 rounded-2xl border border-white shadow-sm flex gap-5">
                                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-100/50">
                                                    <Wand2 className="w-5 h-5 text-blue-600" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1.5 leading-none">AI Recommendation</p>
                                                    <p className="text-sm font-bold text-slate-800 leading-relaxed italic uppercase tracking-tight">"{conflict.management}"</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {onResolve && (
                                    <button
                                        onClick={() => onResolve(conflict.id)}
                                        className="p-3 bg-white/50 hover:bg-white rounded-xl text-slate-400 hover:text-red-600 transition-all border border-transparent hover:border-red-100 shadow-sm"
                                        title="Execute Resolution"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ConflictDetector;
