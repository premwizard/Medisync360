import React, { useState, useEffect, useCallback } from 'react';
import { Briefcase, Clock, DollarSign, MapPin, Send, UserCheck, UserX, RefreshCw, AlertCircle, Calendar } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';

const ShiftManager = () => {
    const [applications, setApplications] = useState([]);
    const [newShift, setNewShift] = useState({
        role: "Registered Nurse",
        department: "ICU",
        date: "",
        duration: 12,
        rate: 65,
        urgent: false
    });

    const fetchApplications = useCallback(() => {
        fetch('/api/workforce/applications')
            .then(res => res.json())
            .then(data => setApplications(data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    const handleCreateShift = (e) => {
        e.preventDefault();
        const shiftData = {
            ...newShift,
            hospital: "City General", // Hardcoded for demo
            start_time: new Date(newShift.date).toISOString()
        };

        fetch('/api/workforce/shifts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(shiftData)
        })
            .then(res => res.json())
            .then(() => {
                setNewShift({ ...newShift, date: "" });
                alert("Shift broadcasted successfully!");
            })
            .catch(err => console.error(err));
    };

    return (
        <MainLayout
            title="Workforce Management Console"
            subtitle="Oversee clinical staffing logistics, active broadcasts, and candidate credentials."
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Create Shift Form */}
                <div className="card h-full">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <Send className="w-5 h-5 text-red-600" />
                        <h2 className="section-title mb-0">Dispatch New Shift</h2>
                    </div>

                    <form onSubmit={handleCreateShift} className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label>Clinical Role</label>
                                <select
                                    value={newShift.role}
                                    onChange={e => setNewShift({ ...newShift, role: e.target.value })}
                                    className="input-field"
                                >
                                    <option>Registered Nurse</option>
                                    <option>CNA</option>
                                    <option>Respiratory Therapist</option>
                                    <option>Technician</option>
                                </select>
                            </div>
                            <div>
                                <label>Department</label>
                                <input
                                    type="text"
                                    value={newShift.department}
                                    onChange={e => setNewShift({ ...newShift, department: e.target.value })}
                                    className="input-field"
                                    placeholder="e.g. ICU, Oncology"
                                />
                            </div>
                        </div>

                        <div>
                            <label>Deployment Date & Time</label>
                            <input
                                type="datetime-local"
                                value={newShift.date}
                                onChange={e => setNewShift({ ...newShift, date: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label>Duration (Hours)</label>
                                <div className="relative">
                                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="number"
                                        value={newShift.duration}
                                        onChange={e => setNewShift({ ...newShift, duration: parseInt(e.target.value) })}
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label>Hourly Rate (INR)</label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="number"
                                        value={newShift.rate}
                                        onChange={e => setNewShift({ ...newShift, rate: parseInt(e.target.value) })}
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className={`p-4 rounded-xl border flex items-center justify-between transition-all ${newShift.urgent ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100'}`}>
                            <div className="flex items-center gap-3">
                                <AlertCircle className="w-5 h-5 text-red-600" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Priority Broadcast</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-tight">Increases visibility for urgent gaps</p>
                                </div>
                            </div>
                            <input
                                type="checkbox"
                                checked={newShift.urgent}
                                onChange={e => setNewShift({ ...newShift, urgent: e.target.checked })}
                                className="w-5 h-5 accent-red-600 cursor-pointer"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-4 text-base"
                        >
                            Post Shift Opportunity
                        </button>
                    </form>
                </div>

                {/* Applications List */}
                <div className="card flex flex-col h-full bg-slate-50/30">
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2">
                            <UserCheck className="w-5 h-5 text-emerald-600" />
                            <h2 className="section-title mb-0">Active Candidates</h2>
                        </div>
                        <button onClick={fetchApplications} className="p-2 hover:bg-white rounded-lg transition-all text-slate-400 hover:text-red-600">
                            <RefreshCw className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-4 flex-1 overflow-y-auto max-h-[600px] pr-2">
                        {applications.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                <AlertCircle className="w-12 h-12 text-slate-200 mb-4" />
                                <p className="text-slate-400 font-medium">Monitoring for applicants...</p>
                            </div>
                        ) : (
                            applications.map(app => (
                                <div key={app._id} className="card p-5 mb-0 hover:bg-white transition-all border-slate-200/60 shadow-none hover:shadow-sm">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold">
                                                {app.professional_name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{app.professional_name}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{app.shift_role}</p>
                                            </div>
                                        </div>
                                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-md text-[9px] font-black uppercase tracking-widest">
                                            {app.status}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                                            <MapPin className="w-3 h-3 text-red-600" /> {app.hospital}
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                                            <Calendar className="w-3 h-3 text-slate-400" /> {new Date(app.start_time).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                                            <UserCheck className="w-3 h-3" /> Approve
                                        </button>
                                        <button className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-50 hover:text-red-600 transition-all flex items-center justify-center gap-2">
                                            <UserX className="w-3 h-3" /> Decline
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const IndianRupee = ({ className }) => (
    <span className={className} style={{ fontSize: '14px', fontWeight: 'bold' }}>₹</span>
);

export default ShiftManager;
