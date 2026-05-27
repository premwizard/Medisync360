import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, FileText, Search, Lock, Gavel, Globe, ChevronRight } from 'lucide-react';

const ComplianceCenter = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-fade">
            {/* Regulatory Status Architecture */}
            <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                        <Gavel className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Regulatory Status</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Audit Log & Compliance Nodes</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <ComplianceRow
                        label="HIPAA Protocol Baseline"
                        sub="Audit Logic: Q4-2024 Verified"
                        score="98% INDEX"
                        icon={<Lock className="w-5 h-5" />}
                        color="emerald"
                    />
                    <ComplianceRow
                        label="FHIR R4 Governance"
                        sub="ONC Cures Act Synthesis Final"
                        score="NOMINAL"
                        icon={<Globe className="w-5 h-5" />}
                        color="indigo"
                    />
                    <ComplianceRow
                        label="Consent Management Hub"
                        sub="2 Pending Protocol Reviews"
                        score="ACTION REQ"
                        icon={<AlertTriangle className="w-5 h-5" />}
                        color="amber"
                        action="Execute"
                    />
                </div>

                <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] text-white mt-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                        <ShieldCheck className="w-20 h-20 text-indigo-400" />
                    </div>
                    <div className="relative z-10">
                        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-4">Institutional Guard</h4>
                        <p className="text-xl font-black uppercase italic tracking-tighter mb-4">Bilateral Data Protection</p>
                        <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase tracking-tight italic">"Executing real-time encrypted tunnel logic for all cross-institutional HIE exchanges. SOC-2 Type II Parity maintained."</p>
                    </div>
                </div>
            </div>

            {/* Standards Library Grid */}
            <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
                        <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Standards Library</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Ontology & Schema Repository</p>
                    </div>
                </div>

                <div className="card p-0 overflow-hidden shadow-sm border-slate-100 flex flex-col h-[600px]">
                    <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-tight focus:ring-2 focus:ring-indigo-500/10 outline-none transition-all" placeholder="Search ICD-10, LOINC, SNOMED..." />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {[
                            { code: "J01.90", sys: "ICD-10", desc: "Acute Sinusitis (Unspecified Matrix)", color: "purple" },
                            { code: "8867-4", sys: "LOINC", desc: "Heart Rate Rhythm Telemetry", color: "blue" },
                            { code: "73211009", sys: "SNOMED", desc: "Diabetes Mellitus Node Synthesis", color: "orange" },
                            { code: "R50.9", sys: "ICD-10", desc: "Fever Response Node (Unspecified)", color: "purple" },
                            { code: "442.2", sys: "ICD-10", desc: "Surgical Site Calibration Log", color: "purple" }
                        ].map((item, i) => (
                            <div key={i} className="p-8 border-b border-slate-50 bg-white hover:bg-slate-50 group transition-all cursor-pointer flex items-center justify-between">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[10px] font-black bg-slate-900 px-3 py-1 rounded text-white shadow-xl shadow-slate-200">{item.code}</span>
                                        <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest border border-current opacity-60 ${item.sys === 'ICD-10' ? 'text-purple-600' : item.sys === 'LOINC' ? 'text-blue-600' : 'text-orange-600'}`}>
                                            {item.sys} SYSTEM
                                        </span>
                                    </div>
                                    <p className="text-[11px] font-black text-slate-900 uppercase italic tracking-tight leading-relaxed">{item.desc}</p>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-indigo-600 transition-all group-hover:translate-x-1" />
                            </div>
                        ))}
                    </div>
                    <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-center">
                        <button className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Load Full Institutional Dictionary</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const ComplianceRow = ({ label, sub, score, icon, color, action }) => {
    const colors = {
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100"
    };
    const iconColors = {
        emerald: "bg-emerald-100 text-emerald-600",
        indigo: "bg-indigo-100 text-indigo-600",
        amber: "bg-amber-100 text-amber-600"
    };
    return (
        <div className="card p-6 border-slate-100 shadow-sm flex items-center justify-between hover:border-slate-300 transition-all group">
            <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${iconColors[color]}`}>
                    {icon}
                </div>
                <div>
                    <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{label}</h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{sub}</p>
                </div>
            </div>
            {action ? (
                <button className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${colors[color]}`}>
                    {action} Node
                </button>
            ) : (
                <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${colors[color]}`}>
                    {score}
                </div>
            )}
        </div>
    );
};

export default ComplianceCenter;
