import React, { useState } from 'react';
import { Leaf, Scan, AlertCircle, Info, ArrowRight } from 'lucide-react';

const WasteClassifier = () => {
    const [wasteDescription, setWasteDescription] = useState("");
    const [classification, setClassification] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleClassify = () => {
        if (!wasteDescription) return;
        setLoading(true);
        fetch('/api/sustainability/classify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ description: wasteDescription })
        })
            .then(res => res.json())
            .then(data => {
                setClassification(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    return (
        <div className="card h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <Scan className="w-5 h-5 text-emerald-600" />
                <h2 className="section-title mb-0">AI Bio-Waste Classifier</h2>
            </div>

            <p className="text-sm text-slate-500 mb-6 font-medium">Describe clinical waste or discarded materials to receive immediate disposal protocols and bin verification.</p>

            <div className="space-y-4 flex-1">
                <div>
                    <label>Material Description</label>
                    <textarea
                        className="input-field min-h-[120px] resize-none"
                        placeholder="E.g., Used disposable syringes with needles, contaminated surgical gauze..."
                        value={wasteDescription}
                        onChange={(e) => setWasteDescription(e.target.value)}
                    />
                </div>

                <button
                    className="btn-primary w-full py-3 bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2"
                    onClick={handleClassify}
                    disabled={loading || !wasteDescription}
                >
                    {loading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Analyzing Molecular Structure...
                        </>
                    ) : (
                        <>Classify Specimen <ArrowRight className="w-4 h-4" /></>
                    )}
                </button>

                {classification ? (
                    <div className="mt-6 animate-fade">
                        <div className={`p-5 rounded-2xl border-2 transition-all ${classification.bin_color === 'red' ? 'bg-red-50 border-red-200' :
                                classification.bin_color === 'yellow' ? 'bg-amber-50 border-amber-200' :
                                    classification.bin_color === 'blue' ? 'bg-blue-50 border-blue-200' :
                                        'bg-slate-50 border-slate-200'
                            }`}>
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-xl shadow-sm ${classification.bin_color === 'red' ? 'bg-red-600' :
                                        classification.bin_color === 'yellow' ? 'bg-amber-500' :
                                            classification.bin_color === 'blue' ? 'bg-blue-600' :
                                                'bg-slate-900'
                                    }`}>
                                    <Leaf className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-black text-slate-900 mb-1 leading-none uppercase tracking-tighter">{classification.category}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">Bin Color: <span className="text-slate-900 font-black">{classification.bin_color}</span></p>

                                    <div className="flex items-start gap-2 p-3 bg-white/60 rounded-xl border border-white/40">
                                        <Info className="w-4 h-4 text-emerald-600 mt-0.5" />
                                        <p className="text-xs text-slate-700 font-medium leading-relaxed">{classification.instructions}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="mt-6 p-6 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center text-center">
                        <AlertCircle className="w-10 h-10 text-slate-100 mb-2" />
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Awaiting specimen input</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WasteClassifier;
