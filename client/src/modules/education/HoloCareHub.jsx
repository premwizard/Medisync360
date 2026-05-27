import React, { useState } from 'react';
import { Layout, Box, GraduationCap, BarChart2, Users, Settings, Trophy, Library, Building, Orbit, Sparkles, Play } from 'lucide-react';
import HologramViewer from './HologramViewer';
import SurgicalTutorPro from './SurgicalTutorPro';
import ProcedureLibrary from './ProcedureLibrary';
import LearningDashboard from './LearningDashboard';
import CollaborationHub from './CollaborationHub';
import HoloCareAdmin from './HoloCareAdmin';
import MainLayout from '../../components/layout/MainLayout';

const HoloCareHub = () => {
    const [activeTab, setActiveTab] = useState('viewer');

    const tabs = [
        { id: 'viewer', icon: Box, label: '3D Viewer' },
        { id: 'library', icon: Library, label: 'Procedure Library' },
        { id: 'tutor', icon: GraduationCap, label: 'AI Clinical Tutor' },
        { id: 'analytics', icon: BarChart2, label: 'Learning Stats' },
        { id: 'community', icon: Users, label: 'Medical Social' },
        { id: 'admin', icon: Building, label: 'Lab Admin' },
    ];

    return (
        <MainLayout
            title="HoloCare VR Education"
            subtitle="The ultimate spatial computing platform for advanced clinical pedagogy and simulation."
        >
            {/* Active Session Info */}
            <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="card flex-1 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-sm">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 14}`} alt="user" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">Live Simulation Session</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Cardiology Advanced • 14 Active</p>
                        </div>
                    </div>
                    <button className="btn-primary py-2 px-6 flex items-center gap-2">
                        <Play className="w-4 h-4 fill-current" /> Join Hub
                    </button>
                </div>
                <div className="card w-fit flex items-center gap-3">
                    <Orbit className="w-5 h-5 text-indigo-600 animate-spin-slow" />
                    <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">VR Interface Sync: 100%</span>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="card p-2 bg-slate-50 border-slate-200 shadow-none mb-8 w-full overflow-x-auto">
                <div className="flex flex-nowrap gap-2">
                    {tabs.map(item => (
                        <TabButton
                            key={item.id}
                            active={activeTab === item.id}
                            onClick={() => setActiveTab(item.id)}
                            icon={item.icon}
                            label={item.label}
                        />
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="card min-h-[600px] shadow-sm overflow-hidden p-0">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="section-title mb-0 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-indigo-600" />
                        {tabs.find(t => t.id === activeTab)?.label}
                    </h2>
                    <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-indigo-600">
                        Help Center
                    </button>
                </div>

                <div className="p-8 animate-fade h-full">
                    {activeTab === 'viewer' && <HologramViewer />}
                    {activeTab === 'library' && <ProcedureLibrary />}
                    {activeTab === 'tutor' && <SurgicalTutorPro />}
                    {activeTab === 'analytics' && <LearningDashboard />}
                    {activeTab === 'community' && <CollaborationHub />}
                    {activeTab === 'admin' && <HoloCareAdmin />}
                </div>
            </div>
        </MainLayout>
    );
};

const TabButton = ({ active, onClick, icon: Icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${active
            ? 'bg-white text-indigo-600 shadow-sm border border-slate-200'
            : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
            }`}
    >
        <Icon className={`w-4 h-4 ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
        {label}
    </button>
);

export default HoloCareHub;
