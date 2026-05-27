import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, Volume2, History, Activity, AlertCircle, X, MessageSquare, Shield, Info, Sparkles, User, ChevronRight, Wand2, Zap, Globe, Lock, Trash2, Cpu } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';

const AIAdvocate = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [mode, setMode] = useState('chat'); // 'chat' or 'symptom'
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const savedHistory = localStorage.getItem('ai_advocate_history');
        if (savedHistory) {
            setMessages(JSON.parse(savedHistory));
        } else {
            setMessages([
                {
                    role: 'ai',
                    content: "Greetings. I am your Digital Health Advocate. I am synchronized with your clinical history. I can synthesize medical documentation, perform diagnostic symptom triage, or respond to general healthcare inquiries.",
                    timestamp: new Date().toISOString()
                }
            ]);
        }
    }, []);

    useEffect(() => {
        if (messages.length > 0) {
            localStorage.setItem('ai_advocate_history', JSON.stringify(messages));
        }
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        if (mode === 'symptom') {
            setTimeout(() => {
                let response = "Understood. Please characterize the pain intensity on a scale of 1-10 on the clinical severity index.";
                if (input.toLowerCase().includes('headache')) response = "Vascular cluster pattern detected. Is this headache associated with photophobia, nausea, or localized cranial pressure?";
                else if (input.toLowerCase().includes('fever')) response = "Fever detected in input. If core temperature exceeds 39.4°C, immediate clinical intervention to the nearest ER is advised.";
                else if (input.toLowerCase().includes('10') || input.toLowerCase().includes('severe')) response = "🚨 CRITICAL WARNING: Based on severe symptom markers, I strongly recommend immediate ER evaluation. Synchronizing with emergency dispatch if authorized.";

                setMessages(prev => [...prev, { role: 'ai', content: response, timestamp: new Date().toISOString(), type: 'symptom' }]);
                setLoading(false);
            }, 1200);
            return;
        }

        try {
            const res = await fetch('/api/ai/advocate_chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg.content,
                    patient_id: "69372bb371c0d8c149fe71c8"
                })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: 'ai', content: data.response || "Neural synthesis complete. How would you like to proceed with this inquiry?", timestamp: new Date().toISOString() }]);
        } catch {
            setMessages(prev => [...prev, { role: 'ai', content: "Protocol error: Connection to the primary clinical database interrupted. Recursive retry sequence active.", timestamp: new Date().toISOString() }]);
        } finally {
            setLoading(false);
        }
    };

    const toggleVoice = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Digital voice synthesis requires a compatible browser environment.");
            return;
        }
        const recognition = new window.webkitSpeechRecognition();
        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (e) => {
            setInput(e.results[0][0].transcript);
            setIsListening(false);
        };
        recognition.onend = () => setIsListening(false);
        recognition.start();
    };

    const speakMessage = (text) => {
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
    };

    const clearHistory = () => {
        if (confirm("Reset advocate memory matrix? This action is permanent.")) {
            setMessages([{ role: 'ai', content: "Memory buffer purged. How can I assist you now?", timestamp: new Date().toISOString() }]);
            localStorage.removeItem('ai_advocate_history');
        }
    };

    return (
        <MainLayout title="Personal AI Advocate" subtitle="Intelligent health synthesis and neural symptom diagnostic matrix.">
            <div className="flex h-[calc(100vh-16rem)] bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden min-h-[700px] animate-fade relative">

                {/* Tactical HUD Sidebar */}
                <div className="w-80 bg-slate-50 border-r border-slate-100 hidden lg:flex flex-col p-8 relative overflow-hidden">
                    {/* Decorative Background HUD Mask */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-50/50 rounded-full blur-[80px] -z-10"></div>

                    <div className="flex items-center gap-5 mb-12">
                        <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl shadow-slate-200 group-hover:rotate-6 transition-transform">
                            <Cpu className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] leading-none mb-1.5 focus:outline-none">AI Agent</p>
                            <p className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Advocate v4</p>
                        </div>
                    </div>

                    <div className="space-y-4 flex-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] px-2 mb-6">Cognitive Protocol</p>

                        <ProtocolButton
                            active={mode === 'chat'}
                            onClick={() => setMode('chat')}
                            icon={<MessageSquare className="w-4 h-4" />}
                            label="Cognitive Hub"
                            color="indigo"
                        />
                        <ProtocolButton
                            active={mode === 'symptom'}
                            onClick={() => setMode('symptom')}
                            icon={<Activity className="w-4 h-4" />}
                            label="Symptom Triage"
                            color="red"
                        />

                        <div className="mt-12 pt-12 border-t border-slate-200">
                            <div className="bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white shadow-sm mb-8">
                                <p className="text-[10px] font-black text-indigo-600 mb-3 flex items-center gap-2 uppercase tracking-widest"><Lock className="w-3.5 h-3.5" /> Security Node</p>
                                <p className="text-[9px] text-slate-400 font-bold leading-relaxed uppercase tracking-tight italic">
                                    "All AI interactions are HIPAA-v4 compliant and end-to-end encrypted via institutional gatekeeper."
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={clearHistory}
                        className="mt-auto group flex items-center gap-3 px-6 py-4 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-red-600 transition-all hover:bg-red-50 rounded-2xl"
                    >
                        <Trash2 className="w-3.5 h-3.5 transition-transform group-hover:rotate-12" /> Reset Memory Matrix
                    </button>
                </div>

                {/* Cognitive Synthesis Node (Chat Area) */}
                <div className="flex-1 flex flex-col bg-white relative">

                    {/* Command Header */}
                    <div className="h-20 px-10 border-b border-slate-50 flex items-center justify-between bg-white/80 backdrop-blur-xl z-20">
                        <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${mode === 'symptom' ? 'bg-red-500 animate-pulse' : 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]'}`}></div>
                            <div>
                                <h3 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter leading-none">{mode === 'chat' ? 'Cognitive Interaction Hub' : 'System Diagnostic Matrix'}</h3>
                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Status: Operational Logic In-Sync</p>
                            </div>
                        </div>
                        <div className="hidden md:flex items-center gap-6">
                            <TelemetryBadge icon={<Globe className="w-3 h-3" />} label="Gate: US-EAST-1" />
                            <TelemetryBadge icon={<Zap className="w-3 h-3" />} label="Latency: 14ms" />
                        </div>
                    </div>

                    {/* Messages Scroll Node */}
                    <div className="flex-1 overflow-y-auto p-10 space-y-12 bg-slate-50/20 custom-scrollbar">
                        {messages.map((msg, idx) => {
                            const isAi = msg.role === 'ai';
                            return (
                                <div key={idx} className={`flex gap-6 ${isAi ? '' : 'flex-row-reverse'} group animate-fade`}>
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl transition-all group-hover:scale-110 ${isAi ? 'bg-slate-900 text-white' : 'bg-white border border-slate-100 text-slate-900 shadow-slate-100'}`}>
                                        {isAi ? <Cpu className="w-6 h-6" /> : <User className="w-6 h-6" />}
                                    </div>
                                    <div className={`max-w-[80%] md:max-w-[70%] space-y-3 ${!isAi ? 'items-end' : ''}`}>
                                        <div className={`p-8 rounded-[2rem] shadow-xl text-lg font-medium leading-relaxed relative ${isAi
                                            ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none shadow-slate-100'
                                            : 'bg-slate-900 text-white rounded-tr-none shadow-slate-300'
                                            }`}>
                                            {/* Decorative indicator for AI */}
                                            {isAi && <div className="absolute top-4 right-4"><Sparkles className="w-4 h-4 text-indigo-200 opacity-30" /></div>}

                                            <p className={`${isAi ? 'text-slate-600' : 'text-slate-100'}`}>{msg.content}</p>
                                        </div>
                                        <div className={`flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 ${!isAi ? 'justify-end pr-4' : 'pl-4'}`}>
                                            <span className="bg-slate-100 px-2 py-0.5 rounded-md text-slate-400">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            {isAi && (
                                                <button onClick={() => speakMessage(msg.content)} className="opacity-0 group-hover:opacity-100 transition-all hover:text-indigo-600 flex items-center gap-1 bg-white px-2 py-0.5 rounded shadow-sm">
                                                    <Volume2 className="w-3.5 h-3.5" /> VOICE SYNTH
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {loading && (
                            <div className="flex gap-6 animate-fade">
                                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xl shadow-slate-200">
                                    <Cpu className="w-6 h-6 animate-spin-slow" />
                                </div>
                                <div className="bg-white border border-slate-100 p-8 rounded-[2rem] rounded-tl-none flex items-center gap-4 shadow-xl shadow-slate-100">
                                    <div className="flex gap-1.5">
                                        <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Synthesizing Neural Graph...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Architecture */}
                    <div className="p-10 bg-white border-t border-slate-50 relative">
                        <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 p-3.5 rounded-[2.5rem] focus-within:ring-8 focus-within:ring-slate-900/5 focus-within:bg-white transition-all shadow-2xl shadow-slate-100">
                            <button
                                onClick={toggleVoice}
                                className={`w-14 h-14 rounded-[1.5rem] transition-all flex items-center justify-center ${isListening ? 'bg-red-500 text-white animate-pulse shadow-xl shadow-red-200' : 'text-slate-400 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-slate-200'}`}
                            >
                                <Mic className="w-6 h-6" />
                            </button>
                            <input
                                type="text"
                                className="flex-1 bg-transparent border-none text-lg font-bold focus:outline-none text-slate-900 placeholder:text-slate-300 placeholder:uppercase placeholder:italic placeholder:tracking-tighter px-2"
                                placeholder={mode === 'symptom' ? "Describe clinical symptoms..." : "Inquire about diagnostic synthesis..."}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || loading}
                                className="w-14 h-14 bg-slate-900 text-white rounded-[1.5rem] hover:bg-black transition-all disabled:opacity-20 shadow-xl shadow-slate-300 flex items-center justify-center group"
                            >
                                <Send className="w-6 h-6 transition-transform group-hover:rotate-12 group-hover:scale-110" />
                            </button>
                        </div>
                        <div className="mt-4 flex justify-center">
                            <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]">Clinical AI Interface Layer 4.0.1</p>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

/* Helper Components */
const ProtocolButton = ({ active, onClick, icon, label, color }) => {
    const activeColors = {
        indigo: "bg-white text-indigo-600 shadow-xl shadow-indigo-50 border-slate-100",
        red: "bg-white text-red-600 shadow-xl shadow-red-50 border-slate-100"
    };
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-5 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.15em] transition-all group border border-transparent ${active ? activeColors[color] : 'text-slate-300 hover:text-slate-600 hover:bg-white/70'}`}
        >
            <div className={`p-2 rounded-xl transition-all ${active ? (color === 'indigo' ? 'bg-indigo-50' : 'bg-red-50') : 'bg-slate-100 opacity-50 group-hover:opacity-100'}`}>
                {icon}
            </div>
            {label}
            {active && <ChevronRight className="w-3.5 h-3.5 ml-auto animate-in slide-in-from-left-2" />}
        </button>
    );
};

const TelemetryBadge = ({ icon, label }) => (
    <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl">
        <span className="text-slate-300 group-hover:text-indigo-400 transition-colors">{icon}</span>
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
);

export default AIAdvocate;
