import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Sparkles, Hexagon, Network, Cpu, Leaf, Eye, Users } from 'lucide-react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white w-full overflow-x-hidden text-slate-900 selection:bg-blue-600 selection:text-white">
            {/* TAILWIND TEST - border-slate-200 utility class test */}
            <div className="fixed top-20 left-4 p-4 bg-green-100 border border-slate-200 rounded-lg text-green-800 text-sm font-semibold z-40">
                ✓ Tailwind utility class border-slate-200 is working!
            </div>
            <Navbar />

            <main>
                {/* Hero Section - Elite SaaS Aesthetic */}
                <section className="relative pt-48 pb-32 overflow-hidden bg-slate-50">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.05)_0%,transparent_50%)]" />
                        <div className="absolute inset-y-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:100px_100px]" />
                    </div>

                    <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 border border-slate-200 shadow-sm mb-12 animate-fade">
                            <Sparkles className="w-4 h-4" /> Gemini 2.0 Pro High-Fidelity Engine
                        </div>
                        <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter mb-10 leading-[0.85] uppercase italic">
                            Clinical Ops <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Reimagined</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-500 mb-14 leading-relaxed max-w-2xl mx-auto font-medium">
                            The intelligent operating system for elite healthcare. Predict mortality risks, optimize global workforce flows, and deliver high-precision care with unified AI.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link to="/register" className="btn-primary py-5 px-12 text-sm shadow-2xl shadow-blue-200">
                                Deploy Environment <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link to="/login" className="flex items-center justify-center gap-2 bg-white text-slate-900 border border-slate-200 px-12 py-5 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
                                System Console
                            </Link>
                        </div>

                        {/* Visual Mock / Abstract Element */}
                        <div className="mt-32 relative max-w-5xl mx-auto">
                            <div className="absolute inset-0 bg-blue-600/10 blur-[150px] -z-10 rounded-full" />
                            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden p-2 aspect-[16/9]">
                                <div className="bg-slate-50 rounded-[1.5rem] w-full h-full border border-slate-100 flex items-center justify-center relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-emerald-50/50"></div>
                                    <Activity className="w-24 h-24 text-slate-200 animate-pulse relative z-10" />
                                    <div className="absolute bottom-8 right-8 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade [animation-delay:500ms]">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">Diagnostic Node Active</span>
                                    </div>
                                    <div className="absolute top-8 left-8 bg-white border border-slate-200 p-4 rounded-2xl shadow-xl animate-fade [animation-delay:800ms]">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Mortality Risk</p>
                                        <p className="text-2xl font-black text-blue-600 tracking-tighter">0.04%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* KPI Mirror */}
                <section className="bg-white py-16 border-y border-slate-100">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
                        <StatItem label="Active Nodes" value="2.4k+" num="01" />
                        <StatItem label="AI Inference" value="34ms" num="02" />
                        <StatItem label="Risk Correctness" value="99.4%" num="03" />
                        <StatItem label="SLA Commitment" value="99.99%" num="04" />
                    </div>
                </section>

                {/* Intelligence Stack */}
                <section id="features" className="py-32 bg-white">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-slate-100 pb-12">
                            <div className="max-w-2xl">
                                <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Core Architecture</h2>
                                <h3 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">The Intelligence Stack</h3>
                            </div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest max-w-[200px] text-right">Unified clinical data pipeline</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard
                                icon={<Users className="w-6 h-6" />}
                                title="Clinician Hub"
                                desc="Hyper-responsive patient timeline with AI-driven conflict detection and history synthesis."
                            />
                            <FeatureCard
                                icon={<Network className="w-6 h-6" />}
                                title="Interop Engine"
                                desc="Automatic FHIR R4 standardizing of legacy clinical logs through proprietary LLM translation."
                            />
                            <FeatureCard
                                icon={<Activity className="w-6 h-6" />}
                                title="Surgical AI+"
                                desc="High-fidelity mortality prediction and perioperative risk stratification for precise outcome engineering."
                            />
                            <FeatureCard
                                icon={<Cpu className="w-6 h-6" />}
                                title="Workforce Grid"
                                desc="Algorithmic resource balancing and shift marketplace for optimal facility utilization."
                            />
                            <FeatureCard
                                icon={<Leaf className="w-6 h-6" />}
                                title="Eco-Sustain"
                                desc="Real-time clinical waste classification and carbon telemetry for institutional sustainability."
                            />
                            <FeatureCard
                                icon={<Eye className="w-6 h-6" />}
                                title="HoloCare Hub"
                                desc="Immersive spatial training with 3D anatomical projections and AI-guided simulation."
                            />
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-32 bg-slate-50">
                    <div className="max-w-6xl mx-auto px-6">
                        <div className="bg-slate-900 rounded-[3rem] p-16 md:p-24 relative overflow-hidden text-center shadow-3xl">
                            <div className="absolute inset-0 opacity-10">
                                <Activity className="absolute -top-12 -left-12 w-64 h-64 text-white rotate-12" />
                                <Hexagon className="absolute -bottom-24 -right-24 w-96 h-96 text-blue-600 -rotate-12" />
                            </div>
                            <div className="relative z-10">
                                <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic mb-8">Elicit Precision. <br />Deploy Excellence.</h2>
                                <p className="text-slate-400 text-lg md:text-xl font-medium mb-12 max-w-2xl mx-auto">Join the institutions defining the next century of medical infrastructure.</p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4">
                                    <Link to="/register" className="btn-primary py-5 px-12 bg-blue-600 hover:bg-blue-700">Initialize Enterprise Node</Link>
                                    <Link to="/login" className="flex items-center justify-center px-12 py-5 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all">Schedule Synthesis</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

const StatItem = ({ label, value, num }) => (
    <div className="text-center md:text-left group">
        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center justify-center md:justify-start gap-2">
            <span className="opacity-20">{num}</span> {label}
        </p>
        <p className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase group-hover:scale-105 transition-transform">{value}</p>
    </div>
);

const FeatureCard = ({ icon, title, desc }) => (
    <div className="card group hover:border-blue-600/30 transition-all p-10 cursor-default bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-blue-200/50">
        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm mb-10">
            {icon}
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic">{title}</h3>
        <p className="text-slate-500 text-sm font-medium leading-relaxed">{desc}</p>
        <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-blue-600 transition-all">
            Explore Protocol <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
        </div>
    </div>
);

export default LandingPage;
