import React, { useState, useRef } from 'react';
import { Camera, Upload, Mic, Barcode, CheckCircle, AlertTriangle, XCircle, Leaf, ArrowRight, Info, Award, Recycle, Scan } from 'lucide-react';

const SnapAndSortPro = () => {
    const [inputMode, setInputMode] = useState('text'); // text, image, barcode
    const [classification, setClassification] = useState(null);
    const [loading, setLoading] = useState(false);
    const [textInput, setTextInput] = useState('');
    const fileInputRef = useRef(null);

    const commonItems = ['Used Syringe', 'Nitrile Gloves', 'Gauze Pad (Blood)', 'Empty IV Bag', 'Paper Towel'];

    const handleClassify = (type, value) => {
        setLoading(true);
        setTimeout(() => {
            const mockResults = {
                item: value || "Used Syringe",
                confidence: 97,
                category: "Sharps",
                subcategory: "Infectious Sharps",
                bin: { color: "#dc2626", name: "Red Sharps Container", icon: "☣️" },
                hazards: ["Biohazard", "Puncture Risk"],
                disposalSteps: [
                    "Do NOT recap needle.",
                    "Place in rigid red sharps container.",
                    "Do not force into container."
                ],
                cost: 85,
                recyclable: false,
                alternatives: "Consider reusable sharps containers to reduce plastic waste.",
                compliance: "OSHA 1910.1030"
            };
            setClassification(mockResults);
            setLoading(false);
        }, 1500);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) handleClassify('image', file.name);
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 animate-fade">
            {/* Input Section */}
            <div className="xl:w-1/3 space-y-6">
                <div className="card p-0 overflow-hidden shadow-sm">
                    <div className="bg-emerald-600 p-6 text-white">
                        <h2 className="text-xl font-black italic uppercase tracking-tighter flex items-center gap-2">
                            <Camera className="w-6 h-6" /> Snap & Sort Pro
                        </h2>
                        <p className="text-emerald-50 text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80">AI Classification Engine</p>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Input Toggles */}
                        <div className="bg-slate-50 p-1 rounded-xl flex border border-slate-100">
                            {['text', 'image', 'barcode'].map(mode => (
                                <button
                                    key={mode}
                                    onClick={() => setInputMode(mode)}
                                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${inputMode === mode ? 'bg-white shadow-sm text-emerald-600 border border-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>

                        {/* Input Areas */}
                        <div className="min-h-[280px] flex flex-col justify-center">
                            {inputMode === 'text' && (
                                <div className="space-y-4">
                                    <div className="relative">
                                        <textarea
                                            className="input-field min-h-[120px] resize-none"
                                            placeholder="Describe clinical waste..."
                                            value={textInput}
                                            onChange={e => setTextInput(e.target.value)}
                                        />
                                        <button className="absolute right-3 bottom-3 text-emerald-600 hover:bg-emerald-50 p-2 rounded-xl transition-all">
                                            <Mic className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Quick Identifiers</p>
                                        <div className="flex flex-wrap gap-2">
                                            {commonItems.map(item => (
                                                <button
                                                    key={item}
                                                    onClick={() => { setTextInput(item); handleClassify('text', item); }}
                                                    className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all"
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleClassify('text', textInput)}
                                        disabled={loading || !textInput}
                                        className="btn-primary w-full py-3 bg-emerald-600 hover:bg-emerald-700 mt-2"
                                    >
                                        {loading ? 'Analyzing...' : 'Classify Item'}
                                    </button>
                                </div>
                            )}

                            {inputMode === 'image' && (
                                <div
                                    className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-pointer"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" />
                                    <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                                        <Upload className="w-8 h-8 text-emerald-600" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-sm">Upload or Snap Photo</h3>
                                    <p className="text-xs text-slate-400 mt-1 font-medium italic">Supports JPG, PNG up to 5MB</p>
                                    <button className="btn-primary mt-6 py-2 px-6 bg-slate-900">
                                        Launch Camera
                                    </button>
                                </div>
                            )}

                            {inputMode === 'barcode' && (
                                <div className="space-y-4">
                                    <div className="w-full h-48 bg-slate-900 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                                        <Scan className="w-12 h-12 text-emerald-500 animate-pulse relative z-10" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent"></div>
                                        <div className="w-full h-0.5 bg-emerald-500/50 absolute top-1/2 animate-scan"></div>
                                    </div>
                                    <button onClick={() => handleClassify('barcode', 'REF-992-X')} className="btn-primary w-full py-3 bg-slate-900">
                                        Simulate Scanner
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="flex-1">
                {!classification ? (
                    <div className="card h-full flex flex-col items-center justify-center text-center border-dashed py-20 grayscale opacity-40">
                        <Recycle className="w-20 h-20 mb-4 text-slate-300" />
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Awaiting Specimen</h3>
                        <p className="text-xs font-medium text-slate-500">Provide input using text, image, or barcode to initiate classification.</p>
                    </div>
                ) : (
                    <div className="card h-full flex flex-col animate-fade">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-100 pb-6">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase">{classification.item}</h2>
                                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1">
                                    {classification.category} <span className="text-slate-300 px-2">•</span> {classification.subcategory}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shadow-sm">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-[11px] font-black uppercase tracking-widest">{classification.confidence}% Accuracy</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                            {/* Disposal Protocol */}
                            <div className="space-y-6">
                                <div className="p-6 rounded-2xl shadow-lg border border-white/20 relative overflow-hidden" style={{ backgroundColor: classification.bin.color }}>
                                    <div className="absolute -right-4 -bottom-4 opacity-10 transform -rotate-12 translate-y-4">
                                        <Recycle className="w-40 h-40 text-white" />
                                    </div>
                                    <div className="relative z-10 flex flex-col gap-4 text-white">
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Primary Disposal Target</p>
                                        <div className="flex items-center gap-4">
                                            <span className="text-5xl drop-shadow-lg">{classification.bin.icon}</span>
                                            <h3 className="text-2xl font-black uppercase tracking-tighter leading-none">{classification.bin.name}</h3>
                                        </div>
                                    </div>
                                </div>

                                <div className="card bg-slate-50/50 shadow-none border-slate-100 mb-0">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Hazard Proximity
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {classification.hazards.map((h, i) => (
                                            <span key={i} className="px-3 py-1 bg-white border border-slate-100 rounded-lg text-[10px] font-bold text-slate-700 shadow-sm">
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-slate-200/60 flex justify-between items-center">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Est. Disposal Impact</span>
                                        <span className="text-sm font-black text-slate-900 italic">₹{classification.cost}/unit</span>
                                    </div>
                                </div>
                            </div>

                            {/* Execution Steps */}
                            <div className="space-y-6">
                                <div className="card shadow-none border-slate-100 h-full mb-0">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-slate-100 pb-2">
                                        <Info className="w-3.5 h-3.5 text-blue-500" /> Disposal Handing Protocol
                                    </h4>
                                    <div className="space-y-4">
                                        {classification.disposalSteps.map((step, i) => (
                                            <div key={i} className="flex gap-4 group">
                                                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 font-black text-[10px] flex items-center justify-center border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                                                    0{i + 1}
                                                </div>
                                                <p className="text-xs text-slate-700 font-medium leading-relaxed">{step}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {classification.alternatives && (
                                        <div className="mt-8 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100/50 flex gap-3">
                                            <Leaf className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                            <div className="space-y-1">
                                                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Sustainability Tip</p>
                                                <p className="text-xs text-emerald-800 font-medium leading-relaxed italic">"{classification.alternatives}"</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Control Bar */}
                        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Regulation: <span className="text-slate-900">{classification.compliance}</span></span>
                            <div className="flex gap-3 w-full sm:w-auto">
                                <button className="flex-1 sm:flex-none px-6 py-2 border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Flag Conflict</button>
                                <button className="flex-1 sm:flex-none px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg">Verify & Archive</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SnapAndSortPro;
