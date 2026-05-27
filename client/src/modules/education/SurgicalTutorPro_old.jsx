import React, { useState } from 'react';
import { BookOpen, CheckCircle, ChevronRight, PlayCircle, AlertTriangle, GraduationCap, ArrowRight, HelpCircle, ShieldAlert, Zap, Globe, Clock, Box } from 'lucide-react';

const SurgicalTutorPro = () => {
    const [selectedPhase, setSelectedPhase] = useState(0);
    const [activeStep, setActiveStep] = useState(0);

    const procedure = {
        name: "Coronary Artery Bypass Graft (CABG)",
        difficulty: "Expert",
        duration: "3-4 Hours",
        phases: [
            {
                title: "Prep & Anesthesia",
                steps: [
                    { name: "Induction", desc: "General anesthesia with endotracheal intubation.", tips: "Monitor hemodynamics closely during induction." },
                    { name: "Line Placement", desc: "Arterial line and central venous catheter placement.", tips: "Use ultrasound guidance for CVC." }
                ]
            },
            {
                title: "Incision & Exposure",
                steps: [
                    { name: "Median Sternotomy", desc: "Midline incision from sternal notch to xiphoid.", tips: "Ensure saw is vertical to avoid uneven cut." },
                    { name: "Pericardial Opening", desc: "Open pericardium vertically.", tips: "Watch for phrenic nerve laterally." }
                ]
            },
            {
                title: "Graft Harvesting",
                steps: [
                    { name: "Saphenous Vein", desc: "Endoscopic or open harvest from leg.", warning: "Handle vein gently to avoid endothelial damage." },
                    { name: "LIMA Harvest", desc: "Harvest Left Internal Mammary Artery.", warning: "Do not injure the artery; it is the primary lifeline." }
                ]
            }
        ]
    };

    const currentPhaseData = procedure.phases[selectedPhase];
    const currentStepData = currentPhaseData.steps[activeStep];

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-14rem)] gap-8 animate-fade">
            {/* Left Sidebar: Procedure Architecture */}
            <div className="w-full lg:w-80 flex flex-col gap-6">
                <div className="card p-0 overflow-hidden shadow-sm flex flex-col h-full">
                    <div className="bg-slate-900 p-6 text-white">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-indigo-600 rounded-lg">
                                <GraduationCap className="w-5 h-5" />
                            </div>
                            <h2 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Tactical Tutor</h2>
                        </div>
                        <h3 className="text-xl font-black italic uppercase tracking-tighter leading-none">{procedure.name}</h3>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-slate-50/30">
                        {procedure.phases.map((phase, idx) => (
                            <button
                                key={idx}
                                onClick={() => { setSelectedPhase(idx); setActiveStep(0); }}
                                className={`w-full text-left p-4 rounded-xl transition-all border ${selectedPhase === idx ? 'bg-white border-indigo-200 shadow-sm text-indigo-600' : 'border-transparent text-slate-400 hover:bg-white hover:text-slate-600'}`}
                            >
                                <p className="text-[9px] font-black uppercase tracking-widest mb-1 opacity-60">Phase 0{idx + 1}</p>
                                <p className="text-sm font-black uppercase tracking-tight">{phase.title}</p>
                            </button>
                        ))}
                    </div>

                    <div className="p-6 bg-white border-t border-slate-100">
                        <div className="flex justify-between items-end mb-2">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Synthesis</p>
                            <p className="text-sm font-black text-indigo-600">35.4%</p>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-indigo-600 h-full w-[35%] rounded-full transition-all duration-1000"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 card shadow-sm p-0 overflow-hidden flex flex-col border-slate-100">
                {/* Step Header */}
                <div className="h-20 px-10 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest">PHASE 0{selectedPhase + 1}</div>
                        <div className="px-3 py-1 bg-white border border-slate-200 text-slate-900 rounded-lg text-[10px] font-black uppercase tracking-widest">STEP 0{activeStep + 1}</div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Globe className="w-4 h-4 text-slate-300" />
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Global Protocol Synchronized</span>
                    </div>
                </div>

                <div className="p-10 flex-1 overflow-y-auto space-y-10">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black text-slate-900 italic uppercase tracking-tighter leading-none group">
                            {currentStepData.name}
                        </h1>
                        <p className="text-lg font-medium text-slate-500 leading-relaxed max-w-3xl">
                            {currentStepData.desc}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {currentStepData.warning && (
                            <div className="p-6 bg-red-50 border border-red-100 rounded-[2rem] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <ShieldAlert className="w-16 h-16 text-red-600" />
                                </div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-200">
                                        <ShieldAlert className="w-4 h-4 text-white" />
                                    </div>
                                    <h4 className="text-[10px] font-black text-red-600 uppercase tracking-widest">Critical Guardrail</h4>
                                </div>
                                <p className="text-sm font-bold text-red-900 uppercase tracking-tight leading-relaxed italic">"{currentStepData.warning}"</p>
                            </div>
                        )}
                        {currentStepData.tips && (
                            <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-[2rem] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Zap className="w-16 h-16 text-indigo-600" />
                                </div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                                        <BookOpen className="w-4 h-4 text-white" />
                                    </div>
                                    <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Expert Protocol</h4>
                                </div>
                                <p className="text-sm font-bold text-indigo-900 uppercase tracking-tight leading-relaxed italic">"{currentStepData.tips}"</p>
                            </div>
                        )}
                    </div>

                    {/* Media Interface */}
                    <div className="relative aspect-[21/9] bg-slate-900 rounded-[2.5rem] overflow-hidden group shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80"
                            alt="Visual Context"
                            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-20 transition-all duration-700 pointer-events-none"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10 cursor-pointer">
                            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500 shadow-2xl">
                                <PlayCircle className="w-10 h-10 text-white group-hover:text-slate-900 transition-colors" />
                            </div>
                            <h4 className="mt-6 text-[10px] font-black text-white uppercase tracking-[0.3em] group-hover:text-indigo-400 transition-colors">Observe Clinical Technique Video</h4>
                        </div>
                        <div className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-lg rounded-full border border-white/10">
                            <Clock className="w-3.5 h-3.5 text-white/50" />
                            <span className="text-[9px] font-black text-white uppercase tracking-widest">3:24 Session</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Controls */}
                <div className="h-24 px-10 border-t border-slate-50 flex items-center justify-between bg-white">
                    <button
                        onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                        disabled={activeStep === 0}
                        className="btn-secondary px-8 flex items-center gap-3 disabled:opacity-20 border-slate-200 text-slate-400"
                    >
                        <ChevronRight className="w-4 h-4 rotate-180" /> Previous Sequence
                    </button>

                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors mr-6">
                            <HelpCircle className="w-4 h-4 text-slate-300" /> Consult Mentor
                        </button>
                        <button
                            onClick={() => setActiveStep(Math.min(currentPhaseData.steps.length - 1, activeStep + 1))}
                            className="btn-primary py-4 px-10 bg-slate-900 hover:bg-black shadow-xl shadow-slate-200"
                        >
                            Next Sequence <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SurgicalTutorPro;
