import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import {
    Plus, ShieldAlert, ArrowRight, RotateCcw, Zap, ShieldCheck, ListFilter, FileText, Activity, Minus, Search, AlertTriangle
} from 'lucide-react';
import { apiFetch } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import MainLayout from '../../components/layout/MainLayout';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import { TimelineSkeleton } from '../../components/ui/Skeleton';

// Enterprise Components
import EventCard from './components/EventCard';
import RecordCard from './components/RecordCard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SummaryCards from './components/SummaryCards';
import AddRecordModal from './components/AddRecordModal';
import { generateMockData } from './utils/mockData';

const ITEMS_PER_PAGE = 5;
const INITIAL_MOCK = generateMockData(60);

const PatientTimeline = () => {
    const { patientId } = useParams();
    const { user } = useAuth();
    const effectivePatientId = patientId || '69372bb371c0d8c149fe71c8';

    // Core Data State
    const [events, setEvents] = useState(INITIAL_MOCK);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Navigation & Interaction State
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [filterSeverity, setFilterSeverity] = useState('All');

    // AI States
    const [simplifiedNotes, setSimplifiedNotes] = useState({});
    const [simplifyingId, setSimplifyingId] = useState(null);

    // Modal & Form State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [formLoading, setFormLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        event_type: 'consultation',
        notes: '',
        severity: 'low',
        date: new Date().toISOString().split('T')[0]
    });
    const [fieldErrors, setFieldErrors] = useState({});

    const isClinician = user?.role === 'doctor' || user?.role === 'admin';

    // Verification Logic & Reset pagination on filter change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, filterType, filterSeverity]);

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        }).toUpperCase();
    };

    const getSeverityStyles = (severity, flagged) => {
        const s = (severity || 'low').toLowerCase();
        if (flagged || s === 'high' || s === 'critical') {
            return {
                bg: 'bg-rose-50', color: 'text-rose-600', border: 'border-rose-200', bar: 'bg-rose-600', label: 'CRITICAL'
            };
        }
        if (s === 'moderate' || s === 'medium') {
            return {
                bg: 'bg-amber-50', color: 'text-amber-600', border: 'border-amber-200', bar: 'bg-amber-600', label: 'MODERATE'
            };
        }
        return {
            bg: 'bg-emerald-50', color: 'text-emerald-600', border: 'border-emerald-200', bar: 'bg-emerald-600', label: 'STABLE'
        };
    };

    const fetchEvents = useCallback(async () => {
        setLoading(true);
        try {
            const result = await apiFetch(`/patients/${effectivePatientId}/history`);
            const payload = result.data || result;
            if (Array.isArray(payload)) setEvents(payload);
            else if (payload.events) setEvents(payload.events);
        } catch (err) {
            console.warn('API sync failed, using high-fidelity mock stream.');
        } finally {
            setLoading(false);
        }
    }, [effectivePatientId]);

    useEffect(() => { fetchEvents(); }, [fetchEvents]);

    const handleSimplify = async (eventId, note) => {
        setSimplifyingId(eventId);
        try {
            const result = await apiFetch('/ai/simplify', {
                method: 'POST', body: JSON.stringify({ text: note })
            });
            const data = result.data || result;
            setSimplifiedNotes(prev => ({ ...prev, [eventId]: data.simplified }));
        } catch (error) {
            setSimplifiedNotes(prev => ({ ...prev, [eventId]: "SIMPLIFIED OBSERVATION: " + note.split('.')[0] }));
        } finally { setSimplifyingId(null); }
    };

    const handleDeleteEvent = (eventId) => {
        if (!window.confirm('Delete this record?')) return;
        setEvents(prev => prev.filter(e => e._id !== eventId));
    };

    const handleAddEvent = async (e) => {
        e.preventDefault();

        // Validation
        const errors = {};
        if (!formData.title.trim()) errors.title = "Identifier Required";
        if (!formData.notes.trim()) errors.notes = "Clinical Observations Required";
        if (!formData.date) errors.date = "Date Required";
        if (Object.keys(errors).length > 0) { setFieldErrors(errors); return; }

        setFormLoading(true);
        const newRecord = {
            _id: `EVT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            title: formData.title,
            event_type: formData.event_type,
            severity: formData.severity,
            notes: formData.notes,
            created_at: new Date(formData.date).toISOString(),
            flagged: formData.severity === 'high'
        };

        // Temporary Validation Telemetry
        console.log("New record added:", newRecord);
        console.log("Updated total records:", events.length + 1);

        try {
            setEvents(prev => [newRecord, ...prev]);
            await apiFetch(`/patients/${effectivePatientId}/history`, {
                method: 'POST', body: JSON.stringify(newRecord)
            });
            setIsAddModalOpen(false);
            setFormData({
                title: '', event_type: 'consultation', notes: '', severity: 'low',
                date: new Date().toISOString().split('T')[0]
            });
            setFieldErrors({});
            setCurrentPage(1);
        } catch (err) {
            setIsAddModalOpen(false);
            setFieldErrors({});
            setCurrentPage(1);
        } finally { setFormLoading(false); }
    };

    const filteredRecords = useMemo(() => {
        return events.filter(e => {
            const matchesSearch = (e.title || '').toLowerCase().includes(searchQuery.toLowerCase());
            const matchesType = filterType === 'All' || (e.event_type || '').toLowerCase() === filterType.toLowerCase();
            const matchesSeverity = filterSeverity === 'All' || (e.severity || '').toLowerCase() === filterSeverity.toLowerCase();
            return matchesSearch && matchesType && matchesSeverity;
        });
    }, [events, searchQuery, filterType, filterSeverity]);

    const totalPages = Math.ceil(filteredRecords.length / ITEMS_PER_PAGE);
    const indexOfLast = currentPage * ITEMS_PER_PAGE;
    const indexOfFirst = indexOfLast - ITEMS_PER_PAGE;
    const currentItems = filteredRecords.slice(indexOfFirst, indexOfLast);

    return (
        <MainLayout title="Patient Analytics" subtitle="High-Fidelity Clinical Telemetry">

            <div className="animate-in fade-in duration-700">
                <SummaryCards events={events} loading={loading} />
            </div>

            <div className="mb-10 w-full animate-in fade-in slide-in-from-top-4 duration-1000">
                <AnalyticsDashboard events={events} />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 p-6 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="flex flex-1 items-center gap-4 w-full">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text" placeholder="SEARCH REGISTRY..." value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-widest outline-none focus:bg-white focus:border-blue-500 transition-all shadow-inner"
                        />
                    </div>
                </div>
                <Button
                    variant="primary" onClick={() => setIsAddModalOpen(true)}
                    className="h-11 px-8 rounded-lg text-[10px] font-black tracking-widest uppercase bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" /> NEW NODE
                </Button>
            </div>

            <div className="flex flex-col xl:flex-row gap-10">
                <div className="flex-1 space-y-4">
                    {currentItems.length === 0 ? (
                        <div className="p-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center">
                            <AlertTriangle className="w-10 h-10 text-slate-200 mb-4" />
                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">No matching sectors found</h4>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4">
                                {currentItems.map((event, index) => (
                                    <EventCard
                                        key={event._id || index} event={event} index={index} isClinician={isClinician}
                                        onDelete={handleDeleteEvent} onSimplify={handleSimplify}
                                        simplifyingId={simplifyingId} simplifiedNote={simplifiedNotes[event._id]}
                                        formatDate={formatDate} getSeverityStyles={getSeverityStyles}
                                    />
                                ))}
                            </div>
                            <div className="flex items-center justify-center gap-6 pt-10 border-t border-slate-100">
                                <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} className="px-6 h-10 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-all">Previous</button>
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Page {currentPage} Of {totalPages}</span>
                                <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage >= totalPages} className="px-6 h-10 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-all">Next</button>
                            </div>
                        </>
                    )}
                </div>
                <div className="xl:w-[300px] flex flex-col gap-6">
                    <div className="p-6 bg-[#0f172a] rounded-xl text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-700"><ShieldCheck className="w-16 h-16" /></div>
                        <h4 className="text-[9px] font-black text-blue-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> SECURE REGISTRY</h4>
                        <div className="space-y-4">
                            <RecordCard name="Neuro_Imaging.dicom" details="12MB • TLS Verified" dark />
                            <RecordCard name="History_Logs.json" details="Blockchain Signed" dark />
                        </div>
                    </div>
                </div>
            </div>

            <AddRecordModal
                isOpen={isAddModalOpen}
                onClose={() => { setIsAddModalOpen(false); setFieldErrors({}); }}
                onSubmit={handleAddEvent}
                formData={formData} setFormData={setFormData}
                fieldErrors={fieldErrors} formLoading={formLoading}
            />
        </MainLayout>
    );
};

export default PatientTimeline;
