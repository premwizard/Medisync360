import React, { useState, useEffect } from 'react';
import { Database, Shield, Activity, FileCheck, Layers, Cpu, Radio, Network, Wifi, Search, Bell, Zap, FileText, UserCheck, TestTube, Eye, Settings, Github, GitBranch, ArrowRightLeft, ShieldCheck, Code, Key, Plus, X } from 'lucide-react';
import './InteropLab.css';

// Sub-components
import DataStandardizer from './DataStandardizer';
import HIEDashboard from './HIEDashboard';
import ComplianceCenter from './ComplianceCenter';
import InteropTesting from './InteropTesting';
import MedicalDataRepositoryBrowser from './MedicalDataRepositoryBrowser';
import VisualDataPipeline from './VisualDataPipeline';
import PatientConsentDashboard from './PatientConsentDashboard';
import LiveCollaborationPanel from './LiveCollaborationPanel';
import MainLayout from '../../components/layout/MainLayout';

const InteropLab = () => {
    const [activeTab, setActiveTab] = useState('standardizer');
    const [searchQuery, setSearchQuery] = useState('');
    const [notifications] = useState(7);
    const [showQuickActions, setShowQuickActions] = useState(false);
    const [statusMetrics, setStatusMetrics] = useState({
        connectedNodes: 24,
        activeExchanges: 156,
        complianceScore: 98.7,
        lastSync: new Date()
    });

    // Live updating status metrics
    useEffect(() => {
        const interval = setInterval(() => {
            setStatusMetrics(prev => ({
                connectedNodes: prev.connectedNodes + Math.floor(Math.random() * 3) - 1,
                activeExchanges: prev.activeExchanges + Math.floor(Math.random() * 10) - 5,
                complianceScore: Math.max(95, Math.min(100, prev.complianceScore + (Math.random() - 0.5) * 0.2)),
                lastSync: new Date()
            }));
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, []);

    const tabs = [
        { id: 'standardizer', icon: Database, label: 'Data Standardizer', desc: 'Clinical Data Transformation' },
        { id: 'hie', icon: Radio, label: 'HIE Network Matrix', desc: 'Exchange Gateway Status' },
        { id: 'testing', icon: FileCheck, label: 'Interop Testing Lab', desc: 'Automated Integration Testing' },
        { id: 'compliance', icon: Shield, label: 'Security & Compliance', desc: 'Governance & Access Control' },
        { id: 'repository', icon: Github, label: 'Repository Browser', desc: 'Medical Data Repository' },
        { id: 'pipeline', icon: GitBranch, label: 'Data Pipeline', desc: 'Visual Flow & Converter' },
        { id: 'consent', icon: ShieldCheck, label: 'Consent & Audit', desc: 'Patient Consent Dashboard' },
        { id: 'api', icon: Code, label: 'API Portal', desc: 'Developer API Portal' }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'standardizer': return <DataStandardizer />;
            case 'hie': return <HIEDashboard />;
            case 'testing': return <InteropTesting />;
            case 'compliance': return <ComplianceCenter />;
            case 'repository': return <MedicalDataRepositoryBrowser />;
            case 'pipeline': return <VisualDataPipeline />;
            case 'consent': return <PatientConsentDashboard />;
            case 'api': return <LiveCollaborationPanel />;
            default: return <DataStandardizer />;
        }
    };

    const quickActions = [
        { icon: ArrowRightLeft, label: 'Convert File', action: () => setActiveTab('pipeline') },
        { icon: UserCheck, label: 'Request Access', action: () => setActiveTab('consent') },
        { icon: TestTube, label: 'Run Test', action: () => setActiveTab('testing') },
        { icon: Eye, label: 'View Audit Log', action: () => setActiveTab('consent') }
    ];

    return (
        <MainLayout
            title="Data Interoperability Lab"
            subtitle="Advanced clinical data standardization, FHIR R4 exchange, and real-time HIE monitoring."
        >
            {/* Global Search Bar & Header */}
            <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search across all tabs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="relative p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                        <Bell className="w-4 h-4 text-slate-600" />
                        {notifications > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                {notifications}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Status Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <Network className="w-4 h-4 text-indigo-600" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Connected Nodes</span>
                    </div>
                    <div className="text-xl font-black text-slate-800">{statusMetrics.connectedNodes}</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-indigo-600" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Exchanges</span>
                    </div>
                    <div className="text-xl font-black text-slate-800">{statusMetrics.activeExchanges}</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <Shield className="w-4 h-4 text-green-600" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Compliance Score</span>
                    </div>
                    <div className="text-xl font-black text-slate-800">{statusMetrics.complianceScore.toFixed(1)}%</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <Wifi className="w-4 h-4 text-indigo-600" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Sync</span>
                    </div>
                    <div className="text-sm font-bold text-slate-800">{statusMetrics.lastSync.toLocaleTimeString()}</div>
                </div>
            </div>

            {/* Main Layout with Sidebar */}
            <div className="flex gap-6 min-h-[700px]">
                {/* Left Sidebar Navigation */}
                <div className="w-80 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Navigation</h3>
                    <div className="space-y-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                                    activeTab === tab.id
                                        ? 'bg-indigo-50 border border-indigo-200 text-indigo-700'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                                }`}
                            >
                                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                                <div>
                                    <div className="text-sm font-bold">{tab.label}</div>
                                    <div className="text-xs text-slate-400">{tab.desc}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <div className="flex justify-between items-center">
                            <h2 className="section-title mb-0 flex items-center gap-2">
                                {(() => {
                                    const activeTabData = tabs.find(tab => tab.id === activeTab);
                                    const IconComponent = activeTabData?.icon;
                                    return (
                                        <>
                                            {IconComponent && <IconComponent className="w-5 h-5 text-indigo-600" />}
                                            {activeTabData?.desc}
                                        </>
                                    );
                                })()}
                            </h2>
                            <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">
                                Documentation
                            </button>
                        </div>
                    </div>

                    <div className="p-6 animate-fade-in">
                        {renderContent()}
                    </div>
                </div>
            </div>

            {/* Quick Actions Floating Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <div className="relative">
                    <button
                        onClick={() => setShowQuickActions(!showQuickActions)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl shadow-lg transition-all hover:shadow-xl"
                    >
                        <Zap className="w-5 h-5" />
                    </button>

                    {showQuickActions && (
                        <div className="absolute bottom-full right-0 mb-2 bg-white border border-slate-200 rounded-2xl shadow-lg p-2 min-w-48">
                            {quickActions.map((action, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        action.action();
                                        setShowQuickActions(false);
                                    }}
                                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left hover:bg-slate-50 transition-colors"
                                >
                                    <action.icon className="w-4 h-4 text-slate-600" />
                                    <span className="text-sm font-medium text-slate-700">{action.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default InteropLab;
