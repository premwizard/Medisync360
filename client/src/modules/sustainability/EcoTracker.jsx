import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import { Leaf, Droplet, Zap, ShoppingCart, TrendingDown, ArrowUpRight, ArrowDownRight, Target, Brain, Shield, Info, Activity } from 'lucide-react';

const EcoTracker = () => {
    const dataCarbon = [
        { name: 'Energy', value: 60, color: '#f59e0b' },
        { name: 'Waste', value: 25, color: '#ef4444' },
        { name: 'Supply Chain', value: 10, color: '#3b82f6' },
        { name: 'Commute', value: 5, color: '#10b981' },
    ];

    const dataTrend = [
        { month: 'Jan', waste: 4000, recycling: 2400 },
        { month: 'Feb', waste: 3500, recycling: 2200 },
        { month: 'Mar', waste: 3800, recycling: 2800 },
        { month: 'Apr', waste: 3200, recycling: 3000 },
        { month: 'May', waste: 3000, recycling: 3200 },
        { month: 'Jun', waste: 2800, recycling: 3500 },
    ];

    const goals = [
        { title: "Zero Waste to Landfill", target: 80, current: 58, deadline: "2026", color: "#10b981" },
        { title: "Carbon Neutrality", target: 100, current: 35, deadline: "2030", color: "#3b82f6" },
        { title: "Reduce Water Usage", target: 20, current: 12, deadline: "2025", color: "#06b6d4" },
    ];

    return (
        <div className="space-y-8 animate-fade">
            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Leaf} label="Carbon Footprint" value="245" unit="Tons" trend="-12%" trendDown={true} progress={65} color="#10b981" />
                <StatCard icon={Droplet} label="Water Usage" value="500k" unit="Gal" trend="+2%" trendDown={false} progress={45} color="#3b82f6" />
                <StatCard icon={Zap} label="Energy Costs" value="₹6.3k" unit="INR/mo" trend="-8%" trendDown={true} progress={75} color="#f59e0b" />
                <StatCard icon={ShoppingCart} label="Green Sourcing" value="42%" unit="YTD" trend="Stable" trendDown={false} progress={42} color="#8b5cf6" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Charts */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="card">
                        <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                            <h3 className="section-title mb-0 flex items-center gap-2">
                                <TrendingDown className="w-5 h-5 text-emerald-600" /> Waste-to-Recycle Matrix
                            </h3>
                            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg">
                                <button className="px-3 py-1 bg-white text-[10px] font-black uppercase rounded shadow-sm">6 Months</button>
                                <button className="px-3 py-1 text-[10px] font-black uppercase text-slate-400">1 Year</button>
                            </div>
                        </div>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={dataTrend}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                                        itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                                    />
                                    <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 'bold' }} />
                                    <Line type="monotone" dataKey="waste" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444' }} activeDot={{ r: 6 }} name="Landfill Waste" />
                                    <Line type="monotone" dataKey="recycling" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} name="Recycling Flow" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="card">
                            <h3 className="section-title mb-8 border-b border-slate-100 pb-4">Emission Vectors</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={dataCarbon} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value" stroke="none">
                                            {dataCarbon.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                        <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="card">
                            <h3 className="section-title mb-6 border-b border-slate-100 pb-4">Sector Efficiency</h3>
                            <div className="space-y-3">
                                {[
                                    { dept: "Med/Surg Unit", score: "A-", saved: "12%", color: "#10b981" },
                                    { dept: "ICU Complex", score: "B+", saved: "8%", color: "#3b82f6" },
                                    { dept: "Surgical Center", score: "B", saved: "5%", color: "#3b82f6" },
                                    { dept: "Emergency Dept", score: "C+", saved: "2%", color: "#f59e0b" },
                                ].map((d, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-emerald-200 transition-all">
                                        <div>
                                            <p className="text-xs font-bold text-slate-900">{d.dept}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{d.saved} efficiency gain</p>
                                        </div>
                                        <div style={{ backgroundColor: `${d.color}10`, color: d.color }} className="w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm border border-slate-100">
                                            {d.score}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-8">
                    <div className="card bg-emerald-600 border-none shadow-xl shadow-emerald-100">
                        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                            <h3 className="section-title mb-0 text-white flex items-center gap-2">
                                <Target className="w-5 h-5" /> 2025 Node
                            </h3>
                            <span className="text-[10px] font-black text-emerald-200 uppercase tracking-widest">Global Targets</span>
                        </div>
                        <div className="space-y-8">
                            {goals.map((g, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-emerald-100 mb-2">
                                        <span>{g.title}</span>
                                        <span>{g.current}% / {g.target}%</span>
                                    </div>
                                    <div className="w-full bg-black/10 rounded-full h-1.5 overflow-hidden">
                                        <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${(g.current / g.target) * 100}%` }}></div>
                                    </div>
                                    <p className="text-[9px] font-bold text-emerald-200/60 mt-2 text-right uppercase">Deadline: {g.deadline}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card border-emerald-100">
                        <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
                            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
                                <Brain className="w-5 h-5" />
                            </div>
                            <h3 className="section-title mb-0">AI Benchmarks</h3>
                        </div>
                        <div className="space-y-4">
                            <InsightCard
                                title="Protocol Alert"
                                description="Plastic waste increased 22% in the last 48 hours. Recommend reusable tray audit."
                            />
                            <InsightCard
                                title="HVAC Logic"
                                description="Thermal load optimization identified 4% energy waste in wing B. Deploying script."
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, unit, trend, trendDown, progress, color }) => (
    <div className="card group hover:border-emerald-200 transition-all cursor-default">
        <div className="flex justify-between items-start mb-6">
            <div style={{ backgroundColor: `${color}10`, color }} className="p-3 rounded-xl border border-slate-100 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
            </div>
            <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-md border ${trendDown ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-red-500 bg-red-50 border-red-100'}`}>
                {trendDown ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />} {trend}
            </div>
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-slate-900 tracking-tight">{value}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase">{unit}</span>
        </div>
        <div className="mt-6 w-full bg-slate-100 rounded-full h-1 overflow-hidden">
            <div style={{ width: `${progress}%`, backgroundColor: color }} className="h-full rounded-full transition-all duration-1000"></div>
        </div>
    </div>
);

const InsightCard = ({ title, description }) => (
    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-emerald-200 transition-all group">
        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">{title}</p>
        <p className="text-xs text-slate-600 font-medium leading-relaxed">{description}</p>
    </div>
);

export default EcoTracker;
