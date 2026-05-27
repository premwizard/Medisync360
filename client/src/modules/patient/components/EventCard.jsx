import React from 'react';
import { Pill, Activity, FileText, Clock, Trash2, MoreVertical, Wand2, Zap, RotateCcw } from 'lucide-react';

const EventCard = ({
    event,
    index,
    isClinician,
    onDelete,
    onSimplify,
    simplifyingId,
    simplifiedNote,
    formatDate,
    getSeverityStyles
}) => {
    const severity = getSeverityStyles(event.severity, event.flagged);
    const getEventIcon = (type) => {
        const t = (type || '').toLowerCase();
        if (t.includes('med') || t.includes('pharm')) return <Pill className="w-4 h-4" />;
        if (t.includes('lab') || t.includes('diag')) return <Activity className="w-4 h-4" />;
        return <FileText className="w-4 h-4" />;
    };

    return (
        <div className="relative group animate-in slide-in-from-bottom-2 duration-500">
            <div className={`flex items-start gap-4 p-5 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-blue-100 transition-all cursor-pointer group`}>
                {/* Compact Icon Node */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${severity.bg} ${severity.color} border ${severity.border}`}>
                    {getEventIcon(event.event_type)}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4 mb-1">
                        <h4 className="text-sm font-bold text-slate-900 truncate uppercase tracking-tight">{event.title}</h4>
                        {/* Right Aligned Severity Badge */}
                        <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border ${severity.bg} ${severity.color} ${severity.border}`}>
                            {severity.label}
                        </span>
                    </div>

                    <div className="flex items-center gap-4 mb-3">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                            <Clock className="w-3 h-3" /> {formatDate(event.created_at)}
                        </span>
                        <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                            ID: {event._id ? event._id.slice(-6).toUpperCase() : 'N/A'}
                        </span>
                    </div>

                    {/* Ellipsis Description (2 lines) */}
                    <p className="text-xs text-slate-500 leading-relaxed uppercase tracking-tight line-clamp-2 italic mb-4">
                        {simplifiedNote || event.notes || 'No clinical observations recorded.'}
                    </p>

                    {/* Compact Actions Area */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={(e) => { e.stopPropagation(); onSimplify(event._id, event.notes); }}
                                disabled={simplifyingId === event._id}
                                className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors"
                            >
                                {simplifyingId === event._id ? <RotateCcw className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                                {simplifiedNote ? 'RE-SYNTHESIZE' : 'AI SIMPLIFY'}
                            </button>
                        </div>

                        {isClinician && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onDelete(event._id); }}
                                className="p-1.5 text-slate-300 hover:text-rose-500 transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
