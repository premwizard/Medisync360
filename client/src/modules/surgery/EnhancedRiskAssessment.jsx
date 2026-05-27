import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ShieldAlert, Cpu, HeartPulse, Activity, FileText, FlaskConical, Stethoscope, Sparkles, AlertTriangle, Wand2, ArrowRight, MousePointer2 } from 'lucide-react';

const EnhancedRiskAssessment = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('basic');
    const [result, setResult] = useState(null);

    const [formData, setFormData] = useState({
        procedure: 'Coronary Artery Bypass Graft',
        basic: { age: 65, bmi: 28, gender: 'Male', bloodType: 'O+' },
        history: { comorbidities: 'Hypertension, Diabetes Type 2', allergies: 'Penicillin', surgeries: 'Appendectomy (1990)', smoking: 'Former Smoker' },
        labs: { hemoglobin: 13.5, platelets: 250000, creatinine: 1.1, inr: 1.0 },
        vitals: { bp: '135/85', hr: 78, spo2: 98 }
    });

    const handleInputChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: { ...prev[section], [field]: value }
        }));
    };

    const handleProcedureChange = (e) => {
        setFormData(prev => ({ ...prev, procedure: e.target.value }));
    };

    const analyzeRisk = () => {
        setLoading(true);
        // Realistic simulation delay
        setTimeout(() => {
            fetch('/api/surgery/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    procedure: formData.procedure,
                    details: { ...formData.basic, ...formData.history, ...formData.labs, ...formData.vitals }
                })
            })
                .then(res => res.json())
                .then(data => {
                    setResult(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }, 1500);
    };

    const launchTutor = () => {
        navigate('/holocare-advanced', {
            state: {
                topic: formData.procedure,
                riskData: result
            }
        });
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'basic':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade">
                        <InputGroup label="Age (Years)" value={formData.basic.age} onChange={v => handleInputChange('basic', 'age', v)} type="number" />
                        <InputGroup label="BMI Score" value={formData.basic.bmi} onChange={v => handleInputChange('basic', 'bmi', v)} type="number" />
                        <div className="md:col-span-2">
                            <InputGroup label="ABO Compatibility" value={formData.basic.bloodType} onChange={v => handleInputChange('basic', 'bloodType', v)} options={['A+', 'O+', 'B+', 'AB+', 'O-', 'A-', 'B-']} />
                        </div>
                    </div>
                );
            case 'history':
                return (
                    <div className="space-y-6 animate-fade">
                        <TextAreaGroup label="Clinical Comorbidities" value={formData.history.comorbidities} onChange={v => handleInputChange('history', 'comorbidities', v)} />
                        <InputGroup label="Procedural History" value={formData.history.surgeries} onChange={v => handleInputChange('history', 'surgeries', v)} />
                    </div>
                );
            case 'labs':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade">
                        <InputGroup label="Hemoglobin (g/dL)" value={formData.labs.hemoglobin} onChange={v => handleInputChange('labs', 'hemoglobin', v)} />
                        <InputGroup label="Creatinine (mg/dL)" value={formData.labs.creatinine} onChange={v => handleInputChange('labs', 'creatinine', v)} />
                        <InputGroup label="Platelet Count" value={formData.labs.platelets} onChange={v => handleInputChange('labs', 'platelets', v)} />
                        <InputGroup label="INR Level" value={formData.labs.inr} onChange={v => handleInputChange('labs', 'inr', v)} />
                    </div>
                );
            case 'vitals':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade">
                        <InputGroup label="Blood Pressure (Systolic/Diastolic)" value={formData.vitals.bp} onChange={v => handleInputChange('vitals', 'bp', v)} placeholder="120/80" />
                        <InputGroup label="Heart Rate (BPM)" value={formData.vitals.hr} onChange={v => handleInputChange('vitals', 'hr', v)} placeholder="72" />
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="flex flex-col gap-8 animate-fade pb-12">
            {/* Analysis Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 pb-8">
                <div>
                    <h2 className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                        <ShieldAlert className="w-3.5 h-3.5" /> Clinical Safety Protocol
                    </h2>
                    <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-2">Surgical Risk AI+</h1>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Powered by Gemini 2.0 Pro High-Fidelity Simulation Engine</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Inference Core Active</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Left: Assessment Input */}
                <div className="card p-8 border-slate-100 shadow-sm relative overflow-hidden group">
                    {/* Decorative Elements */}
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-slate-50 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-700"></div>

                    <div className="flex items-center gap-4 mb-10 border-b border-slate-50 pb-6 relative z-10">
                        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200">
                            <Stethoscope className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Patient Synthesis</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Biometric & Laboratory Matrix</p>
                        </div>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Target Procedure Protocol</label>
                            <input
                                className="input-field text-xl font-black uppercase italic tracking-tighter border-slate-200 focus:border-red-600 transition-all bg-slate-50/50"
                                value={formData.procedure}
                                onChange={handleProcedureChange}
                            />
                        </div>

                        <div className="flex gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200">
                            {['basic', 'history', 'labs', 'vitals'].map(tab => (
                                <button
                                    key={tab}
                                    className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-white text-red-600 shadow-sm border border-slate-200' : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="min-h-[280px]">
                            {renderTabContent()}
                        </div>

                        <button
                            className="w-full py-5 bg-slate-900 hover:bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                            onClick={analyzeRisk}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    Synthesizing Protocol...
                                </>
                            ) : (
                                <>
                                    Execute Clinical Inference <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Right: AI Prognosis Report */}
                <div className={`card p-8 border-slate-100 transition-all duration-500 overflow-hidden relative ${result ? 'shadow-2xl shadow-slate-200/50' : 'bg-slate-50/50 border-dashed border-2 opacity-80'}`}>
                    <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all ${result ? 'bg-indigo-600 shadow-indigo-200' : 'bg-slate-200 text-slate-400'}`}>
                                <Cpu className={`w-6 h-6 text-white ${loading ? 'animate-pulse' : ''}`} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">AI Prognosis Report</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{result ? 'Simulation Complete' : 'Waiting for Submission'}</p>
                            </div>
                        </div>
                        {result && <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />}
                    </div>

                    {!result ? (
                        <div className="flex flex-col items-center justify-center py-32 text-center">
                            <div className="w-20 h-20 rounded-[2rem] bg-indigo-50 flex items-center justify-center mb-8 relative">
                                <Activity className="w-10 h-10 text-indigo-200" />
                                {loading && (
                                    <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-[2rem] animate-spin"></div>
                                )}
                            </div>
                            <h4 className="text-lg font-black text-slate-900 uppercase italic tracking-tighter mb-2">Initialize Simulation</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase max-w-[240px] leading-relaxed tracking-widest">Complete patient synthesis and click execute to generate predictive clinical reports.</p>
                        </div>
                    ) : (
                        <div className="space-y-8 animate-fade h-[calc(100vh-28rem)] overflow-y-auto pr-2 custom-scrollbar">
                            {/* Score Matrix */}
                            <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
                                <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                                    <HeartPulse className="w-32 h-32" />
                                </div>
                                <div className="flex items-center gap-8 relative z-10">
                                    <div className={`text-6xl font-black italic tracking-tighter ${result.risk_score > 50 ? 'text-red-500' : 'text-emerald-400'}`}>
                                        {result.risk_score}%
                                    </div>
                                    <div className="h-16 w-px bg-white/10"></div>
                                    <div>
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Aggregate Risk Factor</h4>
                                        <p className="text-2xl font-black uppercase italic tracking-tighter leading-none">{result.mortality_rate}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Critical Risks */}
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] flex items-center gap-2">
                                    <ShieldAlert className="w-3.5 h-3.5" /> High-Intensity Factors
                                </h4>
                                <div className="grid gap-3">
                                    {result.risk_factors.map((rf, i) => (
                                        <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-red-100 transition-all flex items-start gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0 mt-1">
                                                <AlertTriangle className="w-4 h-4 text-red-600" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{rf.factor}</p>
                                                    <span className="text-[9px] font-black text-red-600 uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded-md">{rf.impact} IMPACT</span>
                                                </div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Mitigation: {rf.mitigation}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Complications Matrix */}
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] flex items-center gap-2">
                                    <FlaskConical className="w-3.5 h-3.5" /> Complication Telemetry
                                </h4>
                                <div className="grid gap-3">
                                    {result.complications.map((c, i) => (
                                        <div key={i} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col gap-2">
                                            <div className="flex justify-between items-center">
                                                <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight italic">{c.name}</p>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden">
                                                        <div className="bg-indigo-600 h-full rounded-full" style={{ width: c.probability }}></div>
                                                    </div>
                                                    <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">{c.probability}</span>
                                                </div>
                                            </div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Prevention Protocol: {c.prevention}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Anesthesia Core */}
                            <div className="p-6 bg-indigo-50/50 border border-indigo-100 rounded-[2rem] flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                    <Wand2 className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1 leading-none">Anesthesia Strategy</h4>
                                    <p className="text-xs font-bold text-slate-800 leading-relaxed uppercase tracking-tight italic">"{result.anesthesia_plan}"</p>
                                </div>
                            </div>

                            <button
                                className="w-full py-5 bg-indigo-600 hover:bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                                onClick={launchTutor}
                            >
                                <Cpu className="w-4 h-4" /> Personalize Surgical Tutor <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

/* Helper Components */
const InputGroup = ({ label, value, onChange, type = "text", placeholder, options }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{label}</label>
        {options ? (
            <div className="relative group">
                <select
                    className="input-field h-14 bg-white border-slate-200 focus:border-red-600 transition-all appearance-none cursor-pointer text-sm font-bold text-slate-900 uppercase"
                    value={value}
                    onChange={e => onChange(e.target.value)}
                >
                    {options.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none rotate-90" />
            </div>
        ) : (
            <input
                type={type}
                className="input-field h-14 bg-white border-slate-200 focus:border-red-600 transition-all text-sm font-bold text-slate-900 uppercase"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
            />
        )}
    </div>
);

const TextAreaGroup = ({ label, value, onChange }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{label}</label>
        <textarea
            className="input-field min-h-[100px] py-4 bg-white border-slate-200 focus:border-red-600 transition-all text-sm font-bold text-slate-900 uppercase resize-none"
            value={value}
            onChange={e => onChange(e.target.value)}
        />
    </div>
);

export default EnhancedRiskAssessment;
