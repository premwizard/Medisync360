import React from 'react';
import { AlertCircle, Activity, Stethoscope } from 'lucide-react';

export const RiskBadge = ({ level, reasoning }) => {
    if (!level) return null;

    const configs = {
        High: { color: 'text-rose-600 bg-rose-50 border-rose-100', icon: <AlertCircle className="w-4 h-4 text-rose-500 animate-pulse" /> },
        Moderate: { color: 'text-amber-600 bg-amber-50 border-amber-100', icon: <AlertCircle className="w-4 h-4 text-amber-500" /> },
        Low: { color: 'text-emerald-600 bg-emerald-50 border-emerald-100', icon: <AlertCircle className="w-4 h-4 text-emerald-500" /> }
    };
    const config = configs[level] || configs.Low;

    return (
        <div className={`p-4 rounded-2xl border ${config.color} flex flex-col gap-1`}>
            <div className="flex items-center gap-2">
                {config.icon}
                <span className="text-[10px] font-black uppercase tracking-widest">Risk Level: {level}</span>
            </div>
            <p className="text-[9px] font-bold uppercase opacity-80 leading-tight">{reasoning}</p>
        </div>
    );
};

export const SpecialistHeader = ({ specialist }) => {
    const avatarSrc = (specialist?.avatar && specialist.avatar !== "")
        ? specialist.avatar
        : `https://api.dicebear.com/7.x/initials/svg?seed=${specialist?.name || 'AI'}`;

    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-blue-400 shadow-lg shadow-blue-100 flex-shrink-0">
                    <img
                        src={avatarSrc}
                        alt={specialist?.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-1">
                        {specialist?.name}
                    </h4>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" /> {specialist?.specialty}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-600 px-4 py-1.5 rounded-full shadow-lg shadow-blue-200">
                <Activity className="w-3 h-3 text-white animate-pulse" />
                <span className="text-[9px] font-black text-white uppercase tracking-widest">AI Specialist</span>
            </div>
        </div>
    );
};

export const ClinicalResponse = ({ data }) => {
    if (!data) return null;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 w-full">
            <SpecialistHeader specialist={data.specialist} />

            <div className="bg-white/60 p-6 rounded-[2rem] border border-blue-100/50 backdrop-blur-sm shadow-sm group-hover:shadow-md transition-all">
                <h5 className="text-[9px] font-black text-blue-700 uppercase tracking-[0.2em] mb-3 flex items-center gap-2 font-black">
                    <div className="w-1 h-3 bg-blue-600 rounded-full"></div> Clinical Summary
                </h5>
                <p className="text-lg font-bold text-slate-800 leading-relaxed font-serif italic whitespace-pre-wrap">
                    {data.clinicalSummary}
                </p>
            </div>

            {(data.riskAssessment || (data.recommendations && data.recommendations.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.riskAssessment && (
                        <RiskBadge level={data.riskAssessment.level} reasoning={data.riskAssessment.reasoning} />
                    )}

                    {data.recommendations && data.recommendations.length > 0 && (
                        <div className="bg-white/40 p-5 rounded-2xl border border-blue-100/30">
                            <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Clinical Recommendations</h5>
                            <div className="space-y-2">
                                {data.recommendations.map((rec, idx) => (
                                    <div key={idx} className="flex gap-2 text-[10px] font-black text-slate-700 uppercase tracking-tight leading-tight">
                                        <div className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                                        {rec}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {data.disclaimers && (
                <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest text-center mt-4 italic">
                    {data.disclaimers}
                </p>
            )}
        </div>
    );
};
