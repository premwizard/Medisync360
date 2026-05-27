import React, { useState, useEffect, useCallback } from 'react';
import {
    Search, Filter, MapPin, Clock, IndianRupee, Star,
    ShieldCheck, AlertTriangle, ChevronDown, Heart, ArrowRight, Zap, Target, Globe, Cpu, ChevronUp, Lock, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';

const ShiftMarketplace = () => {
    const [shifts, setShifts] = useState([
        // Mock data in case API fails or is empty for demo
        { _id: '1', hospital: 'Apollo Clinical Hub', department: 'ICU Critical Care', role: 'Staff Nurse v4', location: 'Mumbai Sector 7', duration: 12, rating: 4.8, rate: '4,500', total_pay: '54,000', urgent: true, verified_hospital: true },
        { _id: '2', hospital: 'Fortis Neuro Node', department: 'Surgical Unit 4', role: 'Neuro-Specialist', location: 'Delhi Central', duration: 8, rating: 4.9, rate: '8,200', total_pay: '65,600', urgent: false, verified_hospital: true },
        { _id: '3', hospital: 'Max Health Lattice', department: 'Emergency Medicine', role: 'Emergency Physician', location: 'Bangalore Tech City', duration: 10, rating: 4.7, rate: '6,000', total_pay: '60,000', urgent: true, verified_hospital: false }
    ]);
    const [loading, setLoading] = useState(false);
    const [filters, setFilters] = useState({
        urgent: false,
        search: '',
        location: '',
        type: 'All'
    });

    const fetchShifts = useCallback(async () => {
        try {
            setLoading(true);
            let url = '/api/workforce/shifts';
            if (filters.urgent) url += '?urgent=true';
            const response = await fetch(url);
            const data = await response.json();
            if (data && data.length > 0) setShifts(data);
        } catch (error) {
            console.error("Error loading shifts logic:", error);
        } finally {
            setLoading(false);
        }
    }, [filters.urgent]);

    useEffect(() => {
        fetchShifts();
    }, [fetchShifts]);

    const handleApply = (shiftId) => {
        alert("Application Protocol Initialized. Institutional verification sequence active.");
    };

    const filteredShifts = shifts.filter(shift => {
        const matchesSearch = shift.hospital.toLowerCase().includes(filters.search.toLowerCase()) ||
            shift.department.toLowerCase().includes(filters.search.toLowerCase());
        const matchesLocation = !filters.location || shift.location.includes(filters.location);
        return matchesSearch && matchesLocation;
    });

    return (
        <MainLayout
            title="Opportunity Intelligence"
            subtitle={`Synthesizing ${shifts.length} high-frequency clinical nodes across the institutional lattice.`}
        >
            <div className="flex flex-col xl:flex-row gap-10 animate-fade">

                {/* Tactical Filtering Architecture */}
                <div className="xl:w-96 flex-shrink-0">
                    <div className="card sticky top-24 border-none shadow-premium relative overflow-hidden bg-white">
                        {/* Decorative Background HUD */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

                        <div className="flex items-center justify-between mb-10 border-b border-slate-100 pb-6">
                            <div>
                                <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-1">Logic Filter</h3>
                                <h2 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Market Parameters</h2>
                            </div>
                            <button
                                onClick={() => setFilters({ urgent: false, search: '', location: '', type: 'All' })}
                                className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-colors bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100"
                            >
                                Reset Matrix
                            </button>
                        </div>

                        <div className="space-y-8">
                            {/* Neural Search */}
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-3">Intelligence Search</label>
                                <div className="relative group/search">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within/search:text-blue-600 transition-colors" />
                                    <input
                                        type="text"
                                        value={filters.search}
                                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                        placeholder="SEARCH NODES OR DEPTS..."
                                        className="w-full h-11 pl-12 pr-6 bg-white border border-slate-200 rounded-xl text-[11px] font-bold uppercase tracking-tight focus:border-blue-600/50 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none"
                                    />
                                </div>
                            </div>

                            {/* Urgency Protocol */}
                            <div
                                className={`p-6 rounded-[2rem] border transition-all cursor-pointer relative group ${filters.urgent ? 'bg-slate-900 border-slate-900 shadow-xl' : 'bg-slate-50 border-slate-100 hover:border-blue-100 shadow-sm'}`}
                                onClick={() => setFilters({ ...filters, urgent: !filters.urgent })}
                            >
                                <div className="flex items-center justify-between relative z-10">
                                    <div>
                                        <p className={`text-[10px] font-black uppercase tracking-widest leading-none mb-1.5 ${filters.urgent ? 'text-blue-400' : 'text-slate-400'}`}>Protocol: Urgent</p>
                                        <p className={`text-sm font-black uppercase italic tracking-tight ${filters.urgent ? 'text-white' : 'text-slate-900'}`}>Crisis Response Engine</p>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full p-1.5 transition-colors relative ${filters.urgent ? 'bg-blue-600' : 'bg-slate-200 shadow-inner'}`}>
                                        <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform duration-500 ease-out ${filters.urgent ? 'translate-x-6' : 'translate-x-0'}`} />
                                    </div>
                                </div>
                                {filters.urgent && <Zap className="absolute top-2 right-2 w-10 h-10 text-white opacity-5 rotate-12" />}
                            </div>

                            {/* Geographic Sector */}
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-3">Geographic Sector</label>
                                <div className="relative">
                                    <select
                                        value={filters.location}
                                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                                        className="w-full h-11 pl-6 pr-12 bg-white border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-widest outline-none appearance-none focus:border-blue-600/50 focus:ring-4 focus:ring-blue-600/5 transition-all"
                                    >
                                        <option value="">Global Lattice</option>
                                        <option value="Mumbai">Mumbai Hub</option>
                                        <option value="Delhi">Delhi Central</option>
                                        <option value="Bangalore">Bangalore Tech Node</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Fiscal Range */}
                            <div className="pt-4 border-t border-slate-100">
                                <div className="flex justify-between items-center mb-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Min. Fiscal Rate</label>
                                    <span className="text-[11px] font-black text-slate-900 italic tracking-tight">₹4,500<span className="text-[8px] opacity-30 not-italic ml-1">/HR</span></span>
                                </div>
                                <input type="range" min="1000" max="10000" className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-crosshair accent-blue-600" />
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                            <div className="flex items-center gap-3 mb-3">
                                <Lock className="w-3.5 h-3.5 text-blue-600" />
                                <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Security Protocol</span>
                            </div>
                            <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase tracking-tight italic">
                                "All market applications are encrypted and subject to multi-node verification."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Shift Grid Implementation */}
                <div className="flex-1 space-y-6">
                    {loading ? (
                        <div className="card flex flex-col items-center justify-center py-40 gap-4">
                            <Cpu className="w-12 h-12 text-slate-100 animate-spin" />
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Calibrating Market Feed...</p>
                        </div>
                    ) : filteredShifts.length === 0 ? (
                        <div className="card text-center py-40 border-dashed border-slate-200 border-2">
                            <Globe className="w-16 h-16 text-slate-100 mx-auto mb-6 opacity-20" />
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">No Clinical Nodes Detected</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Try recalibrating your logic filters or sector parameters.</p>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {filteredShifts.map((shift, idx) => (
                                <div key={shift._id} className="card p-0 group overflow-hidden relative border-none shadow-premium hover:translate-y-[-4px] transition-all bg-white group/shift">
                                    {shift.urgent && (
                                        <div className="absolute top-0 right-0 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-bl-2xl shadow-xl z-20 flex items-center gap-2">
                                            <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" /> URGENT_SEQUENCE
                                        </div>
                                    )}
                                    <div className="p-8 flex flex-col md:flex-row md:items-center gap-8 relative overflow-hidden">
                                        {/* Background Decoration */}
                                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-50/50 rounded-full blur-[60px] pointer-events-none group-hover/shift:bg-blue-50/50 transition-colors"></div>

                                        <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-xl font-black text-white shadow-xl shadow-slate-200 transition-all group-hover/shift:rotate-6 group-hover/shift:scale-110 relative z-10 border border-slate-800">
                                            {shift.hospital.substring(0, 1)}
                                        </div>

                                        <div className="flex-1 relative z-10">
                                            <div className="flex items-center gap-4 mb-3">
                                                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{shift.role}</h3>
                                                {shift.verified_hospital && (
                                                    <div className="px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-1.5">
                                                        <ShieldCheck className="w-3 h-3 text-blue-600" />
                                                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">VERIFIED</span>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                                {shift.hospital} | <span className="text-blue-600 font-bold">{shift.department}</span>
                                            </p>
                                            <div className="flex flex-wrap gap-8">
                                                <ShiftDetail icon={<MapPin className="w-4 h-4" />} value={shift.location} />
                                                <ShiftDetail icon={<Clock className="w-4 h-4" />} value={`${shift.duration} HR CYCLE`} />
                                                <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-100 shadow-sm">
                                                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                                                    <span className="text-[11px] font-black text-slate-700 tracking-tighter italic">{shift.rating} IDX</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:w-64 flex flex-col items-center md:items-end justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-8 md:pt-0 md:pl-10 relative z-10">
                                            <div className="mb-8 text-center md:text-right">
                                                <div className="flex items-baseline gap-1 mb-1.5 justify-center md:justify-end">
                                                    <span className="text-sm font-black text-slate-300">₹</span>
                                                    <p className="text-4xl font-black text-slate-900 tracking-tighter italic leading-none">{shift.rate}</p>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1.5 not-italic">/CYCLE</span>
                                                </div>
                                                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.2em] bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100 shadow-sm shadow-emerald-100/30">EST. ₹{shift.total_pay} TOTAL</p>
                                            </div>
                                            <button
                                                onClick={() => handleApply(shift._id)}
                                                className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-3 group/btn"
                                            >
                                                INITIALIZE HOOK <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <SOSOverlay />
        </MainLayout>
    );
};

/* Helper Components */
/* Helper Components */
const ShiftDetail = ({ icon, value }) => (
    <div className="flex items-center gap-2.5">
        <span className="text-slate-300">{icon}</span>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{value}</span>
    </div>
);

const SOSOverlay = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 10000);
        return () => clearTimeout(timer);
    }, []);
    if (!visible) return null;
    return (
        <div className="fixed bottom-10 right-10 z-50 animate-in slide-in-from-right-10 duration-700">
            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.3)] flex items-center gap-6 max-w-md border border-white/5 relative group">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-red-600 rounded-t-full"></div>
                <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <div>
                    <h4 className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em] mb-1.5">CRITICAL DISPATCH</h4>
                    <p className="text-xl font-black uppercase italic tracking-tighter leading-none mb-2">Emergency Node Active</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Immediate clinical hook required at City ICU Sector 4. <span className="text-emerald-400 font-black">2X FISCAL MULTIPLIER ACTIVE.</span></p>
                </div>
                <button onClick={() => setVisible(false)} className="absolute -top-3 -right-3 bg-white text-slate-900 w-10 h-10 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
                    <ChevronUp className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default ShiftMarketplace;
