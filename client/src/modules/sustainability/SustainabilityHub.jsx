import React, { useState } from 'react';
import { LayoutGrid, Camera, Zap, Users, ShieldCheck, FileBarChart, Leaf, Menu, Sparkles, ChevronRight, Activity, Globe, Cpu, Target } from 'lucide-react';
import SnapAndSortPro from './SnapAndSortPro';
import EcoTracker from './EcoTracker';
import MainLayout from '../../components/layout/MainLayout';

const SustainabilityHub = () => {
    const [activeModule, setActiveModule] = useState('dashboard');

    const navItems = [
        { id: 'dashboard', label: 'Eco Operations', icon: LayoutGrid, sub: "Resource Flow Matrix" },
        { id: 'classifier', label: 'Snap & Sort Pro', icon: Camera, sub: "Computer Vision Disposal" },
        { id: 'optimize', label: 'Grid Optimization', icon: Zap, sub: "Energy Load Balancing" },
        { id: 'engagement', label: 'Green Governance', icon: Users, sub: "Institutional Advocacy" },
        { id: 'audit', label: 'Field Audit Engine', icon: ShieldCheck, sub: "Protocol Compliance" },
        { id: 'reports', label: 'Impact Analytics', icon: FileBarChart, sub: "ESG Intelligence Hub" },
    ];

    return (
        <MainLayout
            title="Sustainability Command"
            subtitle="Environmental load synthesis and institutional resource optimization matrix."
        >
            {/* Real-time Environmental Telemetry */}
            <div className="flex flex-wrap gap-6 mb-12">
                <TelemetryHook icon={<Leaf className="w-3.5 h-3.5" />} label="Carbon Index: -12%" color="emerald" />
                <TelemetryHook icon={<Zap className="w-3.5 h-3.5" />} label="Grid Load: Optimal" color="indigo" />
                <TelemetryHook icon={<Activity className="w-3.5 h-3.5" />} label="Waste Diverted: 84%" color="amber" />
            </div>

            {/* Tactical Switcher Architecture */}
            <div className="flex flex-col gap-10">
                <div className="card p-3 bg-slate-50/50 border-slate-100 shadow-none w-full overflow-x-auto rounded-[2.5rem]">
                    <div className="flex flex-nowrap gap-3 uppercase">
                        {navItems.map(item => (
                            <TabButton
                                key={item.id}
                                active={activeModule === item.id}
                                onClick={() => setActiveModule(item.id)}
                                icon={item.icon}
                                label={item.label}
                                sub={item.sub}
                            />
                        ))}
                    </div>
                </div>

                {/* Cognitive Implementation Layer (Content Area) */}
                <div className="relative">
                    {/* Decorative HUD Elements */}
                    <div className="absolute -top-20 -right-20 w-80 h-80 bg-emerald-50/30 rounded-full blur-[100px] -z-10"></div>
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-50/30 rounded-full blur-[100px] -z-10"></div>

                    <div className="card min-h-[700px] shadow-sm border-slate-100 p-0 overflow-hidden bg-white/70 backdrop-blur-2xl">
                        <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-8 bg-white/50">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-[2rem] bg-slate-900 flex items-center justify-center shadow-2xl shadow-slate-200">
                                    {React.createElement(navItems.find(t => t.id === activeModule)?.icon || Leaf, { className: "w-8 h-8 text-white" })}
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">
                                        {navItems.find(t => t.id === activeModule)?.label}
                                    </h2>
                                    <div className="flex items-center gap-3">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{navItems.find(t => t.id === activeModule)?.sub}</p>
                                        <span className="text-slate-200">|</span>
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                                            <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
                                            <span className="text-[8px] font-black uppercase tracking-widest">Lattice Active</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                                    PROT_ECO_v9.1
                                </span>
                            </div>
                        </div>

                        <div className="p-10 animate-fade custom-scrollbar">
                            {activeModule === 'dashboard' && <EcoTracker />}
                            {activeModule === 'classifier' && <SnapAndSortPro />}
                            {activeModule === 'optimize' && <HubPlaceholder title="Grid Optimization Matrix" desc="Algorithmic energy load balancing and renewable synthesis protocols." icon={<Zap />} />}
                            {activeModule === 'engagement' && <HubPlaceholder title="Institutional Governance" desc="Member participation indices and green advocacy outreach logic." icon={<Users />} />}
                            {activeModule === 'audit' && <HubPlaceholder title="Clinical Audit Engine" desc="Mobile compliance verification for surgical and diagnostic waste." icon={<ShieldCheck />} />}
                            {activeModule === 'reports' && <HubPlaceholder title="Impact Intelligence" desc="Multi-variant ESG reporting and longitudinal sustainability analytics." icon={<FileBarChart />} />}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

/* Helper Components */
const TabButton = ({ active, onClick, icon: Icon, label, sub }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-5 px-8 py-5 rounded-[2rem] transition-all whitespace-nowrap group relative overflow-hidden ${active
            ? 'bg-white text-emerald-600 shadow-xl shadow-slate-200/50 border border-slate-100'
            : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
            }`}
    >
        <div className={`p-3 rounded-2xl transition-all ${active ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-slate-100 group-hover:bg-white border border-transparent group-hover:border-slate-100'}`}>
            <Icon className="w-5 h-5" />
        </div>
        <div className="text-left hidden md:block">
            <p className="text-[11px] font-black tracking-widest leading-none mb-1">{label}</p>
            <p className={`text-[8px] font-bold uppercase tracking-widest transition-opacity ${active ? 'opacity-60' : 'opacity-40'}`}>{sub}</p>
        </div>
        {active && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-emerald-600 rounded-t-full"></div>}
    </button>
);

const TelemetryHook = ({ icon, label, color }) => {
    const colors = {
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100"
    };
    return (
        <div className={`flex items-center gap-3 px-6 py-3 rounded-[1.5rem] border ${colors[color]} shadow-sm`}>
            {icon}
            <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">{label}</span>
        </div>
    );
};

const HubPlaceholder = ({ title, desc, icon }) => (
    <div className="flex flex-col items-center justify-center py-40 text-center animate-fade">
        <div className="relative mb-10 group">
            <div className="w-28 h-28 bg-slate-50 border border-slate-100 rounded-[3rem] flex items-center justify-center transition-all group-hover:rotate-6 group-hover:scale-110">
                {React.cloneElement(icon, { className: "w-12 h-12 text-slate-200" })}
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center border-4 border-white animate-pulse">
                <Cpu className="w-5 h-5 text-white" />
            </div>
        </div>
        <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">{title}</h3>
        <p className="max-w-md text-sm font-bold text-slate-400 uppercase tracking-widest leading-loose mb-12">
            {desc}
        </p>
        <button className="px-12 py-5 bg-slate-900 hover:bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl shadow-2xl shadow-slate-200 transition-all flex items-center gap-3 group">
            Inquire Status Matrix <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
    </div>
);

export default SustainabilityHub;
