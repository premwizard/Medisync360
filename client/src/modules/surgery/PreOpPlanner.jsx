import React, { useState } from 'react';
import { ClipboardCheck, Printer, FileText, CheckSquare, Anchor, ShieldCheck, Activity, Clock, FileSearch, Sparkles, Check, X, ArrowRight } from 'lucide-react';

const PreOpPlanner = () => {
    const [checklist, setChecklist] = useState({
        signIn: [
            { id: 1, label: "Patient Identity & Anatomical Site Confirmed", checked: true },
            { id: 2, label: "Consent Verification Protocol", checked: true },
            { id: 3, label: "Surgical Site Marked (Clinical Ink)", checked: true },
            { id: 4, label: "Anesthesia Safety Grid Analysis", checked: false },
            { id: 5, label: "Pulse Oximetry Functional Test", checked: false },
        ],
        timeOut: [
            { id: 6, label: "Team Introduction Matrix Complete", checked: false },
            { id: 7, label: "Surgeon Analysis: Critical Steps", checked: false },
            { id: 8, label: "Antibiotic Prophylaxis (<60m Window)", checked: false },
            { id: 9, label: "Diagnostic Imaging Synchronized", checked: false },
        ]
    });

    const toggle = (section, id) => {
        setChecklist({
            ...checklist,
            [section]: checklist[section].map(i => i.id === id ? { ...i, checked: !i.checked } : i)
        });
    };

    const totalSteps = checklist.signIn.length + checklist.timeOut.length;
    const completedSteps = [...checklist.signIn, ...checklist.timeOut].filter(i => i.checked).length;
    const progress = Math.round((completedSteps / totalSteps) * 100);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade">
            {/* Left: Checklist Command Center */}
            <div className="space-y-6">
                <div className="card p-0 overflow-hidden shadow-sm border-slate-100 flex flex-col h-full">
                    {/* Header with Progress */}
                    <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ClipboardCheck className="w-24 h-24" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" /> Safety Protocol Hub
                            </h2>
                            <div className="flex justify-between items-end">
                                <div>
                                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">WHO Compliance Grid</h3>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Version 4.2-Global</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-blue-400 tracking-tighter italic">{progress}%</p>
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Protocol Sync</p>
                                </div>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-1.5 mt-6 overflow-hidden">
                                <div className="bg-blue-600 h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 space-y-10 bg-white">
                        <ChecklistSection
                            title="Sign In Sequence"
                            subtitle="Pre-Induction Authorization"
                            items={checklist.signIn}
                            onToggle={id => toggle('signIn', id)}
                            color="blue"
                        />
                        <ChecklistSection
                            title="Time Out Sequence"
                            subtitle="Pre-Incision Verification"
                            items={checklist.timeOut}
                            onToggle={id => toggle('timeOut', id)}
                            color="teal"
                        />

                        <button className="w-full py-4 bg-slate-50 border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 hover:bg-white transition-all rounded-2xl flex items-center justify-center gap-2">
                            <Printer className="w-4 h-4" /> Print Procedural Logs
                        </button>
                    </div>
                </div>
            </div>

            {/* Right: Operative Plan Document - Clean SaaS Look */}
            <div className="card p-10 border-slate-100 shadow-xl shadow-slate-200/50 bg-white relative group">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-teal-500 to-blue-400 opacity-60"></div>

                <div className="flex justify-between items-start mb-12 border-b border-slate-50 pb-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-blue-600" />
                            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Neural Operative synthesis</h2>
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Operative Plan</h3>
                        <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg w-max uppercase tracking-widest">Validated by AI-Advocate</p>
                    </div>
                    <div className="text-right space-y-1">
                        <p className="text-xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">John Doe</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MRN-88429-11</p>
                        <div className="flex items-center gap-2 justify-end text-[9px] font-black text-teal-600 uppercase mt-2">
                            <Activity className="w-3 h-3" /> Telemetry Active
                        </div>
                    </div>
                </div>

                <div className="space-y-10 relative z-10">
                    <DocSection title="Target Procedure" icon={<FileSearch className="w-4 h-4" />}>
                        <p className="text-sm font-bold text-slate-800 uppercase tracking-tight leading-relaxed">Total Knee Arthroplasty (Right), Cemented, Posterior Stabilized Matrix Protocol.</p>
                    </DocSection>

                    <DocSection title="Anesthesia Strategy" icon={<Activity className="w-4 h-4" />}>
                        <p className="text-sm font-medium text-slate-500 leading-relaxed italic">"Execute spinal anesthesia with propofol sedation protocol. Calibrate arterial line for high-fidelity hemodynamic monitoring. Contraindicated: Fluid overload."</p>
                    </DocSection>

                    <DocSection title="Risk Mitigation Core" icon={<ShieldCheck className="w-4 h-4" />}>
                        <div className="grid gap-4">
                            <RiskItem label="Hemorrhage Risk" type="Critical" body="Type & Screen active. Deploy Tranexamic acid 1g IV prior to release." />
                            <RiskItem label="Pathogen Defense" type="Standard" body="Cefazolin 2g IV authorization. Chlorhexidine chemical prep." />
                            <RiskItem label="VTE Engine" type="Post-Op" body="SCDs operational parity. Initialize Lovenox at POD#1." />
                        </div>
                    </DocSection>

                    <DocSection title="Instrument Grid" icon={<Anchor className="w-4 h-4" />}>
                        <div className="flex flex-wrap gap-3">
                            <ToolBadge label="Implant Size 7/8" />
                            <ToolBadge label="Cement Synth-Mixer" />
                            <ToolBadge label="Tourniquet Hub" />
                            <ToolBadge label="Pulse Lavage" />
                        </div>
                    </DocSection>

                    <div className="pt-8 border-t border-slate-100 flex justify-between items-center text-[9px] font-black text-slate-300 uppercase tracking-widest">
                        <span>Hash: MS360-9128-44-X</span>
                        <span>Clinical Governance ID: EXEC-01</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const ChecklistSection = ({ title, subtitle, items, onToggle, color }) => (
    <div className="space-y-4">
        <div>
            <h4 className={`text-[11px] font-black text-${color === 'blue' ? 'blue-600' : 'teal-600'} uppercase tracking-[0.2em] mb-1`}>{title}</h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{subtitle}</p>
        </div>
        <div className="grid gap-2">
            {items.map(item => (
                <button
                    key={item.id}
                    onClick={() => onToggle(item.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all border group text-left ${item.checked ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${item.checked ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-300 group-hover:bg-slate-200'}`}>
                        {item.checked && <Check className="w-4 h-4" />}
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-tight ${item.checked ? 'text-slate-900 line-through opacity-40' : 'text-slate-600'}`}>{item.label}</span>
                </button>
            ))}
        </div>
    </div>
);

const DocSection = ({ title, icon, children }) => (
    <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] border-b border-slate-50 w-full pb-2">
            <span className="text-blue-600">{icon}</span> {title}
        </h4>
        <div className="pl-6 border-l-2 border-slate-50">{children}</div>
    </div>
);

const RiskItem = ({ label, type, body }) => (
    <div className="space-y-1">
        <div className="flex items-center gap-2">
            <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{label}</p>
            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${type === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>{type}</span>
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{body}</p>
    </div>
);

const ToolBadge = ({ label }) => (
    <span className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 group hover:bg-blue-50 hover:border-blue-100 hover:text-blue-600 transition-all cursor-default">
        <Anchor className="w-3 h-3 opacity-30 group-hover:opacity-100 transition-opacity" /> {label}
    </span>
);

export default PreOpPlanner;
