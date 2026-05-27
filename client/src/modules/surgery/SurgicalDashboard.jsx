import React, { useState } from 'react';
import { Sparkles, ClipboardList, BarChart3, HeartPulse, ShieldCheck, Activity, ArrowRight, ChevronRight, Zap, Target, Clock } from 'lucide-react';

// Sub-components
import SurgicalRiskForm from './SurgicalRiskForm';
import RiskPredictionResults from './RiskPredictionResults';
import PreOpPlanner from './PreOpPlanner';
import SurgicalAnalytics from './SurgicalAnalytics';
import MainLayout from '../../components/layout/MainLayout';

const SurgicalDashboard = () => {
    const [activeTab, setActiveTab] = useState('assessment'); // assessment, results, planner, analytics
    const [analysisData, setAnalysisData] = useState(null);

    const handleAnalyze = (formData) => {
        console.log("Analyzing formData:", formData);
        const mockResult = {
            riskScore: 72,
            mortality_risk: "3.5%",
            complications: [
                { name: 'Surgical Site Infection', prob: 12.5, timeline: 'Week 1', prevention: 'Strict glycemic control' },
                { name: 'Acute Kidney Injury', prob: 8.2, timeline: 'Day 1-3', prevention: 'Maintain MAP > 65' },
                { name: 'Delirium', prob: 15.0, timeline: 'Day 1-2', prevention: 'Avoid Benzos' }
            ]
        };
        setAnalysisData(mockResult);
        setActiveTab('results');
    };

    return (
        <MainLayout
            title="Surgical Intelligence Hub"
            subtitle="AI-driven perioperative stratification and clinical outcome synthesized matrix."
        >
            {/* Mission Critical Status Hooks */}
            <div className="flex flex-wrap gap-6 mb-10">
                <StatusHook icon={<ShieldCheck className="w-3.5 h-3.5" />} label="Clinical Grade AI" color="blue" />
                <StatusHook icon={<Activity className="w-3.5 h-3.5" />} label="Live Protocol Feed" color="teal" />
                <StatusHook icon={<Zap className="w-3.5 h-3.5" />} label="Neural Risk Engine" color="amber" />
            </div>

            {/* Tactical Switcher */}
            <div className="flex flex-col gap-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-slate-50/50 p-3 rounded-[2rem] border border-slate-100">
                    <div className="flex flex-wrap gap-2">
                        <TabButton active={activeTab === 'assessment'} onClick={() => setActiveTab('assessment')} icon={Sparkles} label="Intake Matrix" color="blue" />
                        <TabButton active={activeTab === 'results'} onClick={() => setActiveTab('results')} icon={HeartPulse} label="Risk Prediction" color="blue" />
                        <TabButton active={activeTab === 'planner'} onClick={() => setActiveTab('planner')} icon={Clock} label="Op-Plan Logic" color="blue" />
                        <TabButton active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} icon={BarChart3} label="Unit Intelligence" color="blue" />
                    </div>
                </div>

                {/* Content Node Architecture */}
                <div className="relative">
                    {/* Decorative Background Elements */}
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-50/50 rounded-full blur-3xl -z-10"></div>

                    <div className="card min-h-[700px] shadow-sm border-slate-100 p-0 overflow-hidden bg-white/70 backdrop-blur-xl">
                        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 bg-white/50">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-500/20">
                                    {activeTab === 'assessment' && <Sparkles className="w-6 h-6 text-white" />}
                                    {activeTab === 'results' && <HeartPulse className="w-6 h-6 text-white" />}
                                    {activeTab === 'planner' && <ClipboardList className="w-6 h-6 text-white" />}
                                    {activeTab === 'analytics' && <BarChart3 className="w-6 h-6 text-white" />}
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">
                                        {activeTab === 'assessment' && "Clinical Intake Protocol"}
                                        {activeTab === 'results' && "AI Risk Synthesis"}
                                        {activeTab === 'planner' && "Operative Framework"}
                                        {activeTab === 'analytics' && "Performance Telemetry"}
                                    </h2>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                        {activeTab === 'assessment' && "Patient demographics & baseline logic"}
                                        {activeTab === 'results' && "Multi-variant mortality & morbidity metrics"}
                                        {activeTab === 'planner' && "Perioperative safety & sequence control"}
                                        {activeTab === 'analytics' && "Institutional surgical outcome tracking"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                    SECURE_PROTOCOL_v4.2
                                </span>
                            </div>
                        </div>

                        <div className="p-10 animate-fade">
                            {activeTab === 'assessment' && <SurgicalRiskForm onAnalyze={handleAnalyze} />}
                            {activeTab === 'results' && (
                                analysisData ? <RiskPredictionResults data={analysisData} /> :
                                    <div className="flex flex-col items-center justify-center py-40 text-center">
                                        <div className="relative mb-8">
                                            <div className="w-24 h-24 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center justify-center">
                                                <Target className="w-10 h-10 text-slate-200" />
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white animate-pulse">
                                                <Sparkles className="w-4 h-4 text-white" />
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">Awaiting Intelligence</h3>
                                        <p className="max-w-xs text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose mb-10">
                                            Execute the clinical intake protocol to synthesize predictive risk metrics.
                                        </p>
                                        <button
                                            onClick={() => setActiveTab('assessment')}
                                            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-blue-500/20 transition-all flex items-center gap-3 group"
                                        >
                                            Initialize Assessment <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                            )}
                            {activeTab === 'planner' && <PreOpPlanner />}
                            {activeTab === 'analytics' && <SurgicalAnalytics />}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const TabButton = ({ active, onClick, icon: Icon, label, color = "blue" }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all whitespace-nowrap group ${active
            ? `bg-white text-blue-600 shadow-xl shadow-blue-100 border border-slate-100`
            : 'text-slate-400 hover:text-slate-600 hover:bg-white'
            }`}
    >
        <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? 'text-blue-600' : 'text-slate-300'}`} />
        {label}
    </button>
);

const StatusHook = ({ icon, label, color }) => {
    const colors = {
        blue: "bg-blue-50 text-blue-600 border-blue-100",
        teal: "bg-teal-50 text-teal-600 border-teal-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100"
    };
    return (
        <div className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl border ${colors[color]}`}>
            <span className="opacity-70">{icon}</span>
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </div>
    );
};

export default SurgicalDashboard;
