import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, ShieldAlert, Zap, Box, Activity, Info, CheckCircle, Target, GraduationCap, ChevronRight, Wand2, Globe } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';

const AdvancedHoloTutor = () => {
    const location = useLocation();
    const { topic, riskData } = location.state || { topic: "General Surgical Practice", riskData: null };

    const [tutorialData, setTutorialData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activePhaseIndex, setActivePhaseIndex] = useState(0);
    const [config] = useState({
        surgeonLevel: 'Clinical Lead',
        learningMode: 'High-Fidelity'
    });

    const generateTutorial = useCallback(() => {
        setLoading(true);
        // Simulation delay for "generation"
        setTimeout(() => {
            fetch('/api/holocare/tutorial', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    surgeonLevel: config.surgeonLevel,
                    mode: config.learningMode,
                    patientDetails: riskData ? riskData.risk_factors : {}
                })
            })
                .then(res => res.json())
                .then(data => {
                    setTutorialData(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }, 2000);
    }, [topic, config, riskData]);

    useEffect(() => {
        if (topic) generateTutorial();
    }, [topic, generateTutorial]);

    if (loading) return (
        <MainLayout title="Spatial Projection" subtitle="Initializing neural training environment...">
            <div className="flex flex-col items-center justify-center py-32 text-center animate-fade">
                <div className="relative mb-10">
                    <div className="w-24 h-24 border-4 border-slate-100 rounded-[2.5rem] flex items-center justify-center">
                        <Activity className="w-10 h-10 text-indigo-400 opacity-20" />
                    </div>
                    <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-[2.5rem] animate-spin"></div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">Synthesizing Protocol Matrix</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Deploying clinical logic for {topic}</p>
            </div>
        </MainLayout>
    );

    if (!tutorialData) return null;

    const currentPhase = tutorialData.phases ? tutorialData.phases[activePhaseIndex] : null;

    return (
        <MainLayout
            title={topic}
            subtitle={`AI Training Session: ${config.surgeonLevel} • ${config.learningMode} Synthesis`}
        >
            <div className="flex flex-col xl:flex-row gap-10 min-h-[700px] animate-fade">
                {/* Sidebar: Tactical Phases */}
                <div className="xl:w-96 flex flex-col gap-8">
                    <div className="card p-0 overflow-hidden shadow-sm border-slate-100 flex flex-col h-full">
                        <div className="bg-slate-900 p-8 text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                                <GraduationCap className="w-20 h-20" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                    <Globe className="w-3.5 h-3.5" /> Simulation Core
                                </h3>
                                <p className="text-2xl font-black uppercase italic tracking-tighter">Tactical Phases</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto bg-white">
                            {tutorialData.phases?.map((phase, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActivePhaseIndex(idx)}
                                    className={`w-full text-left p-6 border-b border-slate-50 transition-all group flex justify-between items-center ${activePhaseIndex === idx ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[10px] transition-all ${activePhaseIndex === idx ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-400 group-hover:bg-white border border-transparent group-hover:border-slate-200'}`}>
                                            0{idx + 1}
                                        </div>
                                        <div>
                                            <p className={`text-[11px] font-black uppercase tracking-tight ${activePhaseIndex === idx ? 'text-slate-900' : 'text-slate-400'}`}>{phase.name}</p>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{phase.steps.length} Protocol Steps</p>
                                        </div>
                                    </div>
                                    {activePhaseIndex === idx && <ChevronRight className="w-4 h-4 text-indigo-600 animate-in slide-in-from-left-2" />}
                                </button>
                            ))}
                        </div>

                        <div className="p-8 bg-slate-50/50 border-t border-slate-100">
                            <div className="flex justify-between items-end mb-3">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Progress</p>
                                <p className="text-sm font-black text-indigo-600">{Math.round(((activePhaseIndex + 1) / (tutorialData.phases?.length || 1)) * 100)}%</p>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: `${((activePhaseIndex + 1) / (tutorialData.phases?.length || 1)) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Patient-Specific Risks */}
                    <div className="card p-8 border-red-100 bg-red-50/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform duration-1000">
                            <ShieldAlert className="w-20 h-20 text-red-600" />
                        </div>
                        <h4 className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-6 flex items-center gap-2 relative z-10">
                            <ShieldAlert className="w-4 h-4" /> Anomaly Calibration
                        </h4>
                        <div className="space-y-4 relative z-10">
                            {riskData && riskData.risk_factors ? (
                                riskData.risk_factors.map((rf, i) => (
                                    <div key={i} className="flex gap-3 items-start p-3 bg-white border border-red-50 rounded-xl hover:shadow-md transition-all">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0 animate-pulse"></div>
                                        <p className="text-[11px] font-black text-red-900 leading-tight uppercase tracking-tight">{rf.factor}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">No unique anomalies identified in this matrix.</p>
                            )}
                        </div>
                        <p className="mt-6 text-[8px] font-black text-red-300 uppercase tracking-widest flex items-center gap-2">
                            <Zap className="w-3 h-3" /> Adaptive Logic Tuning Active
                        </p>
                    </div>
                </div>

                {/* Main Instruction Node */}
                <div className="flex-1 flex flex-col gap-10">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-8">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl shadow-slate-200">
                                <Box className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{currentPhase?.name}</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Executing Command Stream 0{activePhaseIndex + 1}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-slate-50/50 p-2 rounded-[2rem] border border-slate-100">
                            <button
                                onClick={() => setActivePhaseIndex(Math.max(0, activePhaseIndex - 1))}
                                disabled={activePhaseIndex === 0}
                                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-full hover:bg-slate-50 disabled:opacity-20 transition-all text-slate-400 hover:text-indigo-600 shadow-sm"
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </button>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 px-4">SEQ {activePhaseIndex + 1}/{tutorialData.phases?.length}</span>
                            <button
                                onClick={() => setActivePhaseIndex(Math.min((tutorialData?.phases?.length || 1) - 1, activePhaseIndex + 1))}
                                disabled={activePhaseIndex === (tutorialData?.phases?.length || 1) - 1}
                                className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded-full hover:bg-black disabled:opacity-20 transition-all shadow-xl shadow-slate-200"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8">
                        {currentPhase?.steps.map((step, idx) => (
                            <div key={idx} className="card p-10 group hover:border-indigo-100 transition-all shadow-sm relative overflow-hidden">
                                {/* Decorative Sequence Number */}
                                <div className="absolute -top-6 -right-6 text-9xl font-black text-slate-50 group-hover:text-indigo-50/50 transition-colors pointer-events-none italic opacity-50">
                                    0{idx + 1}
                                </div>

                                <div className="flex gap-10 relative z-10">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-transform">
                                                <Target className="w-4 h-4 text-white" />
                                            </div>
                                            <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{step.title}</h3>
                                        </div>
                                        <p className="text-lg font-medium text-slate-500 leading-relaxed mb-10 max-w-4xl">{step.description}</p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {step.critical_point && (
                                                <StepDetail color="red" icon={<ShieldAlert className="w-4 h-4" />} title="Execution Guard" body={step.critical_point} />
                                            )}
                                            {step.visual_cue && (
                                                <StepDetail color="emerald" icon={<Sparkles className="w-4 h-4" />} title="Spatial Orientation" body={step.visual_cue} />
                                            )}
                                            {step.tools && (
                                                <StepDetail color="indigo" icon={<Zap className="w-4 h-4" />} title="Tool Synthesis" body={step.tools} />
                                            )}
                                            {step.danger_zone && (
                                                <StepDetail color="amber" icon={<Activity className="w-4 h-4" />} title="Proximity Alert" body={step.danger_zone} />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer Nav */}
                    <div className="mt-10 p-10 bg-indigo-50 border border-indigo-100 rounded-[3rem] flex items-center justify-between">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-xl shadow-indigo-100">
                                <Wand2 className="w-7 h-7 text-indigo-600" />
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-indigo-900 uppercase italic tracking-tighter leading-none">Ready for Evaluation?</h4>
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Institutional certification protocol available</p>
                            </div>
                        </div>
                        <button className="px-10 py-5 bg-slate-900 hover:bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-slate-200 transition-all flex items-center gap-3">
                            Initialize Skills Assessment <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const StepDetail = ({ color, icon, title, body }) => {
    const colors = {
        red: "bg-red-50 border-red-100 text-red-600",
        emerald: "bg-emerald-50 border-emerald-100 text-emerald-600",
        indigo: "bg-indigo-50 border-indigo-100 text-indigo-600",
        amber: "bg-amber-50 border-amber-100 text-amber-600"
    };
    const bodyColors = {
        red: "text-red-900",
        emerald: "text-emerald-900",
        indigo: "text-indigo-900",
        amber: "text-amber-900"
    };
    return (
        <div className={`p-6 rounded-[2rem] border transition-all hover:bg-white group/item ${colors[color]}`}>
            <p className="text-[10px] font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                {icon} {title}
            </p>
            <p className={`text-xs font-bold leading-relaxed uppercase tracking-tight italic ${bodyColors[color]}`}>"{body}"</p>
        </div>
    );
};

export default AdvancedHoloTutor;
