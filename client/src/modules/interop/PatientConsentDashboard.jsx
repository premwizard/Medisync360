import React, { useState, useRef } from 'react';
import { Shield, Eye, Edit, Trash, Download, Search, Filter, Calendar, User, Hospital, Clock, AlertTriangle, CheckCircle, X, ToggleLeft, ToggleRight, Plus, Settings, Lock, Unlock, FileText, Activity, AlertCircle } from 'lucide-react';

const PatientConsentDashboard = () => {
  const [activeTab, setActiveTab] = useState('consent'); // 'consent', 'audit'
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    doctor: '',
    dateRange: { start: '', end: '' },
    actionType: '',
    dataCategory: ''
  });
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [emergencyOverride, setEmergencyOverride] = useState(false);
  const idCounter = useRef(1000);
  const currentDateRef = useRef(new Date());

  // Mock data for consent dashboard
  const [accessList, setAccessList] = useState([
    {
      id: 1,
      doctorName: 'Dr. Emily Carter',
      hospital: 'General Hospital',
      dataScope: 'full',
      accessType: 'edit',
      expiryDate: '2024-05-20',
      status: 'active',
      dataCategories: ['Lab Results', 'Prescriptions', 'Imaging', 'Surgery History']
    },
    {
      id: 2,
      doctorName: 'Dr. Michael Chen',
      hospital: 'City Medical Center',
      dataScope: 'partial',
      accessType: 'view',
      expiryDate: '2024-04-25',
      status: 'active',
      dataCategories: ['Lab Results', 'Prescriptions']
    },
    {
      id: 3,
      doctorName: 'Dr. Sarah Johnson',
      hospital: 'Regional Clinic',
      dataScope: 'full',
      accessType: 'view',
      expiryDate: '2024-04-10',
      status: 'expired',
      dataCategories: ['Lab Results', 'Imaging']
    }
  ]);

  const [pendingRequests, setPendingRequests] = useState([
    {
      id: 1,
      doctorName: 'Dr. Robert Davis',
      hospital: 'Emergency Hospital',
      requestedScope: 'full',
      requestedAccess: 'edit',
      requestDate: '2024-04-20',
      reason: 'Emergency consultation'
    }
  ]);

  // Mock data for audit trail
  const auditEvents = [
    {
      id: 1,
      timestamp: '2024-04-20T14:30:00Z',
      doctor: 'Dr. Emily Carter',
      action: 'view',
      dataCategory: 'Lab Results',
      ipAddress: '192.168.1.100',
      device: 'Desktop Browser',
      suspicious: false
    },
    {
      id: 2,
      timestamp: '2024-04-20T13:15:00Z',
      doctor: 'Dr. Michael Chen',
      action: 'edit',
      dataCategory: 'Prescriptions',
      ipAddress: '10.0.0.50',
      device: 'Mobile App',
      suspicious: false
    },
    {
      id: 3,
      timestamp: '2024-04-20T11:45:00Z',
      doctor: 'Unknown User',
      action: 'export',
      dataCategory: 'All Records',
      ipAddress: '203.0.113.1',
      device: 'Unknown Device',
      suspicious: true
    },
    {
      id: 4,
      timestamp: '2024-04-19T16:20:00Z',
      doctor: 'Dr. Sarah Johnson',
      action: 'delete',
      dataCategory: 'Old Records',
      ipAddress: '192.168.1.150',
      device: 'Desktop Browser',
      suspicious: false
    }
  ];

  const toggleAccess = (id) => {
    setAccessList(prev => prev.map(access =>
      access.id === id
        ? { ...access, status: access.status === 'active' ? 'revoked' : 'active' }
        : access
    ));
  };

  const approveRequest = (id) => {
    const request = pendingRequests.find(r => r.id === id);
    if (request) {
      const newAccess = {
        id: idCounter.current++,
        doctorName: request.doctorName,
        hospital: request.hospital,
        dataScope: request.requestedScope,
        accessType: request.requestedAccess,
        expiryDate: new Date(currentDateRef.current.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days
        status: 'active',
        dataCategories: ['Lab Results', 'Prescriptions']
      };
      setAccessList(prev => [...prev, newAccess]);
      setPendingRequests(prev => prev.filter(r => r.id !== id));
    }
  };

  const rejectRequest = (id) => {
    setPendingRequests(prev => prev.filter(r => r.id !== id));
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'view': return 'text-emerald-600 bg-emerald-50';
      case 'edit': return 'text-amber-600 bg-amber-50';
      case 'delete': return 'text-red-600 bg-red-50';
      case 'export': return 'text-purple-600 bg-purple-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'view': return <Eye className="w-4 h-4" />;
      case 'edit': return <Edit className="w-4 h-4" />;
      case 'delete': return <Trash className="w-4 h-4" />;
      case 'export': return <Download className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const filteredAuditEvents = auditEvents.filter(event => {
    const matchesSearch = searchQuery === '' ||
      event.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.dataCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.action.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilters = (!filters.doctor || event.doctor === filters.doctor) &&
      (!filters.actionType || event.action === filters.actionType) &&
      (!filters.dataCategory || event.dataCategory === filters.dataCategory);

    return matchesSearch && matchesFilters;
  });

  const renderConsentDashboard = () => (
    <div className="space-y-8">
      {/* Emergency Override */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-black text-red-900 uppercase tracking-widest">Emergency Override</h3>
              <p className="text-sm font-black text-red-700 uppercase tracking-widest">
                Temporarily grant full access to all emergency personnel
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowEmergencyModal(true)}
            className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
              emergencyOverride ? 'bg-red-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                emergencyOverride ? 'translate-x-9' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Access Management */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">Access Permissions</h2>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-widest flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Grant Access
          </button>
        </div>

        <div className="space-y-4">
          {accessList.map(access => (
            <div key={access.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  access.status === 'active' ? 'bg-emerald-100 text-emerald-600' :
                  access.status === 'expired' ? 'bg-amber-100 text-amber-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {access.status === 'active' ? <CheckCircle className="w-6 h-6" /> :
                   access.status === 'expired' ? <Clock className="w-6 h-6" /> :
                   <X className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{access.doctorName}</h3>
                  <p className="text-sm font-black text-slate-600 uppercase tracking-widest">{access.hospital}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-black uppercase tracking-widest">
                      {access.dataScope} • {access.accessType}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-black uppercase tracking-widest ${
                      access.status === 'active' ? 'bg-emerald-50 text-emerald-600' :
                      access.status === 'expired' ? 'bg-amber-50 text-amber-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {access.status}
                    </span>
                  </div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest mt-1">
                    Expires: {new Date(access.expiryDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Data Categories</p>
                  <div className="flex gap-1 flex-wrap">
                    {access.dataCategories.map(cat => (
                      <span key={cat} className="bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-black uppercase tracking-widest">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => toggleAccess(access.id)}
                  className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                    access.status === 'active' ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      access.status === 'active' ? 'translate-x-9' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6">Pending Access Requests</h3>
          <div className="space-y-4">
            {pendingRequests.map(request => (
              <div key={request.id} className="flex items-center justify-between p-6 bg-amber-50 border border-amber-200 rounded-xl">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-amber-900 uppercase tracking-tight">{request.doctorName}</h4>
                    <p className="text-sm font-black text-amber-700 uppercase tracking-widest">{request.hospital}</p>
                    <p className="text-xs font-black text-amber-600 uppercase tracking-widest mt-1">
                      Requested: {request.requestedScope} • {request.requestedAccess}
                    </p>
                    <p className="text-xs font-black text-amber-600 uppercase tracking-widest">
                      Reason: {request.reason}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => approveRequest(request.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-widest"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => rejectRequest(request.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-widest"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderAuditTrail = () => (
    <div className="space-y-8">
      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-xl">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search audit logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-black text-slate-900 uppercase tracking-widest focus:border-indigo-500"
            />
          </div>
          <button className="bg-slate-100 hover:bg-slate-200 px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-black text-slate-600 uppercase tracking-widest">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-xl text-sm font-black uppercase tracking-widest flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 flex-wrap">
          <select
            value={filters.doctor}
            onChange={(e) => setFilters({...filters, doctor: e.target.value})}
            className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
          >
            <option value="">All Doctors</option>
            <option value="Dr. Emily Carter">Dr. Emily Carter</option>
            <option value="Dr. Michael Chen">Dr. Michael Chen</option>
            <option value="Dr. Sarah Johnson">Dr. Sarah Johnson</option>
          </select>
          <select
            value={filters.actionType}
            onChange={(e) => setFilters({...filters, actionType: e.target.value})}
            className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
          >
            <option value="">All Actions</option>
            <option value="view">View</option>
            <option value="edit">Edit</option>
            <option value="delete">Delete</option>
            <option value="export">Export</option>
          </select>
          <select
            value={filters.dataCategory}
            onChange={(e) => setFilters({...filters, dataCategory: e.target.value})}
            className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-xs font-black text-slate-600 uppercase tracking-widest"
          >
            <option value="">All Categories</option>
            <option value="Lab Results">Lab Results</option>
            <option value="Prescriptions">Prescriptions</option>
            <option value="Imaging">Imaging</option>
            <option value="Surgery History">Surgery History</option>
          </select>
        </div>
      </div>

      {/* Audit Feed */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-6">Audit Trail</h2>
        <div className="space-y-4">
          {filteredAuditEvents.map(event => (
            <div
              key={event.id}
              className={`flex items-start gap-4 p-6 rounded-xl border transition-all ${
                event.suspicious
                  ? 'bg-red-50 border-red-300'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getActionColor(event.action)}`}>
                {getActionIcon(event.action)}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{event.doctor}</h3>
                  <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest ${getActionColor(event.action)}`}>
                    {event.action}
                  </span>
                  {event.suspicious && (
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Suspicious
                    </span>
                  )}
                </div>

                <p className="text-sm font-black text-slate-600 uppercase tracking-widest mb-2">
                  Accessed {event.dataCategory}
                </p>

                <div className="flex items-center gap-6 text-xs font-black text-slate-500 uppercase tracking-widest">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(event.timestamp).toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Settings className="w-3 h-3" />
                    {event.ipAddress}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {event.device}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEmergencyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl max-w-md w-full mx-4 p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-2">
            Emergency Override
          </h3>
          <p className="text-sm font-black text-slate-600 uppercase tracking-widest">
            This will grant full access to all emergency personnel for 24 hours. Are you sure?
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setEmergencyOverride(true);
              setShowEmergencyModal(false);
            }}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl text-sm font-black uppercase tracking-widest"
          >
            Confirm Override
          </button>
          <button
            onClick={() => setShowEmergencyModal(false)}
            className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-xl text-sm font-black uppercase tracking-widest"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Tab Navigation */}
      <div className="flex items-center gap-8 p-8 bg-white border-b border-slate-200">
        <button
          onClick={() => setActiveTab('consent')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'consent'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Consent Dashboard
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'audit'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Audit Trail
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-auto">
        {activeTab === 'consent' ? renderConsentDashboard() : renderAuditTrail()}
      </div>

      {/* Emergency Modal */}
      {showEmergencyModal && renderEmergencyModal()}
    </div>
  );
};

export default PatientConsentDashboard;