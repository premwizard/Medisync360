import React, { useState } from 'react';
import {
    ShieldCheck, Upload, FileText, CheckCircle2, Clock,
    AlertCircle, Download, Share2, QrCode, Shield, Award, ExternalLink, Copy, Check, ChevronRight, Zap, Target, Cpu, Globe, Lock
} from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';

const CredentialingVerifier = () => {
    const [activeTab, setActiveTab] = useState('documents');
    const [copied, setCopied] = useState(false);

    const documents = [
        { id: 1, name: "Medical Practitioner License (MD/DO)", status: "verified", expiry: "2026-12-31", progress: 100, code: "LIC-8821-X", type: "CRITICAL" },
        { id: 2, name: "Advanced Trauma Life Support (ATLS)", status: "pending", expiry: "2024-08-15", progress: 60, code: "CRT-4420-B", type: "MAINTENANCE" },
        { id: 3, name: "Specialist Board Certification", status: "expired", expiry: "2023-11-01", progress: 100, code: "BRD-9912-A", type: "URGENT" },
        { id: 4, name: "Clinical Background Clearance", status: "missing", expiry: null, progress: 0, code: "PENDING", type: "REQUIRED" },
    ];

    const copyLink = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <MainLayout title="Credentialing Node" subtitle="Professional clinical verifications, license synthesized matrix, and compliance governance.">
            <div className="flex flex-col gap-10 animate-fade">

                {/* Tactical Status Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-1">
                    <StatusMetric label="Compliance Index" value="88.4%" icon={<ShieldCheck className="w-5 h-5 text-emerald-600" />} color="emerald" detail="In Sync: +2.1%" />
                    <StatusMetric label="Verified Protocols" value="03" icon={<Award className="w-5 h-5 text-indigo-600" />} color="indigo" detail="Active Nodes" />
                    <StatusMetric label="Cycle Variance" value="01" icon={<Clock className="w-5 h-5 text-amber-600" />} color="amber" detail="Awaiting Hook" />
                    <StatusMetric label="Institutional Rank" value="L4" icon={<Shield className="w-5 h-5 text-slate-800" />} color="slate" detail="Executive Tier" />
                </div>

                {/* Professional Implementation Container */}
                <div className="card p-0 overflow-hidden shadow-2xl shadow-slate-200/50 border-slate-100 bg-white/70 backdrop-blur-xl group relative">

                    {/* Decorative HUD Background */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/30 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                    {/* Navigation Architecture */}
                    <div className="flex border-b border-slate-50 bg-slate-50/30 p-2">
                        {['documents', 'digital-pass'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] transition-all rounded-2xl ${activeTab === tab ? 'bg-white text-indigo-600 shadow-xl shadow-indigo-50 border border-slate-100' : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'}`}
                            >
                                {tab.replace('-', ' ')}
                            </button>
                        ))}
                    </div>

                    <div className="p-10">
                        {activeTab === 'documents' && (
                            <div className="space-y-10">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-1">Licensing Matrix</h3>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Autonomous verification of professional certifications.</p>
                                    </div>
                                    <button className="h-14 px-10 bg-slate-900 hover:bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-2xl shadow-slate-200 flex items-center gap-3 group">
                                        <Upload className="w-4 h-4 transition-transform group-hover:-translate-y-1" /> Ingest Protocol
                                    </button>
                                </div>

                                <div className="grid gap-4">
                                    {documents.map(doc => (
                                        <CredentialRow key={doc.id} doc={doc} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'digital-pass' && (
                            <div className="flex flex-col xl:flex-row gap-16 items-start py-6">
                                {/* Synthetic ID Architecture */}
                                <div className="w-full max-w-sm mx-auto xl:mx-0">
                                    <div className="relative group perspective-1000">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-indigo-600 to-emerald-600 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                                        <div className="relative bg-slate-900 rounded-[2.8rem] p-1 border border-white/10 shadow-3xl overflow-hidden">
                                            <div className="bg-white rounded-[2.5rem] p-12 flex flex-col items-center text-center relative overflow-hidden">
                                                {/* Holographic HUD Overlay */}
                                                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-600 via-indigo-600 to-emerald-600"></div>
                                                <div className="absolute top-4 right-8 flex gap-1">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-100"></div>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-100"></div>
                                                </div>

                                                <div className="w-32 h-32 rounded-[2rem] bg-slate-50 border border-slate-100 shadow-2xl mb-8 overflow-hidden transform group-hover:scale-110 transition-transform duration-700">
                                                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander&backgroundColor=f8fafc" alt="Node" className="w-full h-full object-cover" />
                                                </div>

                                                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none mb-3">Dr. A. Wright</h2>
                                                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-10 bg-indigo-50 px-4 py-1.5 rounded-full">Neuro-Systems Specialist</p>

                                                <div className="w-full space-y-5 mb-10">
                                                    <IDDataRow label="Node Logic" value="MD-WR-88291" mono />
                                                    <IDDataRow label="Lattice Trust" value="EXECUTIVE" bold color="text-emerald-600" />
                                                    <IDDataRow label="Sync Hub" value="US-MED-EAST" mono />
                                                </div>

                                                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-50 mb-4 group-hover:bg-white transition-colors">
                                                    <QrCode className="w-28 h-28 text-slate-900 opacity-90 group-hover:scale-105 transition-transform" />
                                                </div>
                                                <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">Institutional Verification Node</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Governance Command Hub */}
                                <div className="flex-1 w-full space-y-8">
                                    <div className="card p-10 border-slate-100 shadow-sm bg-slate-50/50 backdrop-blur-md relative overflow-hidden">
                                        <div className="absolute -top-10 -right-10 opacity-5">
                                            <Globe className="w-40 h-40 text-indigo-600" />
                                        </div>
                                        <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                                            <Shield className="w-4 h-4 text-indigo-600" /> Governance Command Hub
                                        </h4>
                                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 leading-loose italic">
                                            Deploy verified clinical protocols to high-fidelity institutional networks for autonomous contract synchronization.
                                        </p>

                                        <div className="space-y-6">
                                            <div className="flex gap-3 p-3 bg-white rounded-3xl border border-slate-200 focus-within:ring-8 focus-within:ring-indigo-600/5 transition-all">
                                                <input readOnly value="https://sync.ms360.med/node/axw-882" className="flex-1 bg-transparent border-none text-[11px] font-black text-slate-400 font-mono px-4 outline-none" />
                                                <button
                                                    onClick={copyLink}
                                                    className={`h-12 px-8 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${copied ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-black'}`}
                                                >
                                                    {copied ? <Check className="w-4 h-4" /> : 'Copy Protocol'}
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <ActionBtn icon={<Download className="w-4 h-4" />} label="Export Logic" />
                                                <ActionBtn icon={<Share2 className="w-4 h-4" />} label="Lattice Sync" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card border-red-50 bg-red-50/30 p-10 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4">
                                            <AlertCircle className="w-5 h-5 text-red-400 italic" />
                                        </div>
                                        <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mb-3">Audit Protocol Alert</p>
                                        <p className="text-sm font-bold text-slate-700 uppercase tracking-widest leading-relaxed italic">
                                            Clinical Board certification lifecycle ends in <span className="text-red-600 underline">12 days</span>. Trust index deceleration imminent without protocol ingestion.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

/* Helper Components */
const StatusMetric = ({ label, value, icon, color, detail }) => {
    const colors = {
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100",
        slate: "bg-slate-50 text-slate-800 border-slate-100"
    };
    return (
        <div className="card p-8 border-slate-100 shadow-sm group hover:border-slate-300 transition-all flex items-center justify-between">
            <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 shadow-sm ${colors[color]}`}>
                    {icon}
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{label}</p>
                    <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{value}</h3>
                </div>
            </div>
            <div className="text-right">
                <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{detail}</p>
            </div>
        </div>
    );
};

const CredentialRow = ({ doc }) => (
    <div className="p-8 rounded-[2.5rem] bg-white border border-slate-50 hover:border-slate-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-8 flex-1">
            <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all group-hover:rotate-6 ${doc.status === 'verified' ? 'bg-emerald-50 text-emerald-600' :
                doc.status === 'pending' ? 'bg-indigo-50 text-indigo-600' :
                    doc.status === 'expired' ? 'bg-red-50 text-red-600' :
                        'bg-slate-50 text-slate-400'}`}>
                <FileText className="w-7 h-7" />
            </div>
            <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-4">
                    <p className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{doc.name}</p>
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] font-mono">{doc.code}</span>
                </div>
                <div className="flex items-center gap-8">
                    <p className={`text-[10px] font-black uppercase tracking-widest leading-none ${doc.status === 'expired' ? 'text-red-500' : 'text-slate-400'}`}>
                        {doc.expiry ? `Lifecycle END: ${doc.expiry}` : 'PROTOCOL_VOID'}
                    </p>
                    <div className="flex-1 max-w-[200px] h-1.5 bg-slate-50 rounded-full overflow-hidden hidden sm:block relative">
                        <div className={`h-full rounded-full transition-all duration-1000 ${doc.status === 'verified' ? 'bg-emerald-500 w-[100%]' : doc.status === 'pending' ? 'bg-indigo-500 w-[60%]' : 'bg-red-500 w-[100%]'}`}></div>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-6">
            <div className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border ${doc.status === 'verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                doc.status === 'pending' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                    doc.status === 'expired' ? 'bg-red-50 text-red-600 border-red-100' :
                        'bg-slate-50 text-slate-400 border-slate-200'}`}>
                {doc.status}
            </div>
            <button className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-slate-900 border border-transparent hover:border-slate-100 bg-slate-50 hover:bg-white rounded-xl transition-all">
                <ExternalLink className="w-5 h-5" />
            </button>
        </div>
    </div>
);

const IDDataRow = ({ label, value, mono, bold, color }) => (
    <div className="flex justify-between items-center py-2.5 border-b border-slate-50">
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">{label}</span>
        <span className={`text-[11px] font-black uppercase tracking-tight ${mono ? 'font-mono' : ''} ${bold ? 'font-black' : ''} ${color || 'text-slate-900'}`}>{value}</span>
    </div>
);

const ActionBtn = ({ icon, label }) => (
    <button className="flex-1 py-5 border border-slate-100 bg-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-xl transition-all flex items-center justify-center gap-3 group">
        <span className="group-hover:scale-110 transition-transform">{icon}</span> {label}
    </button>
);

export default CredentialingVerifier;
