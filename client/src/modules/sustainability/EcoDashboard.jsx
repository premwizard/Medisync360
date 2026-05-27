import React, { useState, useEffect } from 'react';
import { Leaf, Zap, Droplets, Trash2, ArrowUpRight, TrendingUp, HelpCircle } from 'lucide-react';

const EcoDashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetch('/api/sustainability/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err));
    }, []);

    if (!stats) return (
        <div className="card h-full flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-emerald-600" />
                    <h2 className="section-title mb-0">Resource Monitoring</h2>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                    <TrendingUp className="w-3 h-3" /> Optimal Performance
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <EcoStat
                    label="Carbon Abated"
                    value={stats.carbon_footprint_saved}
                    icon={Leaf}
                    color="#10b981"
                    trend="+12%"
                />
                <EcoStat
                    label="Waste Diverted"
                    value={stats.waste_diverted}
                    icon={Trash2}
                    color="#f59e0b"
                    trend="+8%"
                />
                <EcoStat
                    label="Recycling Rate"
                    value={stats.recycling_rate}
                    icon={Droplets}
                    color="#3b82f6"
                    trend="+5%"
                />
                <EcoStat
                    label="Energy Score"
                    value={stats.energy_efficiency_score}
                    icon={Zap}
                    color="#6366f1"
                    trend="+15%"
                />
            </div>

            <div className="mt-auto p-5 bg-slate-50 rounded-2xl border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Leaf className="w-16 h-16 text-emerald-600" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600" /> Optimization Insight
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Transitioning operating theater luminaires to auto-dimming LED arrays could reduce baseline energy consumption by 18% in the next fiscal quarter.
                </p>
                <button className="mt-4 text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                    View full report <ArrowUpRight className="w-3 h-3" />
                </button>
            </div>
        </div>
    );
};

const EcoStat = ({ label, value, icon: Icon, color, trend }) => (
    <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 group hover:bg-white hover:shadow-sm transition-all">
        <div className="flex items-center justify-between mb-2">
            <div style={{ backgroundColor: `${color}10`, color }} className="p-2 rounded-lg">
                <Icon className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-black text-emerald-600 group-hover:translate-x-1 transition-transform">{trend}</span>
        </div>
        <p className="text-xl font-black text-slate-900 tracking-tight leading-none mb-1">{value}</p>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
    </div>
);

export default EcoDashboard;
