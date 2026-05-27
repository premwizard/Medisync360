import React from 'react';
import { Building, Users, FileText, PieChart, Sparkles, ChevronRight, Download, Filter, Search } from 'lucide-react';

const HoloCareAdmin = () => {
    return (
        <div className="flex flex-col gap-8 animate-fade">
            {/* Admin Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 pb-8 px-1">
                <div>
                    <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-2">Director Command</h2>
                    <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">Institutional Dashboard</h1>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Faculty Management: Global Surgery Residency Program</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-3 bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2">
                        <Download className="w-3.5 h-3.5" /> Export Synthesis
                    </button>
                    <button className="px-6 py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-black transition-all shadow-xl shadow-slate-200">
                        Generate Quarterly Audit
                    </button>
                </div>
            </div>

            {/* High-Impact Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard icon={<Users className="w-5 h-5" />} label="Active Residents" value="42" badge="98% UTIL" color="indigo" />
                <MetricCard icon={<FileText className="w-5 h-5" />} label="Protocols Executed" value="856" badge="YTD" color="emerald" />
                <MetricCard icon={<PieChart className="w-5 h-5" />} label="Curriculum SLA" value="92%" badge="COMPLIANT" color="amber" />
            </div>

            {/* Resident Matrix */}
            <div className="card p-0 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/30">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 uppercase italic tracking-tighter">Practitioner Matrix</h3>
                    </div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                            <input placeholder="Search Node ID..." className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none focus:border-indigo-600 transition-all" />
                        </div>
                        <button className="p-2.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Practitioner Node</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Seniority</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Synthesis Progress</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">Last Telemetry</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">System Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 font-medium">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center font-black text-[10px]">
                                                DR0{i}
                                            </div>
                                            <div>
                                                <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">Dr. Resident Node-0{i}</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Global PGY-{Math.ceil(i / 2)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">PGY-Level {Math.ceil(i / 2)}</span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 max-w-[120px] bg-slate-200/50 rounded-full h-1 overflow-hidden">
                                                <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: `${60 + i * 5}%` }}></div>
                                            </div>
                                            <span className="text-[10px] font-black text-slate-900">{60 + i * 5}%</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active {i * 12}m ago</span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg w-max text-[9px] font-black uppercase tracking-widest">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                            Nominal Track
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Showing 42 institutional practitioners</p>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase hover:bg-slate-50">Prev</button>
                        <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase hover:bg-slate-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ icon, label, value, badge, color }) => {
    const colors = {
        indigo: "bg-indigo-600 text-white shadow-indigo-100",
        emerald: "bg-emerald-600 text-white shadow-emerald-100",
        amber: "bg-amber-600 text-white shadow-amber-100"
    };
    const accentColors = {
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
        emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
        amber: "bg-amber-50 text-amber-600 border-amber-100"
    };
    return (
        <div className="card p-8 group hover:border-indigo-100 transition-all overflow-hidden relative">
            <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl shadow-xl transition-transform group-hover:scale-110 ${colors[color]}`}>
                    {icon}
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${accentColors[color]}`}>
                    {badge}
                </span>
            </div>
            <div>
                <h3 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-1">{value}</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
            </div>
            <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                {icon}
            </div>
        </div>
    );
};

export default HoloCareAdmin;
