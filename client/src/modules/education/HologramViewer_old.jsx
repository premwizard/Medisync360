import React, { useState, useEffect, useRef } from 'react';
import { Box, Layers, RotateCcw, ZoomIn, ZoomOut, Eye, EyeOff, Camera, Video, Maximize, AlertCircle, Info, Sparkles, Activity, Target } from 'lucide-react';
import './HologramViewer.css';

const HologramViewer = () => {
    const [rotation, setRotation] = useState({ x: -10, y: 30 });
    const [autoRotationOffset, setAutoRotationOffset] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const [activeLayers, setActiveLayers] = useState({
        skin: false,
        muscle: false,
        skeleton: true,
        organs: true,
        vessels: true
    });
    const [selectedHotspot, setSelectedHotspot] = useState(null);
    const requestRef = useRef();

    const animate = (time) => {
        if (isAutoRotating) {
            setAutoRotationOffset(time / 50);
        }
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [isAutoRotating]);

    const handleMouseMove = (e) => {
        if (e.buttons === 1) {
            setIsAutoRotating(false);
            setRotation(prev => ({
                x: prev.x + e.movementY * 0.5,
                y: prev.y + e.movementX * 0.5
            }));
        }
    };

    const toggleLayer = (layer) => {
        setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-14rem)] bg-[#0f172a] rounded-[2rem] overflow-hidden border border-slate-800 shadow-2xl relative animate-fade">
            {/* 3D Viewport - Absolute Premium Dark */}
            <div
                className="relative flex-1 bg-[radial-gradient(circle_at_center,_#1e293b_0%,_#020617_100%)] overflow-hidden cursor-move perspective-container"
                onMouseMove={handleMouseMove}
                onMouseDown={() => setIsAutoRotating(false)}
            >
                {/* HUD Elements */}
                <div className="absolute top-8 left-8 z-20">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                            <Box className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-sm font-black text-white tracking-[0.2em] uppercase italic">
                                Holo-View <span className="text-indigo-400">v4.0</span>
                            </h2>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Model: CARDIAC_MESH_PRO</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute top-8 right-8 z-20 flex gap-3">
                    <div className="px-4 py-2 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-xl flex items-center gap-3">
                        <Activity className="w-4 h-4 text-emerald-500" />
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Live Telemetry</span>
                    </div>
                    <button className="p-3 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-xl text-slate-400 hover:text-white transition-all">
                        <Maximize className="w-4 h-4" />
                    </button>
                </div>

                {/* Grid Visual */}
                <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none"></div>

                {/* Hologram Object */}
                <div
                    className="absolute inset-0 flex items-center justify-center preserve-3d transition-transform duration-100 ease-out"
                    style={{
                        transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y + autoRotationOffset}deg) scale(${zoom})`
                    }}
                >
                    <div className="relative w-80 h-80 transform-style-3d hologram-effect flex items-center justify-center">
                        {/* Core */}
                        {activeLayers.organs && (
                            <div className="absolute w-56 h-56 bg-red-600/20 rounded-full blur-[40px] animate-pulse shadow-[0_0_100px_rgba(220,38,38,0.3)] border-2 border-red-500/10"></div>
                        )}

                        {/* Skeletal Frame Simulation */}
                        {activeLayers.skeleton && (
                            <div className="absolute w-72 h-72 border border-slate-500/20 rounded-[3rem] transform rotate-45"></div>
                        )}

                        {/* Vascular Overlay */}
                        {activeLayers.vessels && (
                            <div className="absolute -inset-8 border border-indigo-500/30 rounded-full border-dashed animate-spin-slow"></div>
                        )}

                        {/* Interactive Data Nodes */}
                        <div
                            className="absolute top-1/4 right-1/4 w-4 h-4 bg-indigo-400 rounded-full hover:scale-150 cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.5)] flex items-center justify-center group"
                            onClick={() => setSelectedHotspot("Superior Vena Cava")}
                        >
                            <div className="absolute inset-0 rounded-full animate-ping bg-indigo-400"></div>
                        </div>
                        <div
                            className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-emerald-400 rounded-full hover:scale-150 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center justify-center group"
                            onClick={() => setSelectedHotspot("Ventricular Apex")}
                        >
                            <div className="absolute inset-0 rounded-full animate-ping bg-emerald-400"></div>
                        </div>

                        <div className="text-[10px] font-black text-indigo-400/50 uppercase tracking-[0.5em] transform -translate-z-20">Anatomical Matrix</div>
                    </div>
                </div>

                {/* Bottom View Controls */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 bg-slate-900/40 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border border-white/10 shadow-2xl">
                    <div className="flex items-center gap-4 border-r border-white/10 pr-6">
                        <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="p-2 text-slate-400 hover:text-white transition-colors hover:bg-white/5 rounded-xl">
                            <ZoomOut className="w-5 h-5" />
                        </button>
                        <span className="text-xs font-black text-white w-12 text-center uppercase tracking-tighter">{(zoom * 100).toFixed(0)}%</span>
                        <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-2 text-slate-400 hover:text-white transition-colors hover:bg-white/5 rounded-xl">
                            <ZoomIn className="w-5 h-5" />
                        </button>
                    </div>
                    <button
                        onClick={() => setIsAutoRotating(!isAutoRotating)}
                        className={`flex items-center gap-3 px-5 py-2 rounded-xl transition-all ${isAutoRotating ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <RotateCcw className={`w-4 h-4 ${isAutoRotating ? 'animate-spin-slow' : ''}`} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Auto-Rotate</span>
                    </button>
                </div>

                {/* Selection Details */}
                {selectedHotspot && (
                    <div className="absolute bottom-12 right-12 w-80 bg-slate-900/80 backdrop-blur-2xl border border-indigo-500/30 p-8 rounded-[2rem] shadow-2xl animate-fade-in">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                                    <Target className="w-3 h-3 text-white" />
                                </div>
                                <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest leading-none">Anatomical Marker</h3>
                            </div>
                            <button onClick={() => setSelectedHotspot(null)} className="text-slate-500 hover:text-white"><EyeOff className="w-4 h-4" /></button>
                        </div>
                        <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-4">{selectedHotspot}</h4>
                        <p className="text-xs font-medium text-slate-400 leading-relaxed mb-6">
                            Primary inflow channel for systemic deoxygenated blood. Essential for pulmonary circulation loop integrity.
                        </p>
                        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Protocol Warning: High Sensitivity</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Premium Sidebar - Control Panel */}
            <div className="w-full lg:w-96 bg-slate-900/50 backdrop-blur-xl border-l border-slate-800 p-10 flex flex-col gap-10">
                <div className="space-y-6">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3">
                        <Layers className="w-4 h-4 text-indigo-400" /> Layer Governance
                    </h3>
                    <div className="grid gap-3">
                        {Object.keys(activeLayers).map(layer => (
                            <button
                                key={layer}
                                onClick={() => toggleLayer(layer)}
                                className={`flex items-center justify-between p-4 rounded-2xl transition-all border ${activeLayers[layer] ? 'bg-white/5 border-indigo-500/30 text-white' : 'border-transparent text-slate-500 hover:bg-white/5'}`}
                            >
                                <span className="text-[11px] font-black uppercase tracking-tight capitalize">{layer} Layer</span>
                                <div className={`w-10 h-6 rounded-full transition-all relative ${activeLayers[layer] ? 'bg-indigo-600' : 'bg-slate-800'}`}>
                                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${activeLayers[layer] ? 'left-5' : 'left-1'}`}></div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Protocol Actions</h3>
                    <button className="w-full py-4 bg-white/5 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                        <Camera className="w-4 h-4" /> Capture Synthesis
                    </button>
                    <button className="w-full py-4 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                        <Video className="w-4 h-4" /> Start Telemetry Log
                    </button>
                </div>

                <div className="mt-auto card bg-slate-800/20 border-slate-700/50 p-6 flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">AI Insight</p>
                        <p className="text-[10px] font-medium text-slate-500 leading-relaxed italic">"Dynamic mesh shows 4% higher vascular density than standard cardiac model A-12."</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HologramViewer;
