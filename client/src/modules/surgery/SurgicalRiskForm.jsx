import React, { useState, useEffect } from 'react';
import { User, Activity, FileText, Beaker, Heart, AlertCircle, Save, ArrowRight, RotateCcw, CheckCircle, ShieldCheck, Sparkles, Wand2, ChevronRight, Stethoscope, FlaskConical } from 'lucide-react';

const SurgicalRiskForm = ({ onAnalyze }) => {
    const [formData, setFormData] = useState(() => {
        const saved = localStorage.getItem('surgical_risk_form');
        return saved ? JSON.parse(saved) : {
            procedure: '',
            surgeryType: 'Elective',
            surgeonLevel: 'Attending',
            facilityType: 'Academic',
            age: '',
            sex: 'Male',
            bmi: '',
            systolic: '',
            diastolic: '',
            comorbidities: [],
            asaClass: 'ASA II',
            functionalStatus: 'Moderate',
            approach: 'Open',
            anesthesia: 'General'
        };
    });

    const [activeSection, setActiveSection] = useState(0);

    useEffect(() => {
        localStorage.setItem('surgical_risk_form', JSON.stringify(formData));
    }, [formData]);

    const handleQuickFill = (type) => {
        if (type === 'baseline') {
            setFormData({
                ...formData,
                procedure: 'Laparoscopic Cholecystectomy',
                age: 42,
                sex: 'Female',
                bmi: 26,
                systolic: 124,
                diastolic: 78,
                comorbidities: [],
                asaClass: 'ASA I',
                functionalStatus: 'Good',
                approach: 'Laparoscopic',
                anesthesia: 'General'
            });
        }
    };

    const sections = [
        { id: 0, title: 'Protocol Base', icon: FileText, subtitle: 'Surgical Context' },
        { id: 1, title: 'Biometrics', icon: User, subtitle: 'Demographic Node' },
        { id: 2, title: 'Clinical Hx', icon: Heart, subtitle: 'Historical Matrix' },
        { id: 3, title: 'Telemetry', icon: Beaker, subtitle: 'Labs & Vitals' },
        { id: 4, title: 'Strategy', icon: Activity, subtitle: 'Execution Plan' },
    ];

    return (
        <div className="card p-0 overflow-hidden shadow-sm border-slate-100 flex flex-col h-full animate-fade">
            {/* Header / Institutional Tabs */}
            <div className="bg-slate-50/50 border-b border-slate-100 flex overflow-x-auto custom-scrollbar">
                {sections.map((s, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveSection(idx)}
                        className={`flex-1 min-w-[140px] flex flex-col items-start gap-1 px-6 py-5 transition-all relative border-r border-slate-100 last:border-r-0 ${activeSection === idx ? 'bg-white' : 'hover:bg-white/50'}`}
                    >
                        <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeSection === idx ? 'text-blue-600' : 'text-slate-400'}`}>
                            0{s.id + 1}
                        </div>
                        <div className="flex items-center gap-2">
                            <s.icon className={`w-3.5 h-3.5 ${activeSection === idx ? 'text-blue-600' : 'text-slate-300'}`} />
                            <span className={`text-[11px] font-black uppercase tracking-tight ${activeSection === idx ? 'text-slate-900' : 'text-slate-400'}`}>
                                {s.title}
                            </span>
                        </div>
                        {activeSection === idx && <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600"></div>}
                    </button>
                ))}
            </div>

            {/* Form Content Area */}
            <div className="p-10 flex-1 overflow-y-auto bg-white">
                <div className="max-w-4xl mx-auto">
                    {/* Section Header */}
                    <div className="flex items-center gap-4 mb-10 border-b border-slate-50 pb-6">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            {React.createElement(sections[activeSection].icon, { className: "w-5 h-5 text-white" })}
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">{sections[activeSection].title}</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{sections[activeSection].subtitle}</p>
                        </div>
                    </div>

                    {activeSection === 0 && (
                        <div className="space-y-8 animate-fade">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <FormGroup label="Target Procedure Name">
                                    <input
                                        className="input-field h-14 bg-slate-50/50 text-sm font-bold uppercase tracking-tight focus:border-blue-600/30"
                                        placeholder="e.g. Total Knee Arthroplasty..."
                                        value={formData.procedure}
                                        onChange={e => setFormData({ ...formData, procedure: e.target.value })}
                                    />
                                </FormGroup>
                                <FormGroup label="Primary Surgeon Experience">
                                    <select
                                        className="input-field h-14 bg-slate-50/50 text-sm font-bold uppercase appearance-none focus:border-blue-600/30"
                                        value={formData.surgeonLevel}
                                        onChange={e => setFormData({ ...formData, surgeonLevel: e.target.value })}
                                    >
                                        <option>Resident Node</option>
                                        <option>Fellow Specialist</option>
                                        <option value="Attending">Attending Faculty</option>
                                        <option>Senior Consultant</option>
                                    </select>
                                </FormGroup>
                            </div>
                            <FormGroup label="Surgical Urgency Matrix">
                                <div className="flex gap-4">
                                    {['Emergency', 'Urgent', 'Elective'].map(type => (
                                        <button
                                            key={type}
                                            onClick={() => setFormData({ ...formData, surgeryType: type })}
                                            className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${formData.surgeryType === type ?
                                                'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-500/20' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'}`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </FormGroup>
                        </div>
                    )}

                    {activeSection === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade">
                            <FormGroup label="Subject Age">
                                <input type="number" className="input-field h-14 bg-slate-50/50 text-sm font-bold focus:border-blue-600/30" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Biological Sex">
                                <select className="input-field h-14 bg-slate-50/50 text-sm font-bold uppercase focus:border-blue-600/30" value={formData.sex} onChange={e => setFormData({ ...formData, sex: e.target.value })}>
                                    <option>Male</option><option>Female</option><option>Other</option>
                                </select>
                            </FormGroup>
                            <FormGroup label="Body Mass Index (BMI)">
                                <div className="relative">
                                    <input type="number" className="input-field h-14 bg-slate-50/50 text-sm font-bold focus:border-blue-600/30" value={formData.bmi} onChange={e => setFormData({ ...formData, bmi: e.target.value })} />
                                    {formData.bmi > 30 && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-red-600 uppercase tracking-widest bg-red-50 px-2 py-1 rounded-md">Warning</span>}
                                </div>
                            </FormGroup>
                        </div>
                    )}

                    {activeSection === 2 && (
                        <div className="space-y-10 animate-fade">
                            <FormGroup label="Active Comorbidities Node">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {['Hypertension', 'Diabetes T2', 'CAD', 'COPD', 'CHF', 'CKD', 'Obesity', 'Smoker'].map(item => (
                                        <button
                                            key={item}
                                            onClick={() => {
                                                const newLi = formData.comorbidities.includes(item)
                                                    ? formData.comorbidities.filter(i => i !== item)
                                                    : [...formData.comorbidities, item];
                                                setFormData({ ...formData, comorbidities: newLi });
                                            }}
                                            className={`p-4 rounded-2xl border text-left transition-all ${formData.comorbidities.includes(item) ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                                        >
                                            <div className="flex justify-between items-center mb-2">
                                                <Activity className={`w-3.5 h-3.5 ${formData.comorbidities.includes(item) ? 'text-blue-200' : 'text-slate-300'}`} />
                                                {formData.comorbidities.includes(item) && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                                            </div>
                                            <span className={`text-[10px] font-black uppercase tracking-tight ${formData.comorbidities.includes(item) ? 'text-white' : 'text-slate-500'}`}>{item}</span>
                                        </button>
                                    ))}
                                </div>
                            </FormGroup>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <FormGroup label="Procedural History Logs">
                                    <textarea className="input-field min-h-[120px] py-4 bg-slate-50/50 text-xs font-bold uppercase tracking-tight focus:border-blue-600/30" placeholder="List historical interventions..." />
                                </FormGroup>
                                <FormGroup label="Current Pharmacological Stacks">
                                    <textarea className="input-field min-h-[120px] py-4 bg-slate-50/50 text-xs font-bold uppercase tracking-tight focus:border-blue-600/30" placeholder="List active medications..." />
                                </FormGroup>
                            </div>
                        </div>
                    )}

                    {activeSection === 3 && (
                        <div className="space-y-10 animate-fade">
                            <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2rem] text-white">
                                <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                    <Stethoscope className="w-4 h-4" /> Live Telemetry
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                    <FormGroup label="Blood Pressure" dark>
                                        <div className="flex items-center gap-2">
                                            <input className="bg-transparent border-b border-white/20 text-white font-black text-xl w-16 outline-none focus:border-blue-400" placeholder="120" value={formData.systolic} onChange={e => setFormData({ ...formData, systolic: e.target.value })} />
                                            <span className="text-white/20">/</span>
                                            <input className="bg-transparent border-b border-white/20 text-white font-black text-xl w-16 outline-none focus:border-blue-400" placeholder="80" value={formData.diastolic} onChange={e => setFormData({ ...formData, diastolic: e.target.value })} />
                                        </div>
                                    </FormGroup>
                                    <TelemetryInput label="Heart Rate" placeholder="72" unit="BPM" />
                                    <TelemetryInput label="SpO2 Sat" placeholder="98" unit="%" />
                                    <TelemetryInput label="Resp Rate" placeholder="16" unit="RPM" />
                                </div>
                            </div>
                            <div>
                                <h4 className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">
                                    <FlaskConical className="w-3.5 h-3.5" /> Laboratory Matrix
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    <LabGroup label="HGB" unit="g/dL" /><LabGroup label="WBC" unit="K/µL" /><LabGroup label="PLT" unit="K/µL" /><LabGroup label="CR" unit="mg/dL" />
                                    <LabGroup label="NA" unit="mEq/L" /><LabGroup label="K+" unit="mEq/L" /><LabGroup label="INR" unit="Score" /><LabGroup label="ALB" unit="g/dL" />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 4 && (
                        <div className="space-y-10 animate-fade">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <FormGroup label="ASA Physical Status Classification">
                                    <select className="input-field h-14 bg-slate-50/50 text-sm font-bold uppercase focus:border-blue-600/30" value={formData.asaClass} onChange={e => setFormData({ ...formData, asaClass: e.target.value })}>
                                        <option value="ASA I">ASA I: Healthy Subject</option>
                                        <option value="ASA II">ASA II: Mild systemic Disease</option>
                                        <option value="ASA III">ASA III: Severe Systemic Disease</option>
                                        <option value="ASA IV">ASA IV: Constant Threat to Life</option>
                                    </select>
                                </FormGroup>
                                <FormGroup label="Functional Capacity Score (METs)">
                                    <select className="input-field h-14 bg-slate-50/50 text-sm font-bold uppercase focus:border-blue-600/30" value={formData.functionalStatus} onChange={e => setFormData({ ...formData, functionalStatus: e.target.value })}>
                                        <option>High Intensity (&gt;10 METs)</option>
                                        <option value="Good">Standard Execution (4-10 METs)</option>
                                        <option value="Moderate">Limited Mobility (~4 METs)</option>
                                    </select>
                                </FormGroup>
                            </div>
                            <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem]">
                                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] mb-8">Strategic Execution Specifics</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                    <FormGroup label="Surgical Access Path">
                                        <div className="flex flex-col gap-3">
                                            {['Open Procedure', 'Laparoscopic Sequence', 'Robotic-Assisted'].map(opt => (
                                                <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${formData.approach === opt ? 'border-blue-600 bg-blue-600' : 'border-slate-200 group-hover:border-blue-400'}`}>
                                                        {formData.approach === opt && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                                                    </div>
                                                    <input type="radio" className="hidden" name="approach" checked={formData.approach === opt} onChange={() => setFormData({ ...formData, approach: opt })} />
                                                    <span className={`text-[10px] font-black uppercase tracking-tight ${formData.approach === opt ? 'text-slate-900' : 'text-slate-400'}`}>{opt}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </FormGroup>
                                    <FormGroup label="Anesthesia Protocol">
                                        <select className="input-field h-12 bg-white border-slate-200 text-xs font-bold uppercase focus:border-blue-600/30" value={formData.anesthesia} onChange={e => setFormData({ ...formData, anesthesia: e.target.value })}>
                                            <option>General Block</option>
                                            <option>Regional Matrix</option>
                                            <option>Monitored Care</option>
                                        </select>
                                    </FormGroup>
                                    <FormGroup label="Execution Window">
                                        <div className="pt-2">
                                            <input type="range" min="1" max="12" step="0.5" className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-full" />
                                            <div className="flex justify-between mt-4">
                                                <span className="text-[9px] font-black text-slate-400 uppercase">01h</span>
                                                <span className="text-[9px] font-black text-blue-600 uppercase">06h Target</span>
                                                <span className="text-[9px] font-black text-slate-400 uppercase">12h+</span>
                                            </div>
                                        </div>
                                    </FormGroup>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Premium Institutional Footer */}
            <div className="px-10 py-6 border-t border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex gap-3">
                    <button onClick={() => handleQuickFill('baseline')} className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 hover:text-blue-600 hover:border-blue-100 transition-all flex items-center gap-2">
                        <Wand2 className="w-3.5 h-3.5" /> Initialize Baseline
                    </button>
                    <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 hover:text-red-600 hover:border-red-100 transition-all flex items-center gap-2">
                        <RotateCcw className="w-3.5 h-3.5" /> Reset Protocol
                    </button>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-3.5 text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-200 rounded-2xl transition-all">
                        <Save className="w-4 h-4" /> Save Buffer
                    </button>
                    <button
                        onClick={() => onAnalyze(formData)}
                        className="flex-1 md:flex-none flex items-center justify-center gap-3 px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-blue-500/20 hover:-translate-y-1 transition-all"
                    >
                        Execute Risk Synthesis <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* System Status Line */}
            <div className="bg-white px-10 py-2 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Secure Institutional Data Tunnel Active</span>
                </div>
                <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-blue-400" /> MediSync Intelligent Logic Engine v2.0
                </span>
            </div>
        </div>
    );
};

/* Helper Components */
const FormGroup = ({ label, children, dark = false }) => (
    <div className="space-y-3">
        <label className={`text-[10px] font-black uppercase tracking-[0.2em] ml-1 ${dark ? 'text-slate-400' : 'text-slate-400'}`}>{label}</label>
        {children}
    </div>
);

const TelemetryInput = ({ label, placeholder, unit }) => (
    <FormGroup label={label} dark>
        <div className="flex items-end gap-2">
            <input className="bg-transparent border-b border-white/20 text-white font-black text-xl w-16 outline-none focus:border-blue-400" placeholder={placeholder} />
            <span className="text-[9px] font-black text-slate-500 mb-1">{unit}</span>
        </div>
    </FormGroup>
);

const LabGroup = ({ label, unit }) => (
    <div className="space-y-1">
        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
        <div className="relative">
            <input className="input-field h-11 bg-slate-50 text-[11px] font-bold focus:border-blue-600/30" placeholder="0.0" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[8px] font-black text-slate-300 uppercase">{unit}</span>
        </div>
    </div>
);

export default SurgicalRiskForm;
