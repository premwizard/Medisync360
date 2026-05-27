import React from 'react';
import { Users, MessageSquare, Globe, Award, Sparkles, ArrowRight } from 'lucide-react';

const CollaborationHub = () => {
    return (
        <div className="h-full py-16 flex flex-col items-center justify-center text-center animate-fade">
            <div className="card max-w-2xl p-16 shadow-2xl shadow-slate-200/50 border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Globe className="w-32 h-32 text-indigo-600" />
                </div>

                <div className="w-24 h-24 bg-indigo-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-xl shadow-indigo-100 transform group-hover:rotate-6 transition-transform">
                    <Users className="w-10 h-10" />
                </div>

                <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Institutional Network</h2>
                <h3 className="text-4xl font-black text-slate-900 mb-6 uppercase italic tracking-tighter">HoloCare Community</h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed mb-10 max-w-md mx-auto">
                    Synchronize with elite practitioners worldwide. Establish clinical study nodes and discuss high-complexity case matrices in real-time.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-10">
                    <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-indigo-600/20 hover:shadow-lg transition-all group/item">
                        <MessageSquare className="w-6 h-6 text-indigo-500 mb-3 group-hover/item:scale-110 transition-transform" />
                        <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight mb-1">Peer Synthesis Forums</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Global Clinical Debriefing</p>
                    </div>
                    <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-indigo-600/20 hover:shadow-lg transition-all group/item">
                        <Globe className="w-6 h-6 text-emerald-500 mb-3 group-hover/item:scale-110 transition-transform" />
                        <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight mb-1">Spatial Classrooms</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Collaborative 3D Simulation</p>
                    </div>
                </div>

                <button className="w-full py-5 bg-slate-900 hover:bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-3">
                    Initialize Community Protocol <ArrowRight className="w-4 h-4" />
                </button>

                <p className="mt-8 text-[9px] font-black text-slate-300 uppercase tracking-widest flex items-center justify-center gap-2">
                    <Sparkles className="w-3 h-3" /> Secure HIPAA-Compliant Tunnel Active
                </p>
            </div>
        </div>
    );
};

export default CollaborationHub;
