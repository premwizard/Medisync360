import React from 'react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Calendar } from 'lucide-react';

const AddRecordModal = ({
    isOpen,
    onClose,
    onSubmit,
    formData,
    setFormData,
    fieldErrors,
    formLoading
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="INITIALIZE CLINICAL NODE"
            className="max-w-xl rounded-3xl"
        >
            <form onSubmit={onSubmit} className="p-10 space-y-8 bg-white">
                <div className="space-y-6">
                    <Input
                        label="DIAGNOSTIC IDENTIFIER"
                        placeholder="E.G. ABDOMINAL SCAN..."
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        error={fieldErrors.title}
                        className="h-14 font-black text-sm uppercase italic tracking-tight rounded-2xl"
                    />

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CLASSIFICATION</label>
                            <select
                                value={formData.event_type}
                                onChange={e => setFormData({ ...formData, event_type: e.target.value })}
                                className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-tight outline-none focus:ring-2 focus:ring-blue-500/10 transition-all cursor-pointer"
                            >
                                <option value="consultation">Encounter</option>
                                <option value="lab">Diagnostic Lab</option>
                                <option value="medication">Pharmaceutical</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">SEVERITY RISK</label>
                            <select
                                value={formData.severity}
                                onChange={e => setFormData({ ...formData, severity: e.target.value })}
                                className="w-full h-14 px-6 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-tight outline-none focus:ring-2 focus:ring-rose-500/10 transition-all cursor-pointer"
                            >
                                <option value="low">STABLE (LOW)</option>
                                <option value="moderate">MODERATE (MED)</option>
                                <option value="high">CRITICAL (HIGH)</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ADMINISTRATION DATE</label>
                        <div className="relative group/date">
                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within/date:text-blue-500" />
                            <input
                                type="date"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                className="w-full h-14 pl-14 pr-6 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-tight outline-none focus:bg-white focus:border-blue-500 transition-all"
                            />
                            {fieldErrors.date && <p className="text-[9px] text-rose-500 font-black mt-2 ml-4 lowercase italic tracking-widest">{fieldErrors.date}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CLINICAL OBSERVATIONS</label>
                        <textarea
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="RECORD ANOMALIES OR STATUS..."
                            className="w-full h-32 p-6 bg-slate-50 border border-slate-200 rounded-[1.5rem] text-[12px] font-black text-slate-900 outline-none uppercase tracking-tight transition-all focus:bg-white focus:border-blue-500"
                        />
                        {fieldErrors.notes && <p className="text-[9px] text-rose-500 font-black mt-2 ml-4 lowercase italic tracking-widest">{fieldErrors.notes}</p>}
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-8 h-12 text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 tracking-widest transition-colors"
                    >
                        Abort
                    </button>
                    <Button
                        variant="primary"
                        type="submit"
                        disabled={formLoading}
                        className="h-12 px-10 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-blue-500/20"
                    >
                        {formLoading ? 'INGESTING...' : 'COMMIT NODE'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default AddRecordModal;
