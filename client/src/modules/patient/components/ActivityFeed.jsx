import React from 'react';
import { History, User, Clock, RotateCcw, ShieldCheck } from 'lucide-react';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activity, loading, onResync }) => {
    return (
        <div className="p-12 animate-in fade-in slide-in-from-bottom-8 duration-800">
            <div className="mb-12 flex items-center justify-between">
                <div>
                    <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-4 shadow-text">Clinical Audit Stream</h3>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">Immutable transaction ledger for clinical record partitions.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="badge badge-blue px-6 py-2.5 rounded-2xl flex items-center gap-3 border-2 border-blue-100 shadow-md">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                        SURVEILLANCE ACTIVE
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="space-y-10">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-28 bg-white border border-slate-50 animate-pulse rounded-[2.5rem] shadow-inner" />
                    ))}
                </div>
            ) : activity.length === 0 ? (
                <div className="py-32 text-center bg-slate-50/50 rounded-[3rem] border border-dashed border-slate-200">
                    <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-slate-200 shadow-md mx-auto mb-10">
                        <History className="w-12 h-12" />
                    </div>
                    <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest italic mb-2">Zero Sector Records</p>
                    <p className="text-[14px] font-black text-slate-300 uppercase italic tracking-tighter">No activity logs synchronized for this clinical partition.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {activity.map((log, i) => (
                        <div key={log._id || i} className="group relative flex items-start gap-10 p-10 bg-white border border-slate-100 rounded-[2.8rem] hover:border-blue-200 hover:shadow-2xl hover:translate-x-2 transition-all">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-2xl group-hover:rotate-6 transition-all shrink-0">
                                <User className="w-8 h-8" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <h5 className="text-lg font-black text-slate-900 uppercase italic tracking-tighter group-hover:underline underline-offset-8 decoration-blue-500/30 transition-all">{log.user_name}</h5>
                                        <span className="text-[10px] font-black bg-blue-50 text-blue-600 border border-blue-100 px-4 py-1.5 rounded-xl uppercase tracking-widest flex items-center gap-2">
                                            <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED PRACTITIONER
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3 bg-slate-50 px-5 py-2 rounded-2xl border border-slate-100 group-hover:bg-blue-50 transition-colors">
                                        <Clock className="w-4 h-4 text-blue-500" /> {new Date(log.timestamp).toLocaleString()}
                                    </span>
                                </div>

                                <p className="text-base font-bold text-slate-600 uppercase tracking-tight mb-8 leading-relaxed italic">
                                    Executed <span className="text-blue-600 font-black decoration-double underline underline-offset-4 shadow-text">"{log.action}"</span> protocol on clinical record registry partition. Reference Node: <span className="font-black text-slate-400 italic">SHA-256_{log._id?.slice(-8)}</span>
                                </p>

                                {Object.keys(log.changed_fields || {}).length > 0 && (
                                    <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-50">
                                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest w-full mb-2 flex items-center gap-3 italic">
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Mutation Artifacts Detected:
                                        </p>
                                        {Object.keys(log.changed_fields).map(field => (
                                            <span key={field} className="text-[10px] font-black bg-amber-50 text-amber-700 border-2 border-amber-100 px-5 py-2 rounded-2xl uppercase tracking-widest shadow-sm hover:bg-amber-100 transition-colors cursor-default">
                                                MODIFIED: {field}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={onResync}
                        className="w-full h-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all flex items-center justify-center gap-5 shadow-inner active:scale-95 group"
                    >
                        <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-1000" /> RE-SYNC GLOBAL AUDIT STREAM
                    </button>
                </div>
            )}
        </div>
    );
};

export default ActivityFeed;
