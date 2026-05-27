import React, { useState } from 'react';
import { Search, Filter, Clock, Activity, ArrowRight, Heart, Brain, Bone, Stethoscope, ChevronRight, Grid, List, Sparkles } from 'lucide-react';

const ProcedureLibrary = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { id: 'cardiac', name: 'Cardiac Protocols', icon: Heart, count: 45 },
        { id: 'neuro', name: 'Neuro-Surgical Matrix', icon: Brain, count: 32 },
        { id: 'ortho', name: 'Orthopedic Grid', icon: Bone, count: 58 },
        { id: 'general', name: 'General Clinical', icon: Stethoscope, count: 112 },
    ];

    const procedures = [
        { name: "Coronary Artery Bypass Graft", category: "Cardiac", difficulty: "Expert", duration: "4h", learners: 1240 },
        { name: "Total Knee Arthroplasty", category: "Orthopedic", difficulty: "Advanced", duration: "2h", learners: 3400 },
        { name: "Craniotomy for Tumor", category: "Neurosurgery", difficulty: "Expert", duration: "5h", learners: 850 },
        { name: "Laparoscopic Cholecystectomy", category: "General", difficulty: "Intermediate", duration: "1h", learners: 5200 },
        { name: "Aortic Valve Replacement", category: "Cardiac", difficulty: "Expert", duration: "3.5h", learners: 980 },
        { name: "Carpal Tunnel Release", category: "Orthopedic", difficulty: "Beginner", duration: "30m", learners: 6100 },
    ];

    const filteredProcedures = procedures.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="flex flex-col h-[calc(100vh-14rem)] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade">
            {/* Search Top Bar */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search clinical protocols, specialties, or procedural codes..."
                        className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 focus:border-indigo-600 rounded-xl outline-none transition-all text-sm font-medium placeholder:text-slate-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all">
                        <Filter className="w-3.5 h-3.5" /> Filters
                    </button>
                    <div className="h-10 w-px bg-slate-200 mx-2" />
                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                        <Grid className="w-4 h-4" />
                    </button>
                    <button className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-300">
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row min-h-0">
                {/* Categories Sidebar */}
                <div className="w-full md:w-72 bg-white border-r border-slate-100 p-6 space-y-2 overflow-y-auto">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1">Clinical Specialties</h3>
                    {categories.map(cat => (
                        <button key={cat.id} className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-slate-50 text-slate-600 group transition-all border border-transparent hover:border-slate-100 shadow-sm hover:shadow-none">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-slate-50 rounded-lg group-hover:bg-indigo-600 group-hover:text-white text-slate-400 transition-all">
                                    <cat.icon className="w-4 h-4" />
                                </div>
                                <span className="text-[11px] font-black uppercase tracking-tight">{cat.name}</span>
                            </div>
                            <span className="text-[9px] font-black text-slate-400 bg-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 px-2 py-1 rounded-md transition-all">{cat.count}</span>
                        </button>
                    ))}

                    <div className="mt-8 pt-8 border-t border-slate-100">
                        <div className="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100">
                            <Sparkles className="w-5 h-5 text-indigo-600 mb-2" />
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest leading-none mb-1">New Simulation</p>
                            <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed">Spatial Holography Module v4.2 is now active.</p>
                        </div>
                    </div>
                </div>

                {/* Procedure Matrix Grid */}
                <div className="flex-1 p-8 overflow-y-auto bg-slate-50/20">
                    <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                        {filteredProcedures.map((proc, i) => (
                            <div key={i} className="card group hover:border-indigo-600/30 transition-all cursor-pointer bg-white p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                    {proc.category === 'Cardiac' ? <Heart className="w-16 h-16" /> : <Stethoscope className="w-16 h-16" />}
                                </div>

                                <div className="flex justify-between items-start mb-6 border-b border-slate-50 pb-4">
                                    <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-lg uppercase tracking-widest">{proc.category}</span>
                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-[0.15rem] ${proc.difficulty === 'Expert' ? 'bg-red-50 text-red-600 border-red-100' :
                                        proc.difficulty === 'Advanced' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                            'bg-emerald-50 text-emerald-600 border-emerald-100'
                                        }`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${proc.difficulty === 'Expert' ? 'bg-red-500' :
                                            proc.difficulty === 'Advanced' ? 'bg-amber-500' :
                                                'bg-emerald-500'
                                            }`}></div>
                                        {proc.difficulty}
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors uppercase italic tracking-tighter leading-tight">{proc.name}</h3>

                                <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-3.5 h-3.5 text-slate-300" /> {proc.duration} Simulation
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Activity className="w-3.5 h-3.5 text-slate-300" /> {proc.learners.toLocaleString()} Synthesized
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                    <button className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] flex items-center gap-2 group-hover:text-indigo-600 transition-all">
                                        Initialize Protocol <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                                    </button>
                                    <span className="w-2 h-2 rounded-full bg-slate-100 group-hover:bg-indigo-600 group-hover:animate-pulse transition-all"></span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredProcedures.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-32 text-center opacity-40">
                            <Search className="w-16 h-16 text-slate-300 mb-6" />
                            <h4 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">No Protocols Identified</h4>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2 px-12">Search parameters yielded zero matches in the Clinical Repository.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProcedureLibrary;
