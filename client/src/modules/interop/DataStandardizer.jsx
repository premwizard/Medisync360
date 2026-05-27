import React, { useState } from 'react';
import { Upload, FileText, ArrowRight, CheckCircle, AlertTriangle, RefreshCw, FileCode, Split, Sliders, Database, Sparkles, ChevronRight, Wand2, ShieldCheck, Box } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const DataStandardizer = () => {
    const [files, setFiles] = useState([]);
    const [processing, setProcessing] = useState(false);
    const [activeTab, setActiveTab] = useState('upload'); // 'upload', 'mapping', 'review'
    const [standardizedData, setStandardizedData] = useState(null);

    const onDrop = (acceptedFiles) => {
        setFiles(acceptedFiles.map(file => Object.assign(file, {
            preview: URL.createObjectURL(file)
        })));
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

    const processFiles = () => {
        setProcessing(true);
        setTimeout(() => {
            setProcessing(false);
            setStandardizedData({
                resourceType: "Patient",
                id: "MS-BETA-7721",
                active: true,
                name: [{ family: "Smith", given: ["John"] }],
                gender: "male",
                birthDate: "1974-12-25",
                extension: [{ url: "clinical-node", valueString: "HIE-Gateway-1" }]
            });
            setActiveTab('review');
        }, 2000);
    };

    const steps = [
        { id: 'upload', label: 'Source Ingest', icon: Upload },
        { id: 'mapping', label: 'Field Matrix', icon: Sliders },
        { id: 'review', label: 'FHIR Validation', icon: CheckCircle },
    ];

    return (
        <div className="flex flex-col h-full animate-fade">
            {/* Sequential Navigation */}
            <div className="flex items-center justify-center p-8 bg-slate-50/50 border-b border-slate-50 mb-8 rounded-[2rem]">
                <div className="flex items-center gap-10">
                    {steps.map((step, idx) => (
                        <React.Fragment key={step.id}>
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[10px] transition-all ${activeTab === step.id ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'bg-white border border-slate-200 text-slate-300'}`}>
                                    {activeTab === step.id && <step.icon className="w-4 h-4 text-white absolute" />}
                                    {!(activeTab === step.id) && `0${idx + 1}`}
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${activeTab === step.id ? 'text-slate-900' : 'text-slate-300'}`}>{step.label}</span>
                            </div>
                            {idx < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-200" />}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Application Content */}
            <div className="flex-1">
                {activeTab === 'upload' && (
                    <div className="max-w-4xl mx-auto space-y-10">
                        <div {...getRootProps()} className={`card p-20 border-2 border-dashed rounded-[3rem] text-center transition-all cursor-pointer group ${isDragActive ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-100 bg-slate-50/30 hover:bg-white hover:border-slate-200 hover:shadow-xl'}`}>
                            <input {...getInputProps()} />
                            <div className="relative mb-8 flex justify-center">
                                <div className="w-20 h-20 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                                    <Upload className="w-8 h-8" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center border-4 border-white">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">Ingest Clinical Payload</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">HL7, JSON, CSV, or Raw CCDA Packets</p>

                            <div className="mt-10 flex justify-center gap-4">
                                <FileLabel label="FHIR v4.0" /><FileLabel label="HL7 v2.x" /><FileLabel label="DICOM Meta" />
                            </div>
                        </div>

                        {files.length > 0 && (
                            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                                <div className="flex justify-between items-end px-2">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Buffer ({files.length} Payloads)</h4>
                                </div>
                                <div className="grid gap-3">
                                    {files.map((file, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-slate-200 group transition-all">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-900 uppercase italic tracking-tight">{file.name}</p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{(file.size / 1024).toFixed(1)} KB Logic Payload</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[9px] font-black text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg uppercase tracking-widest">Buffer Pending</span>
                                                <ShieldCheck className="w-4 h-4 text-emerald-500 opacity-20" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={processFiles}
                                    disabled={processing}
                                    className="w-full h-16 bg-slate-900 hover:bg-black text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl transition-all flex items-center justify-center gap-4 group"
                                >
                                    {processing ? (
                                        <div className="flex items-center gap-3">
                                            <RefreshCw className="w-5 h-5 animate-spin" />
                                            Synthesizing...
                                        </div>
                                    ) : (
                                        <>
                                            Execute Standardization Sequence
                                            <Wand2 className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'review' && standardizedData && (
                    <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Raw Ingress Side */}
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between px-2">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <Database className="w-3.5 h-3.5" /> Source Ingress Buffer
                                </h4>
                                <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Raw Binary Stream</span>
                            </div>
                            <div className="flex-1 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-10 font-mono text-[11px] leading-loose text-slate-400 overflow-auto border-t-4 border-t-slate-200">
                                <p className="mb-2 italic opacity-50">// RAW PAYLOAD TRACE</p>
                                PATIENT_ID: SMITH, JOHN_421<br />
                                RECORD_DATE: 1974-12-25T00:00:00Z<br />
                                GENDER_NODE: MALE_IDENTIFIED<br />
                                CLINICAL_ID: MS-BETA-7721<br />
                                STATUS_GRID: ACTIVE_INTEROP<br />
                                [END_OF_HEADER]
                            </div>
                        </div>

                        {/* FHIR Output Side */}
                        <div className="flex flex-col gap-6 relative">
                            {/* Transformation Indicator */}
                            <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-full text-white shadow-xl z-20 border-4 border-white animate-pulse">
                                <ArrowRight className="w-6 h-6" />
                            </div>

                            <div className="flex items-center justify-between px-2">
                                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2">
                                    <ShieldCheck className="w-3.5 h-3.5" /> FHIR R4 Standardized Graph
                                </h4>
                                <span className="text-[8px] font-black text-indigo-300 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">Validation: Success</span>
                            </div>
                            <div className="flex-1 bg-slate-900 rounded-[2.5rem] p-10 font-mono text-[11px] leading-relaxed text-indigo-400/80 overflow-auto border-t-4 border-t-indigo-500 shadow-2xl">
                                <pre className="whitespace-pre-wrap">{JSON.stringify(standardizedData, null, 2)}</pre>
                            </div>

                            <div className="mt-auto pt-6 flex gap-4">
                                <button className="flex-1 py-4 bg-slate-200/50 text-[10px] font-black text-slate-500 uppercase tracking-widest rounded-xl hover:bg-slate-200 transition-all">Download Schema</button>
                                <button className="flex-1 py-4 bg-indigo-600 text-[10px] font-black text-white uppercase tracking-widest rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">Commit to Gateway</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* Helper Components */
const FileLabel = ({ label }) => (
    <span className="bg-white border border-slate-100 px-4 py-2 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-widest shadow-sm">
        {label}
    </span>
);

export default DataStandardizer;
