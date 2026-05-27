import React, { useState } from 'react';
import { Folder, FolderOpen, FileText, GitBranch, GitCommit, Search, Filter, Calendar, User, Hospital, ChevronRight, ChevronDown, Eye, Download, Share2, Clock, ArrowRight, CheckCircle, AlertTriangle, X, Plus } from 'lucide-react';

// Mock data for the repository
const mockData = {
  hospitals: [
    {
      id: 'h1',
      name: 'General Hospital',
      departments: [
        {
          id: 'd1',
          name: 'Cardiology',
          patients: [
            {
              id: 'p1',
              name: 'John Smith',
              records: [
                {
                  id: 'r1',
                  type: 'FHIR',
                  lastModified: '2024-04-20T10:30:00Z',
                  hospital: 'General Hospital',
                  version: 3,
                  doctor: 'Dr. Emily Carter',
                  codes: ['I25.10', 'SNOMED:194828000', 'LOINC:12345-6'],
                  content: {
                    resourceType: "Patient",
                    id: "MS-BETA-7721",
                    active: true,
                    name: [{ family: "Smith", given: ["John"] }],
                    gender: "male",
                    birthDate: "1974-12-25",
                    extension: [{ url: "clinical-node", valueString: "HIE-Gateway-1" }]
                  },
                  versions: [
                    { version: 1, date: '2024-04-15T08:00:00Z', changes: 'Initial record creation', content: { resourceType: "Patient", id: "MS-BETA-7721", active: true, name: [{ family: "Smith", given: ["John"] }], gender: "male", birthDate: "1974-12-25" } },
                    { version: 2, date: '2024-04-18T14:20:00Z', changes: 'Updated birth date', content: { resourceType: "Patient", id: "MS-BETA-7721", active: true, name: [{ family: "Smith", given: ["John"] }], gender: "male", birthDate: "1974-12-25" } },
                    { version: 3, date: '2024-04-20T10:30:00Z', changes: 'Added clinical extension', content: { resourceType: "Patient", id: "MS-BETA-7721", active: true, name: [{ family: "Smith", given: ["John"] }], gender: "male", birthDate: "1974-12-25", extension: [{ url: "clinical-node", valueString: "HIE-Gateway-1" }] } }
                  ]
                },
                {
                  id: 'r2',
                  type: 'HL7',
                  lastModified: '2024-04-19T16:45:00Z',
                  hospital: 'General Hospital',
                  version: 2,
                  doctor: 'Dr. Michael Chen',
                  codes: ['I50.9', 'SNOMED:42343007'],
                  content: "MSH|^~\\&|SendingApp|SendingFacility|ReceivingApp|ReceivingFacility|20240419164500||ADT^A01|123456|P|2.5\r\nEVN|A01|20240419164500\r\nPID|1||MS-BETA-7721^^^MR||Smith^John^^^Mr.||19741225|M|||123 Main St^^Anytown^CA^12345||555-1234|||M|||123456789",
                  versions: [
                    { version: 1, date: '2024-04-17T09:15:00Z', changes: 'HL7 message received', content: "MSH|^~\\&|SendingApp|SendingFacility|ReceivingApp|ReceivingFacility|20240417191500||ADT^A01|123456|P|2.5\r\nEVN|A01|20240417191500\r\nPID|1||MS-BETA-7721^^^MR||Smith^John^^^Mr.||19741225|M|||123 Main St^^Anytown^CA^12345||555-1234|||M|||123456789" },
                    { version: 2, date: '2024-04-19T16:45:00Z', changes: 'Updated contact information', content: "MSH|^~\\&|SendingApp|SendingFacility|ReceivingApp|ReceivingFacility|20240419164500||ADT^A01|123456|P|2.5\r\nEVN|A01|20240419164500\r\nPID|1||MS-BETA-7721^^^MR||Smith^John^^^Mr.||19741225|M|||123 Main St^^Anytown^CA^12345||555-1234|||M|||123456789" }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const MedicalDataRepositoryBrowser = () => {
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    hospital: '',
    dateRange: { start: '', end: '' },
    formatType: '',
    doctor: ''
  });
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showDiff, setShowDiff] = useState(false);
  const [diffVersions, setDiffVersions] = useState({ old: null, new: null });
  const [expandedFolders, setExpandedFolders] = useState(new Set());

  // Flatten records for search
  const allRecords = mockData.hospitals.flatMap(h =>
    h.departments.flatMap(d =>
      d.patients.flatMap(p => p.records)
    )
  );

  const filteredRecords = allRecords.filter(record => {
    const matchesSearch = searchQuery === '' ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.doctor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.codes?.some(code => code.toLowerCase().includes(searchQuery.toLowerCase())) ||
      JSON.stringify(record.content).toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilters = (!filters.hospital || record.hospital === filters.hospital) &&
      (!filters.formatType || record.type === filters.formatType) &&
      (!filters.doctor || record.doctor === filters.doctor) &&
      (!filters.dateRange.start || new Date(record.lastModified) >= new Date(filters.dateRange.start)) &&
      (!filters.dateRange.end || new Date(record.lastModified) <= new Date(filters.dateRange.end));

    return matchesSearch && matchesFilters;
  });

  const toggleFolder = (path) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const selectRecord = (record) => {
    setSelectedRecord(record);
    setShowVersionHistory(true);
  };

  const viewDiff = (oldVersion, newVersion) => {
    setDiffVersions({ old: oldVersion, new: newVersion });
    setShowDiff(true);
  };

  const renderTree = () => {
    return (
      <div className="space-y-2">
        {mockData.hospitals.map(hospital => (
          <div key={hospital.id}>
            <div
              className="flex items-center gap-2 p-3 rounded-xl hover:bg-slate-100 cursor-pointer transition-all"
              onClick={() => toggleFolder(`hospital-${hospital.id}`)}
            >
              {expandedFolders.has(`hospital-${hospital.id}`) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              <Hospital className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-black text-slate-900 uppercase tracking-widest">{hospital.name}</span>
            </div>
            {expandedFolders.has(`hospital-${hospital.id}`) && (
              <div className="ml-6 space-y-1">
                {hospital.departments.map(dept => (
                  <div key={dept.id}>
                    <div
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-all"
                      onClick={() => toggleFolder(`dept-${dept.id}`)}
                    >
                      {expandedFolders.has(`dept-${dept.id}`) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                      <Folder className="w-3 h-3 text-slate-500" />
                      <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{dept.name}</span>
                    </div>
                    {expandedFolders.has(`dept-${dept.id}`) && (
                      <div className="ml-4 space-y-1">
                        {dept.patients.map(patient => (
                          <div key={patient.id}>
                            <div
                              className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-all"
                              onClick={() => toggleFolder(`patient-${patient.id}`)}
                            >
                              {expandedFolders.has(`patient-${patient.id}`) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <User className="w-3 h-3 text-slate-400" />
                              <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{patient.name}</span>
                            </div>
                            {expandedFolders.has(`patient-${patient.id}`) && (
                              <div className="ml-4 space-y-1">
                                {patient.records.map(record => (
                                  <div
                                    key={record.id}
                                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-50 cursor-pointer transition-all"
                                    onClick={() => selectRecord(record)}
                                  >
                                    <FileText className="w-3 h-3 text-indigo-500" />
                                    <span className="text-xs font-black text-indigo-700 uppercase tracking-widest">{record.id}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderRecordCard = (record) => (
    <div
      key={record.id}
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all cursor-pointer group"
      onClick={() => selectRecord(record)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{record.id}</h3>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{record.type} Format</p>
            <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">{record.doctor}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">v{record.version}</p>
          <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">{record.hospital}</p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Codes</p>
        <div className="flex gap-1 flex-wrap">
          {record.codes?.map(code => (
            <span key={code} className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs font-black uppercase tracking-widest">
              {code}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs font-black text-slate-500 uppercase tracking-widest">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(record.lastModified).toLocaleDateString()}
          </span>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-indigo-700">
          View Details
        </button>
      </div>
    </div>
  );

  const renderVersionHistory = () => {
    if (!selectedRecord) return null;

    return (
      <div className="bg-slate-50 border-l border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <GitBranch className="w-4 h-4" />
          Version History
        </h3>
        <div className="space-y-3">
          {selectedRecord.versions.map((version, idx) => (
            <div key={version.version} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-100">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-black">
                {version.version}
              </div>
              <div className="flex-1">
                <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{version.changes}</p>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  {new Date(version.date).toLocaleString()}
                </p>
              </div>
              {idx > 0 && (
                <button
                  onClick={() => viewDiff(selectedRecord.versions[idx-1], version)}
                  className="text-xs bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-slate-600 font-black uppercase tracking-widest"
                >
                  Diff
                </button>
              )}
            </div>
          ))}
        </div>
        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center justify-center gap-2" onClick={() => alert('Record forked to specialist node!')}>
          <Share2 className="w-4 h-4" />
          Fork Record
        </button>
      </div>
    );
  };

  const renderDiff = () => {
    if (!diffVersions.old || !diffVersions.new) return null;

    // Simple diff implementation - compare JSON strings line by line
    const oldLines = JSON.stringify(diffVersions.old.content || diffVersions.old, null, 2).split('\n');
    const newLines = JSON.stringify(diffVersions.new.content || diffVersions.new, null, 2).split('\n');

    const maxLines = Math.max(oldLines.length, newLines.length);
    const diffLines = [];

    for (let i = 0; i < maxLines; i++) {
      const oldLine = oldLines[i] || '';
      const newLine = newLines[i] || '';
      const isAdded = !oldLines[i] && newLines[i];
      const isRemoved = oldLines[i] && !newLines[i];
      const isChanged = oldLines[i] && newLines[i] && oldLines[i] !== newLines[i];

      diffLines.push({
        old: oldLine,
        new: newLine,
        type: isAdded ? 'added' : isRemoved ? 'removed' : isChanged ? 'changed' : 'unchanged'
      });
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl max-w-6xl w-full mx-4 max-h-[80vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest">Version Diff</h3>
            <button onClick={() => setShowDiff(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex h-96">
            <div className="flex-1 p-4 border-r border-slate-200 overflow-auto">
              <h4 className="text-sm font-black text-red-600 uppercase tracking-widest mb-2">Version {diffVersions.old.version}</h4>
              <div className="font-mono text-xs leading-relaxed">
                {diffLines.map((line, idx) => (
                  <div key={idx} className={`px-2 py-0.5 ${line.type === 'removed' || line.type === 'changed' ? 'bg-red-50 text-red-700' : 'text-slate-600'}`}>
                    {line.old || (line.type === 'added' ? '' : ' ')}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 p-4 overflow-auto">
              <h4 className="text-sm font-black text-green-600 uppercase tracking-widest mb-2">Version {diffVersions.new.version}</h4>
              <div className="font-mono text-xs leading-relaxed">
                {diffLines.map((line, idx) => (
                  <div key={idx} className={`px-2 py-0.5 ${line.type === 'added' || line.type === 'changed' ? 'bg-green-50 text-green-700' : 'text-slate-600'}`}>
                    {line.new || (line.type === 'removed' ? '' : ' ')}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full bg-slate-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-slate-200 p-6 overflow-auto">
        <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
          <Folder className="w-5 h-5" />
          Repository Tree
        </h2>
        {renderTree()}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Search and Filters */}
        <div className="bg-white border-b border-slate-200 p-6">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search records, codes, patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-black text-slate-900 uppercase tracking-widest focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <button className="bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-black text-slate-600 uppercase tracking-widest">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 flex-wrap">
            <select
              value={filters.hospital}
              onChange={(e) => setFilters({...filters, hospital: e.target.value})}
              className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
            >
              <option value="">All Hospitals</option>
              <option value="General Hospital">General Hospital</option>
            </select>
            <select
              value={filters.formatType}
              onChange={(e) => setFilters({...filters, formatType: e.target.value})}
              className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
            >
              <option value="">All Formats</option>
              <option value="FHIR">FHIR</option>
              <option value="HL7">HL7</option>
              <option value="CDA">CDA</option>
            </select>
            <select
              value={filters.doctor}
              onChange={(e) => setFilters({...filters, doctor: e.target.value})}
              className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
            >
              <option value="">All Doctors</option>
              <option value="Dr. Emily Carter">Dr. Emily Carter</option>
              <option value="Dr. Michael Chen">Dr. Michael Chen</option>
            </select>
            <input
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => setFilters({...filters, dateRange: {...filters.dateRange, start: e.target.value}})}
              className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
              placeholder="Start Date"
            />
            <input
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => setFilters({...filters, dateRange: {...filters.dateRange, end: e.target.value}})}
              className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
              placeholder="End Date"
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Records Grid */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecords.map(renderRecordCard)}
            </div>
          </div>

          {/* Version History Panel */}
          {showVersionHistory && (
            <div className="w-96 border-l border-slate-200">
              {renderVersionHistory()}
            </div>
          )}
        </div>
      </div>

      {/* Diff Modal */}
      {showDiff && renderDiff()}
    </div>
  );
};

export default MedicalDataRepositoryBrowser;