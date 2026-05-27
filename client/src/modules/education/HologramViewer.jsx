import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Layers, RotateCcw, ZoomIn, ZoomOut, Eye, EyeOff, Camera, Video, Maximize, AlertCircle, Info, Sparkles, Activity, Target, Play, Pause } from 'lucide-react';
import './HologramViewer.css';

const hotspots = [
    {
        name: 'Aorta',
        position: new THREE.Vector3(0.2, 1.8, 0),
        description: 'Main artery carrying oxygenated blood from heart',
    },
    {
        name: 'Left Ventricle',
        position: new THREE.Vector3(-0.5, -0.3, 0.8),
        description: 'Primary pumping chamber, drives systemic circulation',
    },
    {
        name: 'Right Atrium',
        position: new THREE.Vector3(0.8, 0.2, 0),
        description: 'Receives deoxygenated blood from superior vena cava',
    },
    {
        name: 'Pulmonary Artery',
        position: new THREE.Vector3(-0.3, 1.5, 0),
        description: 'Carries deoxygenated blood to lungs for oxygenation',
    }
];

const hotspotData = {
    Aorta: {
        description: 'Primary outflow vessel carrying oxygenated blood from the left ventricle to systemic circulation.',
        warning: 'Critical pressure vessel - monitor for aneurysms',
    },
    'Left Ventricle': {
        description: 'Main pumping chamber responsible for systemic circulation. Thickest heart muscle.',
        warning: 'High workload chamber - assess ejection fraction',
    },
    'Right Atrium': {
        description: 'Receives deoxygenated blood from systemic veins via superior/inferior vena cava.',
        warning: 'Thin-walled chamber - monitor for atrial fibrillation',
    },
    'Pulmonary Artery': {
        description: 'Carries deoxygenated blood from right ventricle to lungs for oxygenation.',
        warning: 'Low-pressure vessel - check for pulmonary hypertension',
    },
};

const HologramViewer = () => {
    const mountRef = useRef(null);
    const videoRef = useRef(null);
    const threeRef = useRef({});

    const [activeLayers, setActiveLayers] = useState({
        skin: false,
        muscle: false,
        skeleton: true,
        organs: true,
        vessels: true,
    });
    const [selectedHotspot, setSelectedHotspot] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [isAutoRotating, setIsAutoRotating] = useState(true);
    const [isARMode, setIsARMode] = useState(false);
    const [isVRSupported, setIsVRSupported] = useState(false);
    const [hotspotPositions, setHotspotPositions] = useState([]);

    useEffect(() => {
        if (!mountRef.current) return;

        const canvas = mountRef.current;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
        camera.position.set(0, 1.5, 5);

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
        renderer.setClearColor(0x0f172a, 1);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        const pointLightRed = new THREE.PointLight(0xff4444, 2, 10);
        pointLightRed.position.set(3, 3, 2);
        const pointLightBlue = new THREE.PointLight(0x4444ff, 1, 10);
        pointLightBlue.position.set(-3, -2, -2);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(-1, 2, 1);

        scene.add(ambientLight, pointLightRed, pointLightBlue, directionalLight);

        const heartGroup = new THREE.Group();
        heartGroup.name = 'heartGroup';

        const mainHeart = new THREE.Mesh(
            new THREE.SphereGeometry(1.2, 32, 32),
            new THREE.MeshStandardMaterial({
                color: 0xcc1111,
                emissive: 0x440000,
                roughness: 0.4,
                metalness: 0.1,
            })
        );
        mainHeart.scale.set(1, 1.1, 0.9);
        mainHeart.name = 'organs';
        heartGroup.add(mainHeart);

        const leftVentricle = new THREE.Mesh(
            new THREE.SphereGeometry(0.45, 24, 24),
            new THREE.MeshStandardMaterial({
                color: 0xcc1111,
                emissive: 0x440000,
                roughness: 0.4,
                metalness: 0.1,
            })
        );
        leftVentricle.position.set(-0.5, -0.3, 0.8);
        leftVentricle.name = 'leftVentricle';
        heartGroup.add(leftVentricle);

        const aorta = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.25, 1.2, 16),
            new THREE.MeshStandardMaterial({
                color: 0xcc1111,
                emissive: 0x440000,
                roughness: 0.4,
                metalness: 0.1,
            })
        );
        aorta.position.set(0, 1.3, 0);
        aorta.rotation.x = Math.PI * 0.15;
        aorta.name = 'aorta';

        const pulmonary = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 1, 16),
            new THREE.MeshStandardMaterial({
                color: 0x3b82f6,
                emissive: 0x112244,
                roughness: 0.4,
                metalness: 0.1,
            })
        );
        pulmonary.position.set(-0.6, 1.1, -0.2);
        pulmonary.rotation.z = -Math.PI * 0.25;
        pulmonary.name = 'pulmonaryArtery';

        const vesselsGroup = new THREE.Group();
        vesselsGroup.name = 'vessels';
        vesselsGroup.add(aorta, pulmonary);

        const redCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.1, 1.1, 0),
            new THREE.Vector3(0.8, 1.4, -0.4),
            new THREE.Vector3(1.2, 0.9, -0.8),
            new THREE.Vector3(1.0, 0.1, -1.2),
        ]);
        const redTube = new THREE.Mesh(
            new THREE.TubeGeometry(redCurve, 64, 0.06, 10, false),
            new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0x660000, roughness: 0.4, metalness: 0.1 })
        );
        redTube.name = 'vesselRed';

        const blueCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.1, 1.0, 0),
            new THREE.Vector3(-0.6, 1.2, 0.4),
            new THREE.Vector3(-1.0, 0.8, 0.8),
            new THREE.Vector3(-1.2, 0.1, 1.1),
        ]);
        const blueTube = new THREE.Mesh(
            new THREE.TubeGeometry(blueCurve, 64, 0.06, 10, false),
            new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x223366, roughness: 0.4, metalness: 0.1 })
        );
        blueTube.name = 'vesselBlue';

        const redDash = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(redCurve.getPoints(60)),
            new THREE.LineDashedMaterial({ color: 0xff8888, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.7 })
        );
        redDash.computeLineDistances();
        redDash.name = 'dashRed';

        const blueDash = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(blueCurve.getPoints(60)),
            new THREE.LineDashedMaterial({ color: 0x88b7ff, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.7 })
        );
        blueDash.computeLineDistances();
        blueDash.name = 'dashBlue';

        vesselsGroup.add(redTube, blueTube, redDash, blueDash);

        const muscle = new THREE.Mesh(
            new THREE.SphereGeometry(1.3, 32, 32),
            new THREE.MeshStandardMaterial({
                transparent: true,
                opacity: 0.15,
                color: 0xff6666,
            })
        );
        muscle.scale.set(1, 1.2, 1);
        muscle.name = 'muscle';
        heartGroup.add(muscle);

        const skin = new THREE.Mesh(
            new THREE.SphereGeometry(1.45, 32, 32),
            new THREE.MeshStandardMaterial({
                transparent: true,
                opacity: 0.08,
                color: 0xffd6c7,
            })
        );
        skin.scale.set(1, 1.25, 1.05);
        skin.name = 'skin';
        heartGroup.add(skin);

        const skeleton = new THREE.LineSegments(
            new THREE.WireframeGeometry(new THREE.SphereGeometry(1.2, 16, 16)),
            new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.3, transparent: true })
        );
        skeleton.name = 'skeleton';
        heartGroup.add(skeleton);

        scene.add(heartGroup, vesselsGroup);

        const controls = new OrbitControls(camera, canvas);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.autoRotate = isAutoRotating;
        controls.autoRotateSpeed = 1.5;
        controls.enablePan = true;
        controls.minDistance = 3;
        controls.maxDistance = 10;

        const resizeObserver = new ResizeObserver(() => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
        });

        if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

        let frameId;
        const updateHotspotPositions = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            const positions = hotspots.map(hotspot => {
                const vector = hotspot.position.clone().project(camera);
                return {
                    name: hotspot.name,
                    x: (vector.x + 1) / 2 * width,
                    y: (1 - vector.y) / 2 * height,
                    visible: vector.z < 1,
                };
            });
            setHotspotPositions(positions);
        };

        const animate = () => {
            const beat = 1 + Math.sin(Date.now() * 0.0073) * 0.04;
            heartGroup.scale.set(beat, beat, beat);
            redDash.material.dashOffset -= 0.01;
            blueDash.material.dashOffset -= 0.01;
            controls.update();
            renderer.render(scene, camera);
            updateHotspotPositions();
            frameId = requestAnimationFrame(animate);
        };

        animate();

        threeRef.current = {
            scene,
            camera,
            renderer,
            controls,
            heartGroup,
            vesselsGroup,
            redDash,
            blueDash,
        };

        return () => {
            if (frameId) cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            controls.dispose();
            renderer.dispose();
            scene.clear();
        };
    }, []);

    useEffect(() => {
        const current = threeRef.current;
        if (!current.scene) return;
        current.scene.getObjectByName('organs').visible = activeLayers.organs;
        current.scene.getObjectByName('muscle').visible = activeLayers.muscle;
        current.scene.getObjectByName('skin').visible = activeLayers.skin;
        current.scene.getObjectByName('skeleton').visible = activeLayers.skeleton;
        current.scene.getObjectByName('vessels').visible = activeLayers.vessels;
    }, [activeLayers]);

    useEffect(() => {
        const current = threeRef.current;
        if (!current.camera) return;
        current.camera.position.z = 5 / zoom;
    }, [zoom]);

    useEffect(() => {
        const current = threeRef.current;
        if (current?.controls) current.controls.autoRotate = isAutoRotating;
    }, [isAutoRotating]);

    useEffect(() => {
        const current = threeRef.current;
        if (!current?.renderer) return;
        if (isARMode) {
            current.renderer.setClearColor(0x000000, 0);
            navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.play();
                    }
                })
                .catch(() => setIsARMode(false));
        } else {
            current.renderer.setClearColor(0x0f172a, 1);
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject;
                stream.getTracks().forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
        }
    }, [isARMode]);

    useEffect(() => {
        if ('xr' in navigator) {
            navigator.xr.isSessionSupported('immersive-vr').then(supported => setIsVRSupported(supported));
        }
    }, []);

    const toggleLayer = (layer) => setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
    const exitAR = () => setIsARMode(false);

    const enterVR = async () => {
        if (!isVRSupported) return;
        try {
            await navigator.xr.requestSession('immersive-vr');
            console.log('VR session started');
        } catch (error) {
            console.error('VR session failed:', error);
        }
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-14rem)] bg-[#0f172a] rounded-[2rem] overflow-hidden border border-slate-800 shadow-2xl relative animate-fade">
            <div className="relative flex-1 overflow-hidden">
                {isARMode && (
                    <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" playsInline muted />
                )}
                {isARMode && (
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse opacity-60"></div>
                        <div className="absolute bottom-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse opacity-60"></div>
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-400/30">
                            <span className="text-cyan-400 text-sm font-bold flex items-center gap-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                                AR ACTIVE
                            </span>
                        </div>
                    </div>
                )}
                <canvas ref={mountRef} className="w-full h-full block relative z-10" />

                {hotspotPositions.map(hotspot => hotspot.visible && (
                    <button
                        key={hotspot.name}
                        onClick={() => setSelectedHotspot(hotspot.name)}
                        className={`absolute z-20 rounded-full border-2 border-white px-2 py-1 text-[10px] font-black uppercase tracking-widest transition-all ${selectedHotspot === hotspot.name ? 'bg-yellow-400 text-slate-900' : 'bg-red-500 text-white'}`}
                        style={{ left: hotspot.x, top: hotspot.y, transform: 'translate(-50%, -50%)' }}
                    >
                        {hotspot.name}
                    </button>
                ))}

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
                    <div className="h-8 w-px bg-white/20 mx-2" />
                    <button
                        onClick={isARMode ? exitAR : () => setIsARMode(true)}
                        className={`flex items-center gap-3 px-5 py-2 rounded-xl transition-all ${isARMode ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        {isARMode ? <Pause className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {isARMode ? 'Exit AR' : 'Enter AR'}
                        </span>
                    </button>
                    <button
                        onClick={enterVR}
                        disabled={!isVRSupported}
                        className={`flex items-center gap-3 px-5 py-2 rounded-xl transition-all ${isVRSupported ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-600 cursor-not-allowed'}`}
                        title={!isVRSupported ? 'VR headset required' : 'Enter VR mode'}
                    >
                        <Video className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">VR</span>
                    </button>
                </div>

                {selectedHotspot && hotspotData[selectedHotspot] && (
                    <div className="absolute bottom-12 right-12 w-80 bg-slate-900/80 backdrop-blur-2xl border border-indigo-500/30 p-8 rounded-[2rem] shadow-2xl animate-fade-in">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                                    <Target className="w-3 h-3 text-white" />
                                </div>
                                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">Anatomical Marker</h3>
                            </div>
                            <button onClick={() => setSelectedHotspot(null)} className="text-slate-500 hover:text-white"><EyeOff className="w-4 h-4" /></button>
                        </div>
                        <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-4">{selectedHotspot}</h4>
                        <p className="text-xs font-medium text-slate-400 leading-relaxed mb-6">
                            {hotspotData[selectedHotspot].description}
                        </p>
                        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">{hotspotData[selectedHotspot].warning}</span>
                        </div>
                    </div>
                )}
            </div>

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
