import React from 'react';
import { Activity, Globe, Send, ShieldCheck, Download, AlertCircle, Search, Network, Wifi, Server, ChevronRight, FileText, Share2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'MON', transactions: 400 },
    { name: 'TUE', transactions: 300 },
    { name: 'WED', transactions: 550 },
    { name: 'THU', transactions: 450 },
    { name: 'FRI', transactions: 700 },
    { name: 'SAT', transactions: 200 },
    { name: 'SUN', transactions: 150 },
];

const HIEDashboard = () => {
    return (
        <div className="flex flex-col gap-8 animate-fade">
            {/* Network Health Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HIEMetric label="Exchange Volume" value="2,543" trend="+12.5%" unit="TXN" icon={<Activity className="w-5 h-5" />} color="indigo" />
                <HIEMetric label="Protocol Integrity" value="99.8%" trend="Optimal" unit="SLA" icon={<ShieldCheck className="w-5 h-5" />} color="emerald" />
                <HIEMetric label="Data Throughput" value="45.2" trend="+4GB" unit="GB" icon={<Server className="w-5 h-5" />} color="amber" />
                <HIEMetric label="Partner Nodes" value="14" trend="Active" unit="NET" icon={<Globe className="w-5 h-5" />} color="blue" />
            </div>

            {/* Tactical Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Traffic Intelligence */}
                <div className="lg:col-span-2 card p-8 border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Exchange Telemetry</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Real-time HIE Throughput</p>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg uppercase tracking-widest">
                            <Wifi className="w-3 h-3 animate-pulse" /> Live Interface
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorHIE" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900, letterSpacing: '0.1em' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                    itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                                />
                                <Area type="monotone" dataKey="transactions" stroke="#0f172a" fillOpacity={1} fill="url(#colorHIE)" strokeWidth={4} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Network Lattice Viz */}
                <div className="card p-8 border-slate-100 shadow-sm flex flex-col group overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Partner Grid</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Lattice Topology</p>
                        </div>
                        <Network className="w-5 h-5 text-indigo-400 opacity-20 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1 bg-slate-900 rounded-[2.5rem] relative overflow-hidden flex items-center justify-center border border-slate-800 shadow-2xl">
                        {/* Network Simulation */}
                        <div className="relative w-full h-full">
                            <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-indigo-600 rounded-2xl rotate-45 transform -translate-x-1/2 -translate-y-1/2 z-10 border-2 border-white/20 shadow-[0_0_30px_rgba(99,102,241,0.5)]"></div>

                            {/* Animated Nodes */}
                            <Node x="20%" y="20%" color="emerald" pulse />
                            <Node x="80%" y="30%" color="indigo" pulse />
                            <Node x="30%" y="75%" color="amber" />
                            <Node x="75%" y="80%" color="blue" pulse />

                            {/* Connection Lattice */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="50%" y1="50%" x2="30%" y2="75%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="50%" y1="50%" x2="75%" y2="80%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                            </svg>
                        </div>
                        <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                            <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">Primary Gateway</p>
                            <p className="text-[11px] font-black text-white uppercase italic tracking-tight">MAYO_CLINIC_INTELLIGENCE</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transaction Log Architecture */}
            <div className="card p-0 overflow-hidden shadow-sm border-slate-100">
                <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50/50">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                            <FileText className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Transaction Protocol</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Historical Exchange Logs</p>
                        </div>
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input className="w-full pl-12 pr-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-tight focus:ring-2 focus:ring-indigo-500/10 outline-none transition-all" placeholder="Search Trace Logs..." />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/30">
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Logic Trace ID</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Network Partner</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Type</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">SLA Status</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Temporal Node</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tactical</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-slate-50 group transition-colors">
                                    <td className="p-6 font-mono text-[11px] font-black text-slate-500">TXN_8842_0{i}</td>
                                    <td className="p-6">
                                        <p className="text-[11px] font-black text-slate-900 uppercase italic">Cleveland_Clinic_Internal</p>
                                    </td>
                                    <td className="p-6">
                                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest">ADT^A0{i}</span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Committed</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">0{i}m Active</td>
                                    <td className="p-6">
                                        <button className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:border-slate-200 transition-all text-slate-400 hover:text-indigo-600">
                                            <Share2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const HIEMetric = ({ label, value, trend, unit, icon, color }) => {
    const colorClasses = {
        indigo: "bg-indigo-600 shadow-indigo-100 text-indigo-600",
        emerald: "bg-emerald-600 shadow-emerald-100 text-emerald-600",
        amber: "bg-amber-600 shadow-amber-100 text-amber-600",
        blue: "bg-blue-600 shadow-blue-100 text-blue-600"
    };
    return (
        <div className="card p-8 border-slate-100 shadow-sm relative overflow-hidden group hover:-translate-y-1 transition-all">
            <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl text-white shadow-xl transition-transform group-hover:scale-110 ${colorClasses[color].split(' ')[0]} ${colorClasses[color].split(' ')[1]}`}>
                    {icon}
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-slate-50 border border-slate-100 ${colorClasses[color].split(' ')[2]}`}>
                    {trend}
                </div>
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{value}</h3>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{unit}</span>
                </div>
            </div>
        </div>
    );
};

const Node = ({ x, y, color, pulse = false }) => {
    const colors = {
        emerald: "bg-emerald-500",
        indigo: "bg-indigo-500",
        amber: "bg-amber-500",
        blue: "bg-blue-500"
    };
    return (
        <div
            className={`absolute w-3 h-3 rounded-full border-2 border-white/50 shadow-lg ${colors[color]} ${pulse ? 'animate-pulse' : ''}`}
            style={{ top: y, left: x }}
        ></div>
    );
};

export default HIEDashboard;
