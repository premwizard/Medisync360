import React, { useState } from 'react';
import './HoloCare.css';

const HoloCare = () => {
    const [topic, setTopic] = useState("Heart Valve Replacement");
    const [tutorial, setTutorial] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(false);

    const generateTutorial = () => {
        setLoading(true);
        fetch('/api/holocare/tutorial', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ topic })
        })
            .then(res => res.json())
            .then(data => {
                setTutorial(data);
                setCurrentStep(0);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    return (
        <div className="holocare-container">
            {/* Visual Panel (CSS Hologram) */}
            <div className="model-canvas" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <div className="canvas-overlay">
                    <p>MediSync AR Viewer (Lite)</p>
                </div>

                {/* CSS Hologram Effect */}
                <div className="hologram-emitter">
                    <div className="hologram-beam"></div>
                    <div className="hologram-object">
                        <div className="organ-shape heart-shape"></div>
                    </div>
                </div>
                <p className="text-gray-400 mt-8 text-sm">Interactive 3D Model</p>
            </div>

            {/* AI Tutor Sidebar */}
            <div className="tutor-panel">
                <h2 className="text-xl font-bold mb-4 text-blue-800">AI Surgical Tutor</h2>

                {!tutorial ? (
                    <div>
                        <p className="mb-2 text-gray-600">Enter a procedure to generate a holographic training module.</p>
                        <input
                            className="topic-input"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g., Appendectomy"
                        />
                        <button
                            className="action-btn-holo"
                            style={{ width: '100%' }}
                            onClick={generateTutorial}
                            disabled={loading}
                        >
                            {loading ? "Generating Holographic Module..." : "Start Training"}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="tutorial-header">
                            <h3 className="font-bold text-lg">{tutorial.title}</h3>
                            <p className="text-sm text-gray-600">{tutorial.description}</p>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            {tutorial.steps.map((step, idx) => (
                                <div
                                    key={idx}
                                    className={`step-card ${currentStep === idx ? 'active' : ''}`}
                                    onClick={() => setCurrentStep(idx)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <h4 className="font-bold text-sm text-blue-700">Step {step.step_number}: {step.title}</h4>
                                    <p className="text-sm mt-1">{step.instruction}</p>
                                    {currentStep === idx && (
                                        <div className="mt-2 text-xs font-bold text-red-500 bg-red-100 p-1 inline-block rounded">
                                            Focus: {step.visual_focus}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            className="text-sm text-gray-500 underline mt-4 text-center"
                            onClick={() => setTutorial(null)}
                        >
                            End Session
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default HoloCare;
