import React from 'react';
import { X, ExternalLink, Download } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';

const AnalyticsModal = ({ isOpen, onClose, title, children, onExport }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            className="max-w-5xl rounded-[3rem]"
        >
            <div className="p-10 space-y-10">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl">
                            <ExternalLink className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">{title}</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enhanced Diagnostic Visualization</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {onExport && (
                            <Button
                                variant="outline"
                                onClick={onExport}
                                className="h-12 px-6 rounded-xl border-slate-200 text-slate-600 font-black text-[10px] tracking-widest flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" /> EXPORT TELEMETRY
                            </Button>
                        )}
                    </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-10 min-h-[500px] flex items-center justify-center shadow-inner relative overflow-hidden">
                    {/* Decorative grid background */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                    <div className="w-full h-full min-h-[450px] relative z-10">
                        {children}
                    </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-slate-100">
                    <Button
                        variant="primary"
                        onClick={onClose}
                        className="h-14 px-10 rounded-2xl shadow-2xl shadow-blue-500/20"
                    >
                        DISMISS VIEW
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default AnalyticsModal;
