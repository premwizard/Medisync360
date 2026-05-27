import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell } from 'recharts';
import { Trophy, TrendingUp, AlertCircle, Users, CheckCircle, Activity, Sparkles, Filter, Download, ChevronRight } from 'lucide-react';

const SurgicalAnalytics = () => {
    const volumeData = [
        { month: 'JAN', volume: 45, complications: 2 },
        { month: 'FEB', volume: 52, complications: 1 },
        { month: 'MAR', volume: 48, complications: 3 },
        { month: 'APR', volume: 61, complications: 2 },
        { month: 'MAY', volume: 55, complications: 1 },
        { month: 'JUN', volume: 67, complications: 2 },
    ];

    const benchmarkData = [
        { name: 'READMISSION', hospital: 8.3, national: 9.5 },
        { name: 'MORTALITY', hospital: 1.1, national: 1.4 },
        { name: 'DVT/PE INDEX', hospital: 0.5, national: 0.8 },
    ];

    return (
        <div className="flex flex-col gap-8 animate-fade">
            {/* Analytics Header Logic */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 pb-8 px-1">
                <div>
                    <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5" /> Performance Telemetry
                    </h2>
                    <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">Surgical Unit Analytics</h1>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Global Benchmarking: Q1-Q2 Analysis Node</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-3 bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2">
                        <Filter className="w-3.5 h-3.5" /> Filter Matrix
                    </button>
                    <button className="px-6 py-3 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2">
                        <Download className="w-3.5 h-3.5" /> Export Data <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Premium Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    label="Safety Score Index"
                    value="98.2"
                    trend="+1.4%"
                    icon={<CheckCircle className="w-5 h-5" />}
                    color="teal"
                    sub="Top 5% Regionally"
                />
                <MetricCard
                    label="Avg Turnover Logic"
                    value="28m"
                    trend="-12%"
                    icon={<Activity className="w-5 h-5" />}
                    color="blue"
                    sub="-4m vs Benchmark"
                />
                <MetricCard
                    label="Active SSI Rate"
                    value="0.8%"
                    trend="-0.2%"
                    icon={<AlertCircle className="w-5 h-5" />}
                    color="red"
                    sub="Below Nat'l Avg (1.2%)"
                />
                <MetricCard
                    label="Block Utilization"
                    value="82%"
                    trend="Optimal"
                    icon={<Trophy className="w-5 h-5" />}
                    color="blue"
                    sub="Target: 80-85%"
                />
            </div>

            {/* Advanced Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Area Chart: Volume Telemetry */}
                <div className="card p-8 border-slate-100 shadow-sm group">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Volume & Complications</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Temporal Deviation Graph</p>
                        </div>
                        <Sparkles className="w-5 h-5 text-blue-400 opacity-20 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={volumeData}>
                                <defs>
                                    <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900, letterSpacing: '0.1em' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                                />
                                <Tooltip
                                    cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                    itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                                />
                                <Area type="monotone" dataKey="volume" stroke="#2563eb" fillOpacity={1} fill="url(#colorVol)" strokeWidth={4} />
                                <Area type="monotone" dataKey="complications" stroke="#dc2626" fill="none" strokeWidth={3} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Bar Chart: Benchmarking Analysis */}
                <div className="card p-8 border-slate-100 shadow-sm group">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Quality Benchmarking</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Institutional vs National SLA</p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-teal-400 opacity-20 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={benchmarkData} layout="vertical" barSize={12} margin={{ left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    width={100}
                                    tick={{ fill: '#475569', fontWeight: 900, fontSize: 9, letterSpacing: '0.05em' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend
                                    verticalAlign="top"
                                    align="right"
                                    iconType="circle"
                                    wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingTop: '0', paddingBottom: '30px' }}
                                />
                                <Bar dataKey="hospital" name="Institutional Node" fill="#2563eb" radius={[0, 10, 10, 0]} />
                                <Bar dataKey="national" name="National Avg" fill="#cbd5e1" radius={[0, 10, 10, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const MetricCard = ({ label, value, trend, icon, color, sub }) => {
    const colorClasses = {
        teal: "bg-teal-600 shadow-teal-100",
        blue: "bg-blue-600 shadow-blue-100",
        red: "bg-red-600 shadow-red-100",
        amber: "bg-amber-600 shadow-amber-100"
    };
    const textClasses = {
        teal: "text-teal-600",
        blue: "text-blue-600",
        red: "text-red-600",
        amber: "text-amber-600"
    };
    return (
        <div className="card p-8 border-slate-100 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
            <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl text-white shadow-xl transition-transform group-hover:scale-110 ${colorClasses[color]}`}>
                    {icon}
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-50 border border-slate-100 ${textClasses[color]}`}>
                    {trend}
                </div>
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                <h3 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-3">{value}</h3>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 opacity-30" /> {sub}
                </p>
            </div>
        </div>
    );
};

export default SurgicalAnalytics;
