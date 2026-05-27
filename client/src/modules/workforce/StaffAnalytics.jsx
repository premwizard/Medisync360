import React, { useState, useMemo } from 'react';
import {
    Activity, Users, DollarSign,
    ArrowUpRight, ArrowDownRight,
    Trophy, TrendingUp, Sparkles, Filter, Download, ChevronRight, PieChart, Calendar, Globe
} from 'lucide-react';

const StarIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        {...props}
    >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

const StaffAnalytics = () => {
    const [timeRange, setTimeRange] = useState('Month');

    // Mock Data
    const stats = [
        { label: "Institutional Spend", value: "₹45.2L", trend: "+12.5%", up: true, icon: DollarSign, color: "emerald", sub: "Global Fiscal Node" },
        { label: "Fill Rate Index", value: "94.8%", trend: "+2.4%", up: true, icon: Activity, color: "indigo", sub: "Target Met: 95.0%" },
        { label: "Turnover Logic", value: "3.22%", trend: "-0.5%", up: false, icon: Users, color: "red", sub: "Below Nat'l Level" },
        { label: "Clinical Rating", value: "4.8/5", trend: "Stable", up: true, icon: StarIcon, color: "amber", sub: "High-Fidelity Care" },
    ];

    const heatmapData = useMemo(() => {
        return Array.from({ length: 35 }).map(() => Math.random());
    }, []);

    return (
        <div className="flex flex-col gap-8 animate-fade">
            {/* Analytics Header Protocol */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 pb-8 px-1">
                <div>
                    <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5" /> Human Capital Intelligence
                    </h2>
                    <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">Staffing Analytics Hub</h1>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Institutional Resource Utilization Matrix</p>
                </div>
                <div className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-2xl border border-slate-100">
                    {['Week', 'Month', 'Year'].map(t => (
                        <button
                            key={t}
                            onClick={() => setTimeRange(t)}
                            className={`px-5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${timeRange === t ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tactical Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="card p-8 border-slate-100 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl text-white shadow-xl transition-transform group-hover:scale-110 ${stat.color === 'emerald' ? 'bg-emerald-600 shadow-emerald-100' : stat.color === 'indigo' ? 'bg-indigo-600 shadow-indigo-100' : stat.color === 'red' ? 'bg-red-600 shadow-red-100' : 'bg-amber-600 shadow-amber-100'}`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${stat.up ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-3">{stat.value}</h3>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{stat.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Advanced Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Coverage Lattice Heatmap */}
                <div className="lg:col-span-2 card p-8 border-slate-100 shadow-sm flex flex-col group">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Coverage Lattice</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Shift Density & Capacity Analysis</p>
                        </div>
                        <div className="flex gap-4">
                            <LegendDot color="bg-emerald-500" label="Saturated" />
                            <LegendDot color="bg-amber-400" label="Insecure" />
                            <LegendDot color="bg-red-500" label="Critical" />
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-3">
                        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => (
                            <div key={d} className="text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] pb-4">{d}</div>
                        ))}
                        {heatmapData.map((status, i) => {
                            let color = 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100';
                            let indicator = 'bg-emerald-500';
                            if (status > 0.8) {
                                color = 'bg-red-50 border-red-100 hover:bg-red-100';
                                indicator = 'bg-red-500';
                            } else if (status > 0.6) {
                                color = 'bg-amber-50 border-amber-100 hover:bg-amber-100';
                                indicator = 'bg-amber-400';
                            }

                            return (
                                <div
                                    key={i}
                                    className={`h-16 rounded-2xl border ${color} transition-all cursor-crosshair relative group/cell hover:shadow-lg hover:-translate-y-0.5`}
                                >
                                    <span className="absolute top-2 left-3 text-[9px] font-black text-slate-400 uppercase">{i + 1}</span>
                                    {status > 0.6 && (
                                        <div className={`absolute bottom-2 right-2 w-2 h-2 rounded-full ${indicator} animate-pulse`}></div>
                                    )}
                                    {/* Tooltip Simulation */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/cell:opacity-100 transition-opacity pointer-events-none">
                                        <div className="bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded shadow-xl">
                                            CAP: {Math.round(status * 100)}%
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Resource Distribution Protocol */}
                <div className="card p-8 border-slate-100 shadow-sm flex flex-col group overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Resource Grid</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Capital Distribution Logic</p>
                        </div>
                        <PieChart className="w-5 h-5 text-indigo-400 opacity-20" />
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center relative">
                        <div className="relative w-56 h-56">
                            {/* SVG Donut Arch */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="112" cy="112" r="90" stroke="#f1f5f9" strokeWidth="20" fill="none" />
                                <circle cx="112" cy="112" r="90" stroke="#6366f1" strokeWidth="24" fill="none" strokeDasharray="565.48" strokeDashoffset="367.56" strokeLinecap="round" className="transition-all duration-1000" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">AGENCY RATIO</p>
                                <p className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">35%</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 space-y-4">
                        <DistributionRow label="Agency Staff Sequence" value="₹15.8L" color="bg-indigo-600" />
                        <DistributionRow label="Internal Faculty Log" value="₹29.4L" color="bg-slate-200" />
                    </div>

                    <button className="w-full mt-8 py-4 bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-widest rounded-2xl transition-all flex items-center justify-center gap-2">
                        Analyze Variance Logic <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const LegendDot = ({ color, label }) => (
    <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
);

const DistributionRow = ({ label, value, color }) => (
    <div className="flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-50 group hover:bg-white hover:border-slate-100 transition-all">
        <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${color}`}></div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight italic">{label}</span>
        </div>
        <span className="text-[11px] font-black text-slate-900 uppercase italic tracking-tighter">{value}</span>
    </div>
);

export default StaffAnalytics;
