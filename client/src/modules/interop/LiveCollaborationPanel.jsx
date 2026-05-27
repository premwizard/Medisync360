import React, { useState } from 'react';
import { MessageSquare, GitMerge, Users, Bell, Zap, Code, Play, Copy, Key, Webhook, Activity, CheckCircle, XCircle, Clock, AlertTriangle, Eye, Send, Plus, Settings, Shield, Database, FileText, User, Hospital } from 'lucide-react';

const LiveCollaborationPanel = () => {
  const [activeTab, setActiveTab] = useState('collaboration'); // 'collaboration', 'api'
  const [selectedEndpoint, setSelectedEndpoint] = useState(null);
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState(null);
  const [apiKey] = useState('ms360-api-key-12345');
  const [rateLimit, setRateLimit] = useState({ current: 850, limit: 1000 });
  const [notifications] = useState(3);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');

  // Mock data for collaboration
  const activityFeed = [
    {
      id: 1,
      type: 'request',
      from: 'General Hospital',
      to: 'City Medical Center',
      record: 'Patient MS-BETA-7721',
      timestamp: '2024-04-20T14:30:00Z',
      status: 'pending',
      message: 'Requested lab results for cardiology consultation'
    },
    {
      id: 2,
      type: 'approved',
      from: 'Regional Clinic',
      to: 'Emergency Hospital',
      record: 'Patient MS-BETA-8899',
      timestamp: '2024-04-20T13:15:00Z',
      status: 'approved',
      message: 'Emergency access granted for trauma surgery'
    },
    {
      id: 3,
      type: 'conflict',
      from: 'City Medical Center',
      to: 'General Hospital',
      record: 'Patient MS-BETA-7721',
      timestamp: '2024-04-20T12:45:00Z',
      status: 'conflict',
      message: 'Version conflict detected in medication allergies'
    }
  ];

  const onlineUsers = [
    { id: 1, name: 'Dr. Emily Carter', hospital: 'General Hospital', status: 'online' },
    { id: 2, name: 'Dr. Michael Chen', hospital: 'City Medical Center', status: 'online' },
    { id: 3, name: 'Dr. Sarah Johnson', hospital: 'Regional Clinic', status: 'away' }
  ];

  // Mock data for API portal
  const apiEndpoints = {
    'Patient': [
      { method: 'GET', path: '/api/v1/patients', description: 'List all patients' },
      { method: 'POST', path: '/api/v1/patients', description: 'Create new patient record' },
      { method: 'GET', path: '/api/v1/patients/{id}', description: 'Get patient by ID' },
      { method: 'PUT', path: '/api/v1/patients/{id}', description: 'Update patient record' }
    ],
    'Records': [
      { method: 'GET', path: '/api/v1/records', description: 'List medical records' },
      { method: 'POST', path: '/api/v1/records', description: 'Upload new record' },
      { method: 'GET', path: '/api/v1/records/{id}', description: 'Get record by ID' }
    ],
    'Exchange': [
      { method: 'POST', path: '/api/v1/exchange/request', description: 'Request data from another hospital' },
      { method: 'GET', path: '/api/v1/exchange/status/{id}', description: 'Check exchange status' }
    ],
    'Consent': [
      { method: 'GET', path: '/api/v1/consent', description: 'List consent permissions' },
      { method: 'POST', path: '/api/v1/consent/grant', description: 'Grant access permission' },
      { method: 'DELETE', path: '/api/v1/consent/{id}', description: 'Revoke access permission' }
    ],
    'Audit': [
      { method: 'GET', path: '/api/v1/audit/events', description: 'Get audit trail' },
      { method: 'GET', path: '/api/v1/audit/export', description: 'Export audit report' }
    ]
  };

  const codeSnippets = {
    python: `import requests

headers = {
    'Authorization': 'Bearer ${apiKey}',
    'Content-Type': 'application/json'
}

response = requests.get('https://api.medisync360.com${selectedEndpoint?.path}', headers=headers)
print(response.json())`,
    javascript: `const response = await fetch('https://api.medisync360.com${selectedEndpoint?.path}', {
  method: '${selectedEndpoint?.method}',
  headers: {
    'Authorization': 'Bearer ${apiKey}',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();
console.log(data);`,
    curl: `curl -X ${selectedEndpoint?.method} \\
  https://api.medisync360.com${selectedEndpoint?.path} \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json"`
  };

  const executeRequest = () => {
    // Mock API response
    setTimeout(() => {
      setResponse({
        status: 200,
        data: {
          success: true,
          message: "Request executed successfully",
          data: selectedEndpoint?.method === 'GET' ? {
            patients: [
              { id: "MS-BETA-7721", name: "John Smith", status: "active" }
            ]
          } : { created: true, id: "new-record-123" }
        }
      });
      setRateLimit(prev => ({ ...prev, current: prev.current + 1 }));
    }, 1000);
  };

  const addComment = (recordId) => {
    if (newComment.trim()) {
      setComments(prev => ({
        ...prev,
        [recordId]: [...(prev[recordId] || []), {
          id: Date.now(),
          author: 'Dr. Current User',
          text: newComment,
          timestamp: new Date().toISOString()
        }]
      }));
      setNewComment('');
    }
  };

  const resolveConflict = (conflictId, resolution) => {
    // Mock conflict resolution
    console.log(`Resolving conflict ${conflictId} with ${resolution}`);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'request': return <Send className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'conflict': return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getActivityColor = (status) => {
    switch (status) {
      case 'approved': return 'text-emerald-600 bg-emerald-50';
      case 'pending': return 'text-amber-600 bg-amber-50';
      case 'conflict': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const renderCollaborationPanel = () => (
    <div className="space-y-8">
      {/* Header with Notifications */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest">Live Collaboration</h2>
        <div className="relative">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl">
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-black">
                {notifications}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Online Presence */}
      <div className="bg-white rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Online Presence
        </h3>
        <div className="space-y-3">
          {onlineUsers.map(user => (
            <div key={user.id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
              <div className={`w-3 h-3 rounded-full ${user.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
              <div>
                <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{user.name}</p>
                <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{user.hospital}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Activity Feed
        </h3>
        <div className="space-y-4">
          {activityFeed.map(activity => (
            <div key={activity.id} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getActivityColor(activity.status)}`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-black uppercase tracking-widest ${getActivityColor(activity.status)}`}>
                    {activity.status}
                  </span>
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    {new Date(activity.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm font-black text-slate-900 uppercase tracking-tight mb-2">
                  {activity.from} → {activity.to}
                </p>
                <p className="text-sm font-black text-slate-600 uppercase tracking-widest mb-3">
                  {activity.message}
                </p>

                {/* Comments Section */}
                <div className="space-y-2">
                  {(comments[activity.id] || []).map(comment => (
                    <div key={comment.id} className="bg-white p-3 rounded-lg border border-slate-200">
                      <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{comment.author}</p>
                      <p className="text-sm font-black text-slate-600 uppercase tracking-widest">{comment.text}</p>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">
                        {new Date(comment.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-black text-slate-900 uppercase tracking-widest focus:border-indigo-500"
                    />
                    <button
                      onClick={() => addComment(activity.id)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-widest"
                    >
                      Comment
                    </button>
                  </div>
                </div>

                {/* Conflict Resolution */}
                {activity.status === 'conflict' && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <h4 className="text-sm font-black text-red-900 uppercase tracking-widest mb-3">Version Conflict Resolution</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Version A</p>
                        <p className="text-sm font-mono text-slate-600">Penicillin Allergy: Severe</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Version B</p>
                        <p className="text-sm font-mono text-slate-600">Penicillin Allergy: Mild</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => resolveConflict(activity.id, 'accept-a')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-xs font-black uppercase tracking-widest"
                      >
                        Accept A
                      </button>
                      <button
                        onClick={() => resolveConflict(activity.id, 'accept-b')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-xs font-black uppercase tracking-widest"
                      >
                        Accept B
                      </button>
                      <button
                        onClick={() => resolveConflict(activity.id, 'merge')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded text-xs font-black uppercase tracking-widest"
                      >
                        Manual Merge
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderApiPortal = () => (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-slate-200 p-6 overflow-y-auto">
        <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-6">API Endpoints</h2>
        <div className="space-y-6">
          {Object.entries(apiEndpoints).map(([category, endpoints]) => (
            <div key={category}>
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest mb-3">{category}</h3>
              <div className="space-y-2">
                {endpoints.map((endpoint, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedEndpoint(endpoint)}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      selectedEndpoint === endpoint
                        ? 'bg-indigo-100 border-indigo-300'
                        : 'hover:bg-slate-50 border-slate-200'
                    } border`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded text-xs font-black uppercase tracking-widest ${
                        endpoint.method === 'GET' ? 'bg-emerald-100 text-emerald-700' :
                        endpoint.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                        endpoint.method === 'PUT' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {endpoint.method}
                      </span>
                    </div>
                    <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{endpoint.path}</p>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mt-1">{endpoint.description}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {selectedEndpoint ? (
          <div className="space-y-6">
            {/* Endpoint Header */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className={`px-3 py-2 rounded-lg text-sm font-black uppercase tracking-widest ${
                  selectedEndpoint.method === 'GET' ? 'bg-emerald-100 text-emerald-700' :
                  selectedEndpoint.method === 'POST' ? 'bg-blue-100 text-blue-700' :
                  selectedEndpoint.method === 'PUT' ? 'bg-amber-100 text-amber-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedEndpoint.method}
                </span>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">{selectedEndpoint.path}</h2>
              </div>
              <p className="text-sm font-black text-slate-600 uppercase tracking-widest">{selectedEndpoint.description}</p>
            </div>

            {/* Request Builder */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4">Request Builder</h3>

              {/* Headers */}
              <div className="mb-4">
                <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Headers</label>
                <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm text-indigo-400">
                  <div>Authorization: Bearer {apiKey}</div>
                  <div>Content-Type: application/json</div>
                </div>
              </div>

              {/* Request Body */}
              {(selectedEndpoint.method === 'POST' || selectedEndpoint.method === 'PUT') && (
                <div className="mb-4">
                  <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Request Body</label>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    placeholder='{"key": "value"}'
                    className="w-full h-32 p-3 bg-slate-900 rounded-xl font-mono text-sm text-indigo-400 border border-slate-200 focus:border-indigo-500"
                  />
                </div>
              )}

              <button
                onClick={executeRequest}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                Execute Request
              </button>
            </div>

            {/* Response */}
            {response && (
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4">Response</h3>
                <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm text-indigo-400 overflow-auto max-h-64">
                  <pre>{JSON.stringify(response, null, 2)}</pre>
                </div>
              </div>
            )}

            {/* Code Snippets */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4">Code Snippets</h3>
              <div className="space-y-4">
                {Object.entries(codeSnippets).map(([lang, code]) => (
                  <div key={lang}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-black text-slate-900 uppercase tracking-widest">{lang}</span>
                      <button className="text-slate-500 hover:text-slate-700">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm text-indigo-400 overflow-x-auto">
                      <pre>{code}</pre>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* API Key Management */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Key className="w-5 h-5" />
                API Key Management
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Current API Key</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={apiKey}
                      readOnly
                      className="flex-1 p-3 bg-slate-100 rounded-xl text-sm font-mono text-slate-600 border border-slate-200"
                    />
                    <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-xl text-sm font-black uppercase tracking-widest">
                      Revoke
                    </button>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-xl text-sm font-black uppercase tracking-widest">
                      Regenerate
                    </button>
                  </div>
                </div>

                {/* Rate Limit */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-black text-slate-900 uppercase tracking-widest">Rate Limit</span>
                    <span className="text-sm font-black text-slate-600 uppercase tracking-widest">
                      {rateLimit.current} / {rateLimit.limit}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: `${(rateLimit.current / rateLimit.limit) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Webhook Configuration */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Webhook className="w-5 h-5" />
                Webhook Configuration
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Webhook URL</label>
                  <input
                    type="url"
                    placeholder="https://your-app.com/webhook"
                    className="w-full p-3 border border-slate-200 rounded-xl text-sm font-black text-slate-900 uppercase tracking-widest focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Events to Subscribe</label>
                  <div className="space-y-2">
                    {['patient.created', 'record.updated', 'consent.changed', 'audit.event'].map(event => (
                      <label key={event} className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm font-black text-slate-600 uppercase tracking-widest">{event}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest">
                  Save Webhook Settings
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Code className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-black text-slate-500 uppercase tracking-widest">Select an API Endpoint</h3>
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">
                Choose an endpoint from the sidebar to explore its documentation and test it live.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Tab Navigation */}
      <div className="flex items-center gap-8 p-8 bg-white border-b border-slate-200">
        <button
          onClick={() => setActiveTab('collaboration')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'collaboration'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Live Collaboration
        </button>
        <button
          onClick={() => setActiveTab('api')}
          className={`text-sm font-black uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
            activeTab === 'api'
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          API Portal
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'collaboration' ? renderCollaborationPanel() : renderApiPortal()}
      </div>
    </div>
  );
};

export default LiveCollaborationPanel;