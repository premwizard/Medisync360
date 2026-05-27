import React, { useState } from 'react';
import { Play, Code, CheckCircle, XCircle, Terminal, Globe, ChevronRight, Activity, Cpu, Wand2, ShieldCheck, Zap } from 'lucide-react';

const InteropTesting = () => {
    const [activeMethod, setActiveMethod] = useState('POST');
    const [url, setUrl] = useState('https://fhir.medisync360.com/api/Patient');
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeScenario, setActiveScenario] = useState(0);

    const handleSend = () => {
        setLoading(true);
        setTimeout(() => {
            setResponse({
                status: 201,
                statusText: "Created",
                data: {
                    resourceType: "Patient",
                    id: "MS-AUTH-X992",
                    meta: {
                        versionId: "1",
                        lastUpdated: new Date().toISOString(),
                        source: "MEDISYNC_GATEWAY_BETA"
                    },
                    extension: [{ url: "clinical-node", valueString: "FHIR-R4-SECURE" }]
                }
            });
            setLoading(false);
        }, 1200);
    };

    const scenarios = [
        { name: "Patient (ADT^A01)", desc: "Registration Sequence", complexity: "Standard" },
        { name: "Lab Result (ORU)", desc: "Observation Results", complexity: "Advanced" },
        { name: "Discharge (CDA)", desc: "Summary Synthesis", complexity: "C-CDA" },
        { name: "Order (RDE-P1)", desc: "Pharmacy Protocol", complexity: "H-Logic" }
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 min-h-[700px] animate-fade">
            {/* Sidebar: Operational Scenarios */}
            <div className="lg:col-span-1 space-y-6">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
                        <Cpu className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Test Matrix</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Interoperability Suites</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {scenarios.map((scenario, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveScenario(i)}
                            className={`w-full text-left p-5 rounded-2xl transition-all group border ${activeScenario === i ? 'bg-slate-900 border-slate-900 shadow-xl shadow-slate-200 text-white' : 'bg-white border-slate-100 hover:border-slate-300 text-slate-600'}`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${activeScenario === i ? 'bg-white/10 text-indigo-300' : 'bg-slate-50 text-slate-400'}`}>
                                    {scenario.complexity}
                                </span>
                                <Play className={`w-3.5 h-3.5 ${activeScenario === i ? 'text-indigo-400' : 'text-slate-300 group-hover:text-slate-500'}`} />
                            </div>
                            <p className="text-[11px] font-black uppercase tracking-tight italic leading-tight">{scenario.name}</p>
                            <p className={`text-[9px] font-bold mt-1 uppercase tracking-widest ${activeScenario === i ? 'text-slate-400' : 'text-slate-300'}`}>{scenario.desc}</p>
                        </button>
                    ))}
                </div>

                <div className="p-8 bg-indigo-50 border border-indigo-100 rounded-[2.5rem] mt-10">
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Certification Node
                    </p>
                    <p className="text-[11px] font-bold text-indigo-900 leading-relaxed uppercase tracking-tight italic">
                        "Automated testing environment calibrated to FHIR R4.1 standards. Data persistence is non-volatile for 24h."
                    </p>
                </div>
            </div>

            {/* Main Command Logic */}
            <div className="lg:col-span-3 flex flex-col gap-8">
                {/* Request Architect */}
                <div className="card p-8 border-slate-100 shadow-sm space-y-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative">
                            <select
                                value={activeMethod}
                                onChange={(e) => setActiveMethod(e.target.value)}
                                className="h-14 bg-slate-50 border border-slate-100 rounded-2xl px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 appearance-none min-w-[120px] focus:ring-2 focus:ring-indigo-500/10 outline-none"
                            >
                                <option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option>
                            </select>
                            <ChevronRight className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none rotate-90" />
                        </div>
                        <div className="flex-1 relative">
                            <Globe className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="w-full h-14 pl-14 pr-8 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-mono font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500/10 outline-none transition-all"
                            />
                        </div>
                        <button
                            onClick={handleSend}
                            disabled={loading}
                            className="h-14 px-10 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center gap-3 disabled:opacity-50"
                        >
                            {loading ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                            Execute
                        </button>
                    </div>

                    <div className="bg-slate-900 rounded-[2rem] p-8 font-mono text-[11px] h-64 border-t-4 border-t-indigo-500 shadow-2xl relative">
                        <div className="absolute top-4 right-8 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-400"></span>
                            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        </div>
                        <p className="text-[9px] font-black text-indigo-400/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Code className="w-3.5 h-3.5" /> Request Body (JSON)
                        </p>
                        <textarea className="w-full h-40 bg-transparent border-none resize-none focus:outline-none text-indigo-100/80 custom-scrollbar" defaultValue={`{
  "resourceType": "Patient",
  "active": true,
  "identifier": [{ "system": "medisync-internal", "value": "X992" }],
  "name": [{ "family": "Doe", "given": ["Jane"] }],
  "gender": "female",
  "meta": { "profile": ["fhir-r4-institutional"] }
}`}></textarea>
                    </div>
                </div>

                {/* Response Visualizer */}
                <div className="flex-1 bg-white card border-slate-100 shadow-sm p-8 overflow-hidden flex flex-col relative group">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                                <Terminal className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">Response Terminal</h3>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Post-Execution Data Node</p>
                            </div>
                        </div>
                        {response && (
                            <div className={`px-4 py-1.5 rounded-xl flex items-center gap-2 border ${response.status < 300 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${response.status < 300 ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`}></div>
                                <span className="text-[10px] font-black uppercase tracking-widest">{response.status} {response.statusText}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 bg-slate-50 border border-slate-100 rounded-[2rem] p-8 font-mono text-[11px] text-slate-500 overflow-auto custom-scrollbar relative">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center h-full gap-4 text-indigo-600">
                                <Zap className="w-8 h-8 animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Synchronizing Gateway...</span>
                            </div>
                        ) : response ? (
                            <pre className="whitespace-pre-wrap">{JSON.stringify(response.data, null, 2)}</pre>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-300">
                                <Wand2 className="w-10 h-10 opacity-10" />
                                <p className="text-[10px] font-black uppercase tracking-widest italic">Waiting for execution input...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InteropTesting;
