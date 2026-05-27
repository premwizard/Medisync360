import React, { useState, useEffect, useRef } from 'react';
import HologramViewer from './HologramViewer';
import { PlayCircle, PauseCircle, Volume2, VolumeX, Clock, CheckCircle, AlertTriangle, ChevronRight, ChevronLeft, RotateCcw, BookOpen } from 'lucide-react';
import { apiFetch } from '../../services/api';

const SurgicalTutorPro = () => {
    const [tutorialData, setTutorialData] = useState(null);
    const [currentPhase, setCurrentPhase] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [voiceEnabled, setVoiceEnabled] = useState(true);
    const [stepTimer, setStepTimer] = useState(0);
    const [stepDuration, setStepDuration] = useState(30); // seconds
    const [isStepComplete, setIsStepComplete] = useState(false);
    const timerRef = useRef(null);
    const speechSynth = useRef(window.speechSynthesis);

    // Hotspot mapping for steps (assuming steps correspond to hotspots)
    const hotspotMapping = ["Aorta", "Left Ventricle", "Right Atrium", "Pulmonary Artery"];

    useEffect(() => {
        fetchTutorial();
    }, []);

    useEffect(() => {
        if (isPlaying && !isStepComplete) {
            timerRef.current = setInterval(() => {
                setStepTimer(prev => {
                    if (prev >= stepDuration) {
                        setIsStepComplete(true);
                        clearInterval(timerRef.current);
                        return stepDuration;
                    }
                    return prev + 1;
                });
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }

        return () => clearInterval(timerRef.current);
    }, [isPlaying, isStepComplete, stepDuration]);

    const fetchTutorial = async () => {
        try {
            const response = await apiFetch('/holocare/tutorial', {
                method: 'POST',
                body: JSON.stringify({
                    topic: "Coronary Artery Bypass Graft",
                    surgeonLevel: "Resident",
                    mode: "Detailed",
                    patientDetails: { age: 65, comorbidities: ["Hypertension", "Diabetes"] }
                })
            });
            setTutorialData(response);
        } catch (error) {
            console.error('Failed to fetch tutorial:', error);
            // Fallback data
            setTutorialData({
                phases: [
                    {
                        name: "Preparation",
                        steps: [
                            {
                                title: "Patient Positioning",
                                description: "Position patient supine with arms extended.",
                                critical_point: "Ensure proper padding of pressure points.",
                                tools: "Operating table, padding materials",
                                visual_cue: "Patient aligned with sternal notch at table break",
                                danger_zone: "Brachial plexus, ulnar nerves"
                            },
                            {
                                title: "Incision Planning",
                                description: "Mark median sternotomy incision from suprasternal notch to xiphoid.",
                                critical_point: "Incision must be perfectly midline.",
                                tools: "Surgical marker, ruler",
                                visual_cue: "Sternal landmarks clearly visible",
                                danger_zone: "Innominate vein, aortic arch"
                            }
                        ]
                    }
                ]
            });
        }
    };

    const speak = (text) => {
        if (voiceEnabled && speechSynth.current) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            speechSynth.current.speak(utterance);
        }
    };

    const nextStep = () => {
        if (!tutorialData) return;

        const phase = tutorialData.phases[currentPhase];
        if (currentStep < phase.steps.length - 1) {
            setCurrentStep(currentStep + 1);
            setStepTimer(0);
            setIsStepComplete(false);
            speak(`Step ${currentStep + 2}: ${phase.steps[currentStep + 1].title}`);
        } else if (currentPhase < tutorialData.phases.length - 1) {
            setCurrentPhase(currentPhase + 1);
            setCurrentStep(0);
            setStepTimer(0);
            setIsStepComplete(false);
            speak(`Phase ${currentPhase + 2}: ${tutorialData.phases[currentPhase + 1].name}`);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
            setStepTimer(0);
            setIsStepComplete(false);
        } else if (currentPhase > 0) {
            setCurrentPhase(currentPhase - 1);
            const prevPhase = tutorialData.phases[currentPhase - 1];
            setCurrentStep(prevPhase.steps.length - 1);
            setStepTimer(0);
            setIsStepComplete(false);
        }
    };

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
        if (!isPlaying) {
            speak(`Step ${currentStep + 1}: ${tutorialData.phases[currentPhase].steps[currentStep].title}`);
        }
    };

    const resetStep = () => {
        setStepTimer(0);
        setIsStepComplete(false);
    };

    if (!tutorialData) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-14rem)]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading surgical tutorial...</p>
                </div>
            </div>
        );
    }

    const currentPhaseData = tutorialData.phases[currentPhase];
    const currentStepData = currentPhaseData.steps[currentStep];
    const progress = ((currentPhase * currentPhaseData.steps.length + currentStep + (isStepComplete ? 1 : 0)) / 
                     tutorialData.phases.reduce((acc, p) => acc + p.steps.length, 0)) * 100;

    // Determine if current step is critical (increases heart rate)
    const isCriticalStep = currentStepData.critical_point && currentStepData.critical_point.includes("Critical");
    const beatMultiplier = isCriticalStep ? 2 : 1;

    // Highlight hotspot based on step
    const highlightedHotspot = hotspotMapping[currentStep % hotspotMapping.length];

    return (
        <div className="flex h-[calc(100vh-14rem)] gap-6 animate-fade">
            {/* Left Panel: HologramViewer */}
            <div className="flex-1">
                <HologramViewer
                    highlightedHotspot={highlightedHotspot}
                    beatMultiplier={beatMultiplier}
                />
            </div>

            {/* Right Panel: Tutorial Steps */}
            <div className="w-96 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">
                            Surgical Tutor Pro
                        </h2>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setVoiceEnabled(!voiceEnabled)}
                                className={`p-2 rounded-xl ${voiceEnabled ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}
                            >
                                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <span>Progress</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                            <div
                                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Phase Info */}
                <div className="p-6 border-b border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                            Phase {currentPhase + 1} of {tutorialData.phases.length}
                        </span>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            Step {currentStep + 1} of {currentPhaseData.steps.length}
                        </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">
                        {currentPhaseData.name}
                    </h3>
                </div>

                {/* Step Content */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    <div>
                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-3">
                            {currentStepData.title}
                        </h4>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed mb-4">
                            {currentStepData.description}
                        </p>

                        {/* Critical Point */}
                        {currentStepData.critical_point && (
                            <div className={`p-4 rounded-xl border ${isCriticalStep ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <AlertTriangle className={`w-4 h-4 ${isCriticalStep ? 'text-red-600' : 'text-amber-600'}`} />
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${isCriticalStep ? 'text-red-600' : 'text-amber-600'}`}>
                                        {isCriticalStep ? 'Critical Point' : 'Important Note'}
                                    </span>
                                </div>
                                <p className="text-sm font-bold text-slate-900 italic">
                                    {currentStepData.critical_point}
                                </p>
                            </div>
                        )}

                        {/* Tools */}
                        {currentStepData.tools && (
                            <div className="mt-4 p-3 bg-slate-50 rounded-xl">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">
                                    Required Tools
                                </span>
                                <p className="text-sm font-medium text-slate-700">
                                    {currentStepData.tools}
                                </p>
                            </div>
                        )}

                        {/* Visual Cue */}
                        {currentStepData.visual_cue && (
                            <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-1">
                                    Visual Cue
                                </span>
                                <p className="text-sm font-medium text-blue-900">
                                    {currentStepData.visual_cue}
                                </p>
                            </div>
                        )}

                        {/* Danger Zone */}
                        {currentStepData.danger_zone && (
                            <div className="mt-4 p-3 bg-red-50 rounded-xl">
                                <span className="text-[10px] font-black text-red-600 uppercase tracking-widest block mb-1">
                                    Danger Zone
                                </span>
                                <p className="text-sm font-medium text-red-900">
                                    {currentStepData.danger_zone}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Controls */}
                <div className="p-6 border-t border-slate-100 bg-slate-50/50">
                    {/* Timer */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                Step Timer
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-black ${stepTimer >= stepDuration ? 'text-green-600' : 'text-slate-600'}`}>
                                {Math.floor(stepTimer / 60)}:{(stepTimer % 60).toString().padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-black text-slate-400">/ {Math.floor(stepDuration / 60)}:{(stepDuration % 60).toString().padStart(2, '0')}</span>
                        </div>
                    </div>

                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                        <button
                            onClick={prevStep}
                            disabled={currentPhase === 0 && currentStep === 0}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Prev</span>
                        </button>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={resetStep}
                                className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 hover:text-slate-900 transition-all"
                                title="Reset step timer"
                            >
                                <RotateCcw className="w-4 h-4" />
                            </button>

                            <button
                                onClick={togglePlayPause}
                                className={`p-3 rounded-xl transition-all ${isPlaying ? 'bg-red-600 text-white' : 'bg-indigo-600 text-white'}`}
                            >
                                {isPlaying ? <PauseCircle className="w-5 h-5" /> : <PlayCircle className="w-5 h-5" />}
                            </button>
                        </div>

                        <button
                            onClick={nextStep}
                            disabled={!isStepComplete && stepTimer < stepDuration}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <span className="text-[10px] font-black uppercase tracking-widest">
                                {currentStep < currentPhaseData.steps.length - 1 ? 'Next' : 'Next Phase'}
                            </span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Completion Indicator */}
                    {isStepComplete && (
                        <div className="mt-4 flex items-center justify-center gap-2 p-2 bg-green-50 border border-green-200 rounded-xl">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">
                                Step Complete - Ready to Proceed
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SurgicalTutorPro;