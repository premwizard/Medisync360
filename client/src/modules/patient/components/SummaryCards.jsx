import React, { useMemo } from 'react';
import { FileText, AlertTriangle, Activity, ShieldCheck, Zap } from 'lucide-react';

const SummaryCards = ({ events, loading }) => {
    const stats = useMemo(() => {
        if (!events || events.length === 0) return { total: 0, high: 0, moderate: 0, low: 0 };
        return events.reduce((acc, e) => {
            acc.total++;
            const s = (e.severity || 'low').toLowerCase();
            if (s === 'high' || s === 'critical') acc.high++;
            else if (s === 'moderate' || s === 'medium') acc.moderate++;
            else acc.low++;
            return acc;
        }, { total: 0, high: 0, moderate: 0, low: 0 });
    }, [events]);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-32 bg-slate-100 animate-pulse rounded-2xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard
                title="Total Records"
                value={stats.total}
                icon={<FileText className="w-5 h-5" />}
                color="blue"
                label="Lattice Nodes"
            />
            <StatCard
                title="High Severity"
                value={stats.high}
                icon={<AlertTriangle className="w-5 h-5" />}
                color="rose"
                label="Critical Risk"
            />
            <StatCard
                title="Moderate Risk"
                value={stats.moderate}
                icon={<Activity className="w-5 h-5" />}
                color="amber"
                label="Active Trends"
            />
            <StatCard
                title="Stable Baseline"
                value={stats.low}
                icon={<ShieldCheck className="w-5 h-5" />}
                color="emerald"
                label="Verified Safe"
            />
        </div>
    );
};

const StatCard = ({ title, value, icon, color, label }) => {
    const colors = {
        blue: "text-blue-600 bg-blue-50 border-blue-100",
        rose: "text-rose-600 bg-rose-50 border-rose-100",
        amber: "text-amber-600 bg-amber-50 border-amber-100",
        emerald: "text-emerald-600 bg-emerald-50 border-emerald-100"
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group group-hover:translate-y-[-2px]">
            <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl border ${colors[color]} group-hover:scale-110 transition-transform`}>
                    {icon}
                </div>
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{label}</div>
            </div>
            <div>
                <h3 className="text-3xl font-black text-slate-900 italic tracking-tighter leading-none mb-1">{value}</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
            </div>
        </div>
    );
};

export default SummaryCards;
