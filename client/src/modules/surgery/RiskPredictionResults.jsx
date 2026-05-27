import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { AlertTriangle, Activity, CheckCircle, TrendingDown, Clock, AlertOctagon, Sparkles, ShieldCheck, HeartPulse, ArrowRight } from 'lucide-react';

const RiskPredictionResults = ({ data }) => {
    // Mock Data if none provided
    const riskScore = data?.riskScore || 58;
    const complications = data?.complications || [
        { name: 'Bleeding Protocol', prob: 12.3, timeline: '0-24 HRS', prevention: 'Optimize coags sequence' },
        { name: 'Pathogen Incident', prob: 8.7, timeline: '3-7 DAYS', prevention: 'Sustained antibiotics' },
        { name: 'Respiratory Failure', prob: 6.2, timeline: '1-5 DAYS', prevention: 'Spirometry matrix' },
    ];

    const getRiskStyles = (score) => {
        if (score > 85) return { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', label: 'Critical' };
        if (score > 60) return { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', label: 'High' };
        if (score > 30) return { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', label: 'Elevated' };
        return { color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100', label: 'Nominal' };
    };

    const styles = getRiskStyles(riskScore);
    const chartData = [
        { name: 'Biological Age', value: 15 },
        { name: 'Diabetes Node', value: 12 },
        { name: 'BMI Variance', value: 7 },
        { name: 'COPD Matrix', value: 6 }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade">
            {/* Left Column: Core Risk Intelligence */}
            <div className="lg:col-span-1 space-y-8">
                <div className="card p-8 border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600 opacity-10 group-hover:opacity-100 transition-opacity"></div>

                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter leading-none">Risk Intelligence</h3>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Aggregate Synthesis</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center py-10 relative">
                        <div className="relative">
                            <svg className="w-48 h-48 transform -rotate-90">
                                <circle cx="96" cy="96" r="80" stroke="#f8fafc" strokeWidth="16" fill="none" />
                                <circle
                                    cx="96" cy="96" r="80"
                                    stroke="currentColor"
                                    strokeWidth="16"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray={502.6}
                                    strokeDashoffset={502.6 - (502.6 * riskScore) / 100}
                                    className={`${styles.color} transition-all duration-1000 ease-out`}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className={`text-6xl font-black italic tracking-tighter leading-none ${styles.color}`}>{riskScore}</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">SLA Index</span>
                            </div>
                        </div>
                        <div className={`mt-8 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${styles.bg} ${styles.color} border ${styles.border}`}>
                            <div className={`w-2 h-2 rounded-full bg-current animate-pulse`}></div>
                            {styles.label} Risk Vector
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 mt-10">
                        <ResultMetric label="30-Day Criticality" value="2.14%" trend="±0.5%" />
                        <ResultMetric label="ICU Escalation" value="34.8%" trend="Nominal" />
                        <ResultMetric label="Clinical Stay Log" value="5.2 Days" trend="Projected" />
                    </div>
                </div>

                {/* Optimization Strategy */}
                <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <TrendingDown className="w-24 h-24 text-blue-900" />
                    </div>
                    <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> Strategic Optimization
                    </h4>
                    <div className="space-y-4 relative z-10">
                        <StrategyItem
                            label="HGB Correction"
                            body="Hgb 9.2 identified. Consider iron protocol. Target > 10.0 g/dL."
                            status="Pending"
                        />
                        <StrategyItem
                            label="Pulmonary Buffer"
                            body="Smoking cessation sequence active (>4wks). Risk reduced 22%."
                            status="Active"
                        />
                    </div>
                    <button className="w-full mt-6 py-4 bg-white/50 hover:bg-white text-[9px] font-black text-blue-600 uppercase tracking-widest rounded-xl transition-all border border-blue-100 shadow-sm">
                        Execute Mitigation Sequence
                    </button>
                </div>
            </div>

            {/* Right Column: Detailed Telemetry & Factor Matrix */}
            <div className="lg:col-span-2 flex flex-col gap-8">
                {/* Complications Matrix */}
                <div className="card p-0 overflow-hidden shadow-sm border-slate-100 flex-1">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-200">
                                <AlertOctagon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Complication Matrix</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Procedural Forecast</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[9px] font-black text-slate-400 uppercase tracking-widest">Live Sync</div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/30">
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Clinical Event</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Inference Prob.</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Temporal Window</th>
                                    <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Prevention Logic</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {complications.map((c, i) => (
                                    <tr key={i} className="hover:bg-slate-50 group transition-colors">
                                        <td className="p-6">
                                            <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight italic flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${c.prob > 10 ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                                                {c.name}
                                            </p>
                                        </td>
                                        <td className="p-6 text-center">
                                            <div className="inline-flex flex-col items-center gap-1">
                                                <span className={`text-[11px] font-black ${c.prob > 10 ? 'text-red-600' : 'text-slate-900'}`}>{c.prob}%</span>
                                                <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className={`h-full ${c.prob > 10 ? 'bg-red-600' : 'bg-blue-600'}`} style={{ width: `${c.prob}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                <Clock className="w-3.5 h-3.5" /> {c.timeline}
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight italic">"{c.prevention}"</p>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Contribution Analytics */}
                <div className="card p-8 border-slate-100 shadow-sm h-72 relative">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Factor Contribution</h3>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Impact Analysis</p>
                        </div>
                        <ShieldCheck className="w-5 h-5 text-blue-600 opacity-20" />
                    </div>
                    <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={chartData} margin={{ left: -10, right: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8', letterSpacing: '0.1em' }} axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                                <Bar dataKey="value" fill="#0f172a" radius={[0, 8, 8, 0]} barSize={16}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#2563eb'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const ResultMetric = ({ label, value, trend }) => (
    <div className="flex justify-between items-center p-4 bg-slate-50 border border-slate-100 rounded-2xl group hover:bg-white hover:border-slate-200 transition-all">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
        <div className="text-right">
            <p className="text-sm font-black text-slate-900 uppercase italic tracking-tighter leading-none">{value}</p>
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-tight mt-1 opacity-60">{trend}</p>
        </div>
    </div>
);

const StrategyItem = ({ label, body, status }) => (
    <div className="p-4 bg-white/60 border border-white/40 rounded-2xl group hover:shadow-lg transition-all">
        <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-black text-blue-900 uppercase tracking-tight">{label}</p>
            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${status === 'Active' ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700'}`}>{status}</span>
        </div>
        <p className="text-[9px] font-bold text-blue-800/60 uppercase tracking-tight leading-relaxed">{body}</p>
    </div>
);

export default RiskPredictionResults;
