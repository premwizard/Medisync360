import React from 'react';
import { Trophy, Flame, Clock, Target, Calendar, Award, TrendingUp, Sparkles, ChevronRight, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const LearningDashboard = () => {
    const activityData = [
        { day: 'MON', hours: 2.5 },
        { day: 'TUE', hours: 1.0 },
        { day: 'WED', hours: 3.5 },
        { day: 'THU', hours: 0.5 },
        { day: 'FRI', hours: 4.0 },
        { day: 'SAT', hours: 1.5 },
        { day: 'SUN', hours: 0 },
    ];

    return (
        <div className="flex flex-col gap-8 animate-fade pb-12">
            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard icon={<Flame className="w-5 h-5" />} label="Learning Streak" value="05 Days" color="orange" />
                <MetricCard icon={<Clock className="w-5 h-5" />} label="Synthesis Time" value="23.5 Hours" color="blue" />
                <MetricCard icon={<Target className="w-5 h-5" />} label="Procedures" value="12 Mastered" color="purple" />
                <MetricCard icon={<Award className="w-5 h-5" />} label="CME Credits" value="15.5 Earned" color="emerald" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Progress Section */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Activity Chart Card */}
                    <div className="card shadow-sm border-slate-100 p-8">
                        <div className="flex justify-between items-center mb-10 border-b border-slate-50 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Weekly Telemetry</h3>
                                    <p className="text-lg font-black text-slate-900 uppercase italic tracking-tighter">Activity Synthesis</p>
                                </div>
                            </div>
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Protocol V4.2</span>
                        </div>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={activityData}>
                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                                        dy={10}
                                    />
                                    <Tooltip
                                        cursor={{ fill: '#f8fafc', radius: 8 }}
                                        contentStyle={{
                                            borderRadius: '16px',
                                            border: 'none',
                                            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                                            padding: '12px 16px',
                                            backgroundColor: '#1e293b',
                                            color: '#fff'
                                        }}
                                        itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                                    />
                                    <Bar dataKey="hours" radius={[6, 6, 6, 6]} barSize={32}>
                                        {activityData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.hours > 3 ? '#ef4444' : '#6366f1'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Badge Architecture */}
                    <div className="card shadow-sm border-slate-100 p-8">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                                <Trophy className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Achievement System</h3>
                                <p className="text-lg font-black text-slate-900 uppercase italic tracking-tighter">Certified Proficiency Badges</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <BadgeItem icon="🏆" label="Initiator" desc="First Step" color="amber" />
                            <BadgeItem icon="🧠" label="NeuroWiz" desc="Perfect Score" color="purple" />
                            <BadgeItem icon="⚡" label="Velocity" desc="Speed Run" color="red" />
                            <BadgeItem icon="🦉" label="Nocturnal" desc="Late Study" color="indigo" />
                        </div>
                    </div>
                </div>

                {/* Sidebar Protocol */}
                <div className="space-y-6">
                    {/* Goals Card */}
                    <div className="card shadow-sm border-indigo-100 bg-indigo-50/20 p-8">
                        <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Target className="w-4 h-4" /> Strategic Objectives
                        </h4>
                        <div className="space-y-6">
                            <GoalProgress label="Weekly Surgery Goal" progress={85} value="4.2/5h" color="indigo" />
                            <GoalProgress label="Diagnostic Quizzes" progress={100} value="3/3" color="emerald" />
                            <GoalProgress label="Spatial Engagement" progress={45} value="0.9/2h" color="amber" />
                        </div>
                        <button className="w-full mt-10 py-4 bg-white border border-indigo-100 text-[10px] font-black uppercase tracking-widest text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                            Configure Objectives
                        </button>
                    </div>

                    {/* Leaderboard Card */}
                    <div className="card bg-slate-900 text-white p-8 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Trophy className="w-24 h-24" />
                        </div>
                        <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-8 flex items-center gap-2 relative z-10">
                            Institutional Ranking
                        </h4>
                        <div className="space-y-4 relative z-10">
                            {[
                                { rank: 1, name: "Dr. Sarah Chen", xp: "12,450", avatar: "SC", color: "from-amber-400 to-red-500" },
                                { rank: 2, name: "Mike Ross", xp: "11,200", avatar: "MR", color: "from-indigo-400 to-purple-500" },
                                { rank: 3, name: "Dr. Wright (You)", xp: "10,890", avatar: "AW", active: true, color: "from-emerald-400 to-indigo-600" },
                            ].map((user, i) => (
                                <div key={i} className={`flex items-center gap-4 p-3 rounded-2xl transition-all ${user.active ? 'bg-white/10 border border-white/20 scale-105 shadow-xl' : 'opacity-80'}`}>
                                    <div className={`font-black w-6 text-center text-xs italic ${i === 0 ? 'text-amber-400' : 'text-slate-500'}`}>0{user.rank}</div>
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.color} flex items-center justify-center text-[10px] font-black shadow-lg`}>
                                        {user.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[11px] font-black uppercase tracking-tight">{user.name}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{user.xp} XP Synthesized</p>
                                    </div>
                                    {user.active && <Sparkles className="w-4 h-4 text-emerald-400" />}
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-3 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-400 transition-colors">View Global Matrix</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ icon, label, value, color }) => {
    const colorMap = {
        orange: "bg-orange-50 text-orange-600",
        blue: "bg-blue-50 text-blue-600",
        purple: "bg-purple-50 text-purple-600",
        emerald: "bg-emerald-50 text-emerald-600"
    };
    return (
        <div className="card p-6 flex flex-col items-center justify-center text-center hover:border-indigo-100 transition-all group">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-sm ${colorMap[color]}`}>
                {icon}
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{label}</p>
            <p className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">{value}</p>
        </div>
    );
};

const BadgeItem = ({ icon, label, desc, color }) => {
    const colorMap = {
        amber: "bg-amber-50 text-amber-600 border-amber-100",
        purple: "bg-purple-50 text-purple-600 border-purple-100",
        red: "bg-red-50 text-red-600 border-red-100",
        indigo: "bg-indigo-50 text-indigo-600 border-indigo-100"
    };
    return (
        <div className={`p-4 rounded-2xl border ${colorMap[color]} flex flex-col items-center text-center group hover:bg-white hover:shadow-lg transition-all`}>
            <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-500">{icon}</div>
            <p className="text-[11px] font-black uppercase tracking-tighter text-slate-900 leading-none mb-1">{label}</p>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{desc}</p>
        </div>
    );
};

const GoalProgress = ({ label, progress, value, color }) => {
    const colors = {
        indigo: "bg-indigo-600",
        emerald: "bg-emerald-600",
        amber: "bg-amber-600"
    };
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-end">
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{label}</span>
                <span className={`text-[10px] font-black uppercase ${progress === 100 ? 'text-emerald-600' : 'text-slate-400'}`}>{value}</span>
            </div>
            <div className="w-full bg-slate-200/50 rounded-full h-1.5 overflow-hidden">
                <div className={`${colors[color]} h-full rounded-full transition-all duration-1000`} style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
};

export default LearningDashboard;
