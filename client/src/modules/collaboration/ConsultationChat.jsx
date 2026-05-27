import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Mic, Smile, Phone, Video, Search, Settings, Stethoscope, WifiOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import MainLayout from '../../components/layout/MainLayout';
import { ClinicalResponse } from './ClinicalAIComponents';

const ConsultationChat = () => {
    const { user } = useAuth();
    const [sessions, setSessions] = useState({
        cardiology: { sessionId: null, messages: [] },
        neurology: { sessionId: null, messages: [] },
        internal_medicine: { sessionId: null, messages: [] },
        pharmacology: { sessionId: null, messages: [] }
    });
    const [activeSpecialist, setActiveSpecialist] = useState("cardiology");
    const [specialists, setSpecialists] = useState([]);
    const [input, setInput] = useState('');
    const [isAILoading, setIsAILoading] = useState(false);
    const [isSystemOffline, setIsSystemOffline] = useState(false);
    const scrollRef = useRef(null);

    const checkHealth = async () => {
        try {
            await fetch('http://localhost:5000/api/ai/health');
            setIsSystemOffline(false);
        } catch {
            setIsSystemOffline(true);
        }
    };

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/clinical/specialists');
                const data = await res.json();
                if (data.success) setSpecialists(data.specialists);
            } catch (err) { /* Silent fail to avoid console noise */ }
            await checkHealth();
        };
        loadInitialData();
        const interval = setInterval(checkHealth, 10000);
        const saved = localStorage.getItem(`medisync_sessions_${user?.id || 'guest'}`);
        if (saved) setSessions(JSON.parse(saved));
        return () => clearInterval(interval);
    }, [user]);

    useEffect(() => {
        localStorage.setItem(`medisync_sessions_${user?.id || 'guest'}`, JSON.stringify(sessions));
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [sessions]);

    const handleSend = async () => {
        if (!input.trim() || isAILoading || isSystemOffline) return;

        const currentActive = activeSpecialist;
        const currentSession = sessions[currentActive];
        const currentInput = input;
        setInput('');

        const userMsg = { id: Date.now(), senderId: user?.id || 'me', text: currentInput, timestamp: new Date().toISOString() };
        setSessions(prev => ({
            ...prev,
            [currentActive]: { ...prev[currentActive], messages: [...prev[currentActive].messages, userMsg] }
        }));

        setIsAILoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/clinical/message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user?.id || 'guest',
                    specialistId: currentActive,
                    sessionId: currentSession.sessionId,
                    message: currentInput
                })
            });

            const data = await response.json();
            if (data.success) {
                setSessions(prev => ({
                    ...prev,
                    [currentActive]: {
                        ...prev[currentActive],
                        sessionId: data.sessionId,
                        messages: [...prev[currentActive].messages, {
                            ...data,
                            id: Date.now() + 1,
                            isAI: true,
                            timestamp: new Date().toISOString()
                        }]
                    }
                }));
            } else {
                alert(`Error: ${data.error || 'System fault'}`);
            }
        } catch (err) {
            alert("Clinical engine unreachable. Please check connection.");
        } finally {
            setIsAILoading(false);
        }
    };

    const currentDoc = specialists.find(s => s.id === activeSpecialist) || { name: "Specialist", specialty: "Clinical Intelligence", avatar: "" };

    return (
        <MainLayout title="Clinical Collaboration" subtitle="Multi-specialty AI consultation panel with isolated specialist contexts.">
            <div className="flex h-[calc(100vh-16rem)] bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
                <div className="w-80 border-r border-slate-50 flex flex-col bg-slate-50/30">
                    <div className="p-8 border-b border-slate-50">
                        <div className="flex items-center justify-between mb-8"><h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Specialist Registry</h3><Settings className="w-4 h-4 text-slate-300" /></div>
                        <div className="relative search-grid"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input placeholder="FILTER..." className="w-full h-11 pl-11 bg-white border border-slate-200 rounded-2xl text-[10px] font-black outline-none" /></div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        {specialists.map(s => (
                            <div key={s.id} onClick={() => setActiveSpecialist(s.id)} className={`p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all ${activeSpecialist === s.id ? 'bg-white border border-slate-200 shadow-lg ring-1 ring-slate-100' : 'border border-transparent hover:bg-white hover:border-slate-100'}`}>
                                <img src={s.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${s.name}`} alt={s.name} className="w-12 h-12 rounded-xl border bg-slate-50" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-xs font-black text-slate-900 uppercase italic truncate tracking-tight">{s.name}</h4>
                                    <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">{s.specialty}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 flex flex-col bg-white">
                    <div className="h-24 px-10 border-b border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-5">
                            <img src={currentDoc.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${currentDoc.name}`} alt={currentDoc.name} className="w-14 h-14 rounded-2xl border bg-slate-50 shadow-sm" />
                            <div>
                                <h3 className="text-lg font-black italic tracking-tighter uppercase leading-none mb-2">{currentDoc.name}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] font-black text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full uppercase tracking-widest">{currentDoc.specialty}</span>
                                    {isSystemOffline && <span className="text-[9px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full uppercase tracking-tighter italic">Offline</span>}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-500 transition-colors"><Phone className="w-5 h-5" /></button>
                            <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-500 transition-colors"><Video className="w-5 h-5" /></button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-12 space-y-10 bg-slate-50/10">
                        {sessions[activeSpecialist].messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-6 ${msg.isAI ? '' : 'flex-row-reverse'} animate-in fade-in slide-in-from-bottom-2`}>
                                {msg.isAI ? (
                                    <div className="p-4 rounded-[2.5rem] bg-indigo-50/40 border border-indigo-100/50 backdrop-blur-sm shadow-sm max-w-[85%]">
                                        <ClinicalResponse data={msg} />
                                    </div>
                                ) : (
                                    <div className={`p-6 rounded-[2.5rem] shadow-xl ${msg.senderId === (user?.id || 'me') ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'} max-w-[70%]`}>
                                        <p className="text-base font-medium leading-relaxed">{msg.text}</p>
                                        <span className="text-[9px] font-bold uppercase opacity-30 mt-3 block">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                        {isAILoading && (
                            <div className="flex gap-6 animate-pulse">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><Stethoscope className="w-5 h-5 text-blue-400 animate-spin" /></div>
                                <div className="p-8 rounded-[2rem] bg-blue-50/30 border border-blue-100 shadow-sm flex items-center gap-3">
                                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                                    <span className="text-xs font-black text-blue-600 uppercase italic opacity-60 italic tracking-widest">{currentDoc.name} is synthesizing...</span>
                                </div>
                            </div>
                        )}
                        <div ref={scrollRef} />
                    </div>

                    <div className="p-10 bg-white border-t border-slate-50">
                        {isSystemOffline ? (
                            <div className="h-16 flex items-center justify-center gap-3 bg-rose-50 border border-rose-100 rounded-[2rem] text-rose-500 font-bold uppercase text-xs tracking-[0.2em] animate-pulse">
                                <WifiOff className="w-5 h-5" /> Clinical AI engine offline
                            </div>
                        ) : (
                            <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 p-3 rounded-[2rem] focus-within:bg-white focus-within:ring-4 focus-within:ring-slate-100 transition-all shadow-sm">
                                <button className="p-3 text-slate-300 hover:text-slate-500"><Paperclip className="w-5 h-5" /></button>
                                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder={`QUERY ${currentDoc.name.toUpperCase()}...`} className="flex-1 bg-transparent border-none text-base font-bold focus:outline-none text-slate-900 px-3 uppercase placeholder:text-slate-300" />
                                {input.trim() ? (
                                    <button onClick={handleSend} disabled={isAILoading} className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"><Send className="w-5 h-5" /></button>
                                ) : (
                                    <div className="flex gap-2"><button className="p-3 text-slate-300"><Mic className="w-5 h-5" /></button></div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const HeaderAction = ({ icon }) => <button className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all border shadow-sm text-indigo-600 bg-indigo-50/50 hover:bg-indigo-600 hover:text-white border-indigo-100">{icon}</button>;

export default ConsultationChat;
