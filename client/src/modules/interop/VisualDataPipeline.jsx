import React, { useState } from 'react';
import { Upload, FileText, ArrowRight, CheckCircle, AlertTriangle, RefreshCw, FileCode, Split, Sliders, Database, Sparkles, ChevronRight, Wand2, ShieldCheck, Box, Play, Pause, Download, History, Eye, X, Clock, Activity, Zap } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const VisualDataPipeline = () => {
  const [activeTab, setActiveTab] = useState('pipeline'); // 'pipeline', 'converter'
  const [pipelineStatus, setPipelineStatus] = useState('idle'); // 'idle', 'running', 'completed', 'failed'
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedNode, setSelectedNode] = useState(null);
  const [files, setFiles] = useState([]);
  const [converting, setConverting] = useState(false);
  const [convertedData, setConvertedData] = useState(null);
  const [outputFormat, setOutputFormat] = useState('FHIR R4');
  const [conversionHistory, setConversionHistory] = useState([]);

  const pipelineSteps = [
    { id: 'source', label: 'Source Hospital', icon: Database, status: 'completed' },
    { id: 'detection', label: 'Format Detection', icon: Eye, status: 'completed' },
    { id: 'validation', label: 'Validation', icon: ShieldCheck, status: 'processing' },
    { id: 'transformation', label: 'Transformation', icon: Wand2, status: 'pending' },
    { id: 'standard', label: 'FHIR R4 Standard', icon: CheckCircle, status: 'pending' },
    { id: 'destination', label: 'Destination Hospital', icon: Database, status: 'pending' }
  ];

  const pipelineHistory = [
    { id: 1, date: '2024-04-20T14:30:00Z', status: 'success', duration: '2.3s', records: 1250 },
    { id: 2, date: '2024-04-20T12:15:00Z', status: 'success', duration: '1.8s', records: 890 },
    { id: 3, date: '2024-04-20T10:45:00Z', status: 'failed', duration: '0.5s', records: 0, error: 'Schema validation failed' },
    { id: 4, date: '2024-04-20T09:20:00Z', status: 'success', duration: '3.1s', records: 2100 },
    { id: 5, date: '2024-04-19T16:10:00Z', status: 'success', duration: '2.7s', records: 1450 },
  ];

  const onDrop = (acceptedFiles) => {
    setFiles(acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file),
      detectedFormat: detectFormat(file.name)
    })));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const detectFormat = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    const formats = {
      'hl7': 'HL7 v2.x',
      'cda': 'CDA',
      'json': 'JSON',
      'xml': 'XML',
      'csv': 'CSV',
      'pdf': 'PDF'
    };
    return formats[ext] || 'Unknown';
  };

  const startPipeline = () => {
    setPipelineStatus('running');
    setCurrentStep(0);
    simulatePipeline();
  };

  const simulatePipeline = () => {
    let step = 0;
    const interval = setInterval(() => {
      if (step < pipelineSteps.length) {
        setCurrentStep(step);
        step++;
      } else {
        clearInterval(interval);
        setPipelineStatus('completed');
      }
    }, 1500);
  };

  const convertFile = () => {
    if (files.length === 0) return;

    setConverting(true);
    setTimeout(() => {
      setConverting(false);
      const mockConverted = {
        resourceType: "Patient",
        id: "MS-CONVERTED-001",
        active: true,
        name: [{ family: "Converted", given: ["Sample"] }],
        gender: "female",
        birthDate: "1985-06-15"
      };
      setConvertedData(mockConverted);

      // Add to history
      setConversionHistory(prev => [{
        id: Date.now(),
        date: new Date().toISOString(),
        inputFormat: files[0].detectedFormat,
        outputFormat,
        status: 'success'
      }, ...prev.slice(0, 9)]); // Keep last 10
    }, 3000);
  };

  const getNodeStatus = (stepIndex) => {
    if (pipelineStatus === 'idle') return 'pending';
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep && pipelineStatus === 'running') return 'processing';
    if (stepIndex === currentStep && pipelineStatus === 'failed') return 'failed';
    return 'pending';
  };

  const getNodeColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-600';
      case 'processing': return 'bg-indigo-600 animate-pulse';
      case 'failed': return 'bg-red-600';
      default: return 'bg-slate-400';
    }
  };

  const renderPipelineVisualizer = () => (
    <div className="space-y-8">
      {/* Pipeline Flow */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">Data Pipeline Flow</h2>
          <div className="flex gap-4">
            <button
              onClick={startPipeline}
              disabled={pipelineStatus === 'running'}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
            >
              <Play className="w-4 h-4" />
              Run Pipeline
            </button>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <History className="w-4 h-4" />
              History
            </button>
          </div>
        </div>

        {/* Flow Diagram */}
        <div className="flex items-center justify-center gap-8 overflow-x-auto pb-4">
          {pipelineSteps.map((step, idx) => {
            const status = getNodeStatus(idx);
            return (
              <React.Fragment key={step.id}>
                <div
                  className={`flex flex-col items-center gap-4 cursor-pointer transition-all ${selectedNode === step.id ? 'scale-110' : ''}`}
                  onClick={() => setSelectedNode(selectedNode === step.id ? null : step.id)}
                >
                  <div className={`w-16 h-16 ${getNodeColor(status)} rounded-2xl flex items-center justify-center text-white shadow-lg transition-all`}>
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{step.label}</p>
                    <p className={`text-xs font-black uppercase tracking-widest mt-1 ${
                      status === 'completed' ? 'text-emerald-600' :
                      status === 'processing' ? 'text-indigo-600' :
                      status === 'failed' ? 'text-red-600' : 'text-slate-400'
                    }`}>
                      {status}
                    </p>
                  </div>
                </div>
                {idx < pipelineSteps.length - 1 && (
                  <div className="flex items-center">
                    <ArrowRight className={`w-6 h-6 ${currentStep > idx ? 'text-emerald-500' : 'text-slate-300'} transition-colors`} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Node Details */}
        {selectedNode && (
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">
              {pipelineSteps.find(s => s.id === selectedNode)?.label} Details
            </h3>
            <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-indigo-400">
              <p>[2024-04-20 14:32:15] Processing started...</p>
              <p>[2024-04-20 14:32:16] Validating schema...</p>
              <p>[2024-04-20 14:32:17] Schema validation successful</p>
              <p>[2024-04-20 14:32:18] Processing completed</p>
            </div>
          </div>
        )}
      </div>

      {/* Pipeline History */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6">Pipeline History</h3>
        <div className="space-y-3">
          {pipelineHistory.map(run => (
            <div key={run.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  run.status === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                }`}>
                  {run.status === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
                    {new Date(run.date).toLocaleString()}
                  </p>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    {run.records} records • {run.duration}
                  </p>
                  {run.error && (
                    <p className="text-xs font-black text-red-600 uppercase tracking-widest mt-1">
                      {run.error}
                    </p>
                  )}
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <Eye className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFormatConverter = () => (
    <div className="space-y-8">
      {/* File Upload */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-6">Format Converter</h2>

        <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer group ${
          isDragActive ? 'border-indigo-600 bg-indigo-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
        }`}>
          <input {...getInputProps()} />
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8" />
            </div>
          </div>
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">
            Drop Medical Files Here
          </h3>
          <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6">
            Supports PDF, HL7, CDA, CSV, JSON, XML
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            {['PDF', 'HL7 v2.x', 'CDA', 'CSV', 'JSON', 'XML'].map(format => (
              <span key={format} className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-xs font-black text-slate-600 uppercase tracking-widest">
                {format}
              </span>
            ))}
          </div>
        </div>

        {/* Uploaded Files */}
        {files.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Uploaded Files</h4>
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{file.name}</p>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                      {(file.size / 1024).toFixed(1)} KB • Detected: {file.detectedFormat}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setFiles([])}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Conversion Controls */}
        {files.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">
                Output Format
              </label>
              <select
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value)}
                className="w-full p-3 border border-slate-200 rounded-xl text-sm font-black text-slate-900 uppercase tracking-widest focus:border-indigo-500"
              >
                <option>FHIR R4</option>
                <option>HL7 v2</option>
                <option>HL7 v3</option>
                <option>CDA</option>
                <option>JSON</option>
                <option>CSV</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={convertFile}
                disabled={converting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {converting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Converting...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Convert File
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Output Preview */}
      {convertedData && (
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest">Conversion Output</h3>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
          <div className="bg-slate-900 rounded-2xl p-6 font-mono text-sm text-indigo-400 overflow-auto max-h-96">
            <pre className="whitespace-pre-wrap">{JSON.stringify(convertedData, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* Conversion History */}
      {conversionHistory.length > 0 && (
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6">Conversion History</h3>
          <div className="space-y-3">
            {conversionHistory.map(entry => (
              <div key={entry.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-tight">
                      {entry.inputFormat} → {entry.outputFormat}
                    </p>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                      {new Date(entry.date).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Tab Navigation */}
      <div className="flex items-center gap-8 p-8 bg-white border-b border-slate-200">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'pipeline'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Pipeline Visualizer
        </button>
        <button
          onClick={() => setActiveTab('converter')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'converter'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Format Converter
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-auto">
        {activeTab === 'pipeline' ? renderPipelineVisualizer() : renderFormatConverter()}
      </div>
    </div>
  );
};

export default VisualDataPipeline;