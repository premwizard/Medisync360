import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const AnalyticsChart = ({ data }) => {
    // Transform object to array format for Recharts
    // data is { consultation: 10, lab: 5, medication: 8 }
    const chartData = Object.entries(data || {}).map(([name, value]) => ({
        name: name.toUpperCase(),
        value: value
    }));

    if (chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-500 text-[10px] font-black uppercase tracking-widest italic">
                Telemetry Insufficient
            </div>
        );
    }

    const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#6366f1', '#ec4899'];

    return (
        <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" opacity={0.1} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#475569', fontSize: 9, fontWeight: 900 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#475569', fontSize: 9, fontWeight: 900 }}
                    />
                    <Tooltip
                        cursor={{ fill: '#1e293b', opacity: 0.05 }}
                        contentStyle={{
                            backgroundColor: '#0f172a',
                            border: 'none',
                            borderRadius: '12px',
                            color: '#fff',
                            fontSize: '10px',
                            fontWeight: 900,
                            padding: '12px'
                        }}
                        itemStyle={{ color: '#3b82f6' }}
                    />
                    <Bar
                        dataKey="value"
                        radius={[8, 8, 0, 0]}
                        barSize={32}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AnalyticsChart;
