import React, { useMemo, useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
    Legend,
} from 'recharts';
import {
    LayoutGrid, Activity, PieChart as PieIcon, BarChart as BarIcon,
    TrendingUp, Info
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
const SEVERITY_COLORS = {
    low: '#10b981',
    moderate: '#f59e0b',
    high: '#ef4444',
    critical: '#7f1d1d'
};

const AnalyticsDashboard = ({ events }) => {
    const [activeChart, setActiveChart] = useState("bar");

    useEffect(() => {
        console.log("Chart switched:", activeChart);
    }, [activeChart]);

    const analyticsData = useMemo(() => {
        if (!events || events.length === 0) return null;

        // Distribution by Type
        const distribution = events.reduce((acc, e) => {
            const type = (e.event_type || 'Other').toUpperCase();
            acc[type] = (acc[type] || 0) + 1;
            return acc;
        }, {});
        const barData = Object.entries(distribution).map(([name, value]) => ({ name, value }));

        // Distribution over time
        const timeObj = events.reduce((acc, e) => {
            const date = new Date(e.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            acc[date] = (acc[date] || 0) + 1;
            return acc;
        }, {});
        const timeData = Object.entries(timeObj)
            .map(([date, count]) => ({ date, count }))
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(-10);

        // Severity Distribution
        const severityObj = events.reduce((acc, e) => {
            const s = (e.severity || 'low').toLowerCase();
            acc[s] = (acc[s] || 0) + 1;
            return acc;
        }, {});
        const pieData = Object.entries(severityObj).map(([name, value]) => ({
            name: name.toUpperCase(),
            value,
            color: SEVERITY_COLORS[name] || COLORS[0]
        }));

        // Cumulative Velocity
        let cumulative = 0;
        const velocityData = timeData.map(d => {
            cumulative += d.count;
            return { ...d, total: cumulative };
        });

        return { barData, timeData, pieData, velocityData };
    }, [events]);

    if (!analyticsData) return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-20 flex flex-col items-center justify-center min-h-[450px]">
            <Info className="w-12 h-12 text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No Telemetry Available</p>
        </div>
    );

    const renderChart = () => {
        const height = 450;
        switch (activeChart) {
            case 'bar':
                return (
                    <ResponsiveContainer width="100%" height={height}>
                        <BarChart data={analyticsData.barData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                cursor={{ fill: '#f8fafc' }}
                            />
                            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 'bold' }} />
                            <Bar name="Event Frequency" dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                );
            case 'line':
                return (
                    <ResponsiveContainer width="100%" height={height}>
                        <LineChart data={analyticsData.timeData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 'bold' }} />
                            <Line name="Daily Activity" type="monotone" dataKey="count" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                );
            case 'pie':
                return (
                    <ResponsiveContainer width="100%" height={height}>
                        <PieChart>
                            <Pie
                                data={analyticsData.pieData}
                                innerRadius={80}
                                outerRadius={160}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {analyticsData.pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                            <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontWeight: 'bold' }} />
                        </PieChart>
                    </ResponsiveContainer>
                );
            case 'area':
                return (
                    <ResponsiveContainer width="100%" height={height}>
                        <AreaChart data={analyticsData.velocityData}>
                            <defs>
                                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '11px', fontWeight: 'bold' }} />
                            <Area name="Cumulative Velocity" type="monotone" dataKey="total" stroke="#f59e0b" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={4} />
                        </AreaChart>
                    </ResponsiveContainer>
                );
            default: return null;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-10 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Clinical Analytics</h3>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">High-Fidelity Telemetry</p>
                    </div>
                </div>

                {/* Chart Ticker Tabs */}
                <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-200 shadow-inner">
                    <button
                        onClick={() => setActiveChart('bar')}
                        className={`flex items-center gap-2 px-6 h-10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeChart === 'bar' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <BarIcon className="w-4 h-4" /> Bar
                    </button>
                    <button
                        onClick={() => setActiveChart('line')}
                        className={`flex items-center gap-2 px-6 h-10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeChart === 'line' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Activity className="w-4 h-4" /> Line
                    </button>
                    <button
                        onClick={() => setActiveChart('pie')}
                        className={`flex items-center gap-2 px-6 h-10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeChart === 'pie' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <PieIcon className="w-4 h-4" /> Pie
                    </button>
                    <button
                        onClick={() => setActiveChart('area')}
                        className={`flex items-center gap-2 px-6 h-10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeChart === 'area' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <TrendingUp className="w-4 h-4" /> Area
                    </button>
                </div>
            </div>

            <div className="min-h-[450px] flex items-center justify-center">
                {renderChart()}
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
