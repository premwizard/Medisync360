import React, { useState, useEffect } from 'react';
import {
  Activity, Users, Calendar, AlertCircle, ArrowRight, Settings, Leaf, Clock,
  Bell, Zap, TrendingUp, TrendingDown, CheckCircle, XCircle, AlertTriangle,
  Stethoscope, Heart, Brain, Database, RefreshCw, Wind, Droplet, LogOut,
  BarChart3, BookOpen, GraduationCap, Box
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { LineChart, Line, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import MainLayout from '../components/layout/MainLayout';

const DashboardOverview = () => {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [metrics, setMetrics] = useState(null);
  const [activityFeed, setActivityFeed] = useState([]);
  const [moduleHealth, setModuleHealth] = useState([]);
  const [sustainabilityData, setSustainabilityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notifications] = useState(7);

  // Live clock update
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch data on mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    // Simulate API calls with fallback to mock data
    await new Promise(resolve => setTimeout(resolve, 500));
    setMetrics(MOCK_METRICS);
    setActivityFeed(MOCK_ACTIVITY);
    setModuleHealth(MOCK_MODULES);
    setSustainabilityData(MOCK_SUSTAINABILITY);
    setLoading(false);
  };

  const getRoleBasedActions = () => {
    switch (user?.role) {
      case 'doctor':
        return [
          { icon: Users, label: 'View My Patients', desc: 'Patient roster', path: '/patient', color: '#0d9488' },
          { icon: Stethoscope, label: 'Start Consultation', desc: 'AI-assisted consult', path: '/collaboration', color: '#2563eb' },
          { icon: Heart, label: 'Check Drug Conflicts', desc: 'Medication safety', path: '/ai', color: '#dc2626' },
          { icon: Brain, label: 'Request Opinion', desc: 'Specialist consult', path: '/collaboration', color: '#9333ea' }
        ];
      case 'nurse':
        return [
          { icon: Calendar, label: 'Browse Shifts', desc: 'Available shifts', path: '/workforce', color: '#0d9488' },
          { icon: Clock, label: 'Clock In/Out', desc: 'Time tracking', path: '/workforce', color: '#2563eb' },
          { icon: Activity, label: 'View Schedule', desc: 'Your shifts', path: '/workforce', color: '#f59e0b' },
          { icon: AlertTriangle, label: 'Report Incident', desc: 'Safety report', path: '/', color: '#dc2626' }
        ];
      case 'admin':
        return [
          { icon: Calendar, label: 'Post Shift', desc: 'New position', path: '/workforce', color: '#0d9488' },
          { icon: BarChart3, label: 'View Analytics', desc: 'Platform metrics', path: '/', color: '#2563eb' },
          { icon: CheckCircle, label: 'Compliance', desc: 'HIPAA & FHIR', path: '/interop', color: '#10b981' },
          { icon: Users, label: 'Manage Staff', desc: 'HR console', path: '/workforce', color: '#f59e0b' }
        ];
      default:
        return [
          { icon: BookOpen, label: 'Browse Courses', desc: 'Medical learning', path: '/education', color: '#0d9488' },
          { icon: Zap, label: 'Start Simulation', desc: 'VR training', path: '/education', color: '#2563eb' }
        ];
    }
  };

  const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const formatDate = (date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <MainLayout
      title="Clinical Command Center"
      subtitle={`Welcome back, ${user?.role === 'doctor' ? `Dr. ${user?.name.split(' ').pop()}` : user?.name}. ${formatDate(currentTime)}`}
    >
      {/* Header: Time + Notifications + Profile */}
      <div className="flex items-center justify-between mb-8 p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 animate-fade-in">
        <div className="flex items-center gap-8">
          <div className="flex flex-col gap-1">
            <div className="text-4xl font-black text-white tracking-tighter">{formatTime(currentTime)}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{formatDate(currentTime)}</div>
          </div>
          <div className="h-16 w-px bg-gradient-to-b from-slate-700 to-slate-900"></div>
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 w-fit">
              <div className={`w-2 h-2 rounded-full animate-pulse ${user?.role === 'doctor' ? 'bg-teal-400' : user?.role === 'nurse' ? 'bg-blue-400' : 'bg-purple-400'}`}></div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-300">{user?.role?.toUpperCase()} MODE</span>
            </div>
            <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase px-3 py-1 rounded-full w-fit ${
              user?.role === 'doctor' ? 'bg-teal-500/20 text-teal-300' :
              user?.role === 'nurse' ? 'bg-blue-500/20 text-blue-300' :
              'bg-purple-500/20 text-purple-300'
            }`}>
              ● Active
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-3 bg-slate-700/50 hover:bg-slate-700 rounded-xl transition-colors border border-slate-600/50">
            <Bell className="w-5 h-5 text-slate-300" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {notifications}
              </span>
            )}
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-black text-lg">
            {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="h-32 bg-slate-100 rounded-2xl animate-pulse" />
          ))
        ) : (
          <>
            <KPICard title="Patients" value={metrics?.totalPatients || 0} icon={Users} trend="+12.5%" color="teal" />
            <KPICard title="Surgeries" value={metrics?.surgeriestoday || 0} icon={Activity} trend="On track" color="blue" />
            <KPICard title="Open Shifts" value={metrics?.openShifts || 0} icon={Calendar} trend="3 critical" color="amber" />
            <KPICard title="Alerts" value={metrics?.criticalAlerts || 0} icon={AlertCircle} trend="Priority 1" color="red" />
            <KPICard title="Syncs" value={metrics?.interopSyncs || 0} icon={RefreshCw} trend="Healthy" color="green" />
            <KPICard title="Waste Score" value={`${metrics?.wasteScore || 92}%`} icon={Leaf} trend="A Rating" color="green" />
          </>
        )}
      </div>

      {/* Main Grid: Activity + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-600" />
              Live Activity Feed
            </h2>
            <button className="text-teal-600 text-xs font-black uppercase tracking-widest hover:text-teal-700 transition-colors">
              View All
            </button>
          </div>
          <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <div key={i} className="h-16 bg-slate-50 animate-pulse" />
              ))
            ) : (
              activityFeed.map((item, idx) => (
                <ActivityItem key={idx} item={item} />
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Quick Actions
            </h2>
          </div>
          <div className="divide-y divide-slate-100 p-4 space-y-2">
            {getRoleBasedActions().map((action, idx) => (
              <Link key={idx} to={action.path} className="group flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors active:scale-95">
                <div className="p-2.5 rounded-lg bg-slate-50 group-hover:bg-slate-100 transition-colors" style={{ backgroundColor: `${action.color}15` }}>
                  <action.icon className="w-4 h-4" style={{ color: action.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{action.label}</p>
                  <p className="text-[10px] text-slate-500 truncate">{action.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-400 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Module Health Grid */}
      <div className="mb-8">
        <h2 className="text-lg font-black uppercase tracking-widest text-slate-900 mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          Module Health Status
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {loading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="h-24 bg-slate-100 rounded-xl animate-pulse" />
            ))
          ) : (
            moduleHealth.map((module, idx) => (
              <ModuleHealthCard key={idx} module={module} />
            ))
          )}
        </div>
      </div>

      {/* Sustainability Snapshot */}
      {sustainabilityData && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Sustainability Metrics
            </h2>
            <span className="inline-flex items-center gap-2 bg-white border border-green-200 rounded-full px-3 py-1 text-xs font-bold text-green-700 uppercase tracking-widest">
              ● {sustainabilityData.rating} Rating
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <SustainabilityMetric label="Carbon Score" value={sustainabilityData.carbonScore} unit="kg CO2e" icon={Wind} />
            <SustainabilityMetric label="Water Used" value={sustainabilityData.waterUsed} unit="liters" icon={Droplet} />
            <SustainabilityMetric label="Waste Classified" value={sustainabilityData.wasteClassified} unit="items" icon={AlertTriangle} />
          </div>
          {sustainabilityData.trendData && (
            <div className="h-24 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sustainabilityData.trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="score" stroke="#10b981" dot={false} isAnimationActive strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </MainLayout>
  );
};

// ==================== Sub-Components ====================

const KPICard = ({ title, value, icon: Icon, trend, color }) => {
  const colors = {
    teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', icon: 'text-teal-600' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-600' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-600' },
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'text-red-600' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: 'text-green-600' }
  };
  const c = colors[color];

  return (
    <div className={`${c.bg} border ${c.border} rounded-2xl p-4 group hover:shadow-md transition-all animate-fade-in`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg bg-white/50`}>
          <Icon className={`w-4 h-4 ${c.icon}`} />
        </div>
        <span className={`text-xs font-bold uppercase tracking-widest ${c.text}`}>
          {trend}
        </span>
      </div>
      <div className="text-2xl font-black text-slate-900">{value}</div>
      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{title}</div>
    </div>
  );
};

const ActivityItem = ({ item }) => {
  const iconMap = {
    critical: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    warning: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
    success: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    info: { icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' }
  };

  const typeConfig = iconMap[item.type] || iconMap.info;
  const Icon = typeConfig.icon;

  return (
    <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-4">
      <div className={`${typeConfig.bg} p-2 rounded-lg flex-shrink-0`}>
        <Icon className={`w-4 h-4 ${typeConfig.color}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-slate-900">{item.title}</p>
        <p className="text-xs text-slate-500 truncate">{item.description}</p>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mt-1">{item.timestamp}</p>
      </div>
    </div>
  );
};

const ModuleHealthCard = ({ module }) => {
  const statusConfig = {
    online: { dot: 'bg-green-500', text: 'Online', bg: 'bg-green-50', color: 'text-green-700' },
    degraded: { dot: 'bg-amber-500', text: 'Degraded', bg: 'bg-amber-50', color: 'text-amber-700' },
    offline: { dot: 'bg-red-500', text: 'Offline', bg: 'bg-red-50', color: 'text-red-700' }
  };

  const config = statusConfig[module.status] || statusConfig.online;
  const Icon = module.icon;

  return (
    <Link to={module.path || '/'} className="group bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-slate-300 transition-all">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-slate-600" />
        <div className={`w-2 h-2 rounded-full ${config.dot}`}></div>
      </div>
      <p className="text-xs font-bold text-slate-900 truncate mb-1">{module.name}</p>
      <p className={`text-xs font-bold uppercase tracking-widest ${config.color} mb-2`}>{config.text}</p>
      <p className="text-[10px] text-slate-500">{module.lastSync}</p>
    </Link>
  );
};

const SustainabilityMetric = ({ label, value, unit, icon: Icon }) => (
  <div className="flex items-start gap-3">
    <div className="p-3 bg-white rounded-lg">
      <Icon className="w-5 h-5 text-green-600" />
    </div>
    <div>
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value} <span className="text-sm font-bold text-slate-500">{unit}</span></p>
    </div>
  </div>
);

// ==================== Mock Data ====================

const MOCK_METRICS = {
  totalPatients: 48,
  surgeriestoday: 8,
  openShifts: 12,
  criticalAlerts: 3,
  interopSyncs: 24,
  wasteScore: 92
};

const MOCK_ACTIVITY = [
  { type: 'critical', title: 'Medication Conflict Detected', description: 'Patient John Doe - Drug interaction flagged', timestamp: '2m ago' },
  { type: 'warning', title: 'Shift Unfilled', description: 'Oncology dept - Urgent coverage needed', timestamp: '8m ago' },
  { type: 'success', title: 'Patient Discharged', description: 'Jane Smith - Post-surgery recovery complete', timestamp: '15m ago' },
  { type: 'info', title: 'New Collaboration Message', description: 'Dr. Patel requested consultation', timestamp: '22m ago' },
  { type: 'success', title: 'Data Sync Complete', description: 'FHIR exchange with City Medical successful', timestamp: '35m ago' }
];

const MOCK_MODULES = [
  { name: 'Patient', status: 'online', icon: Users, lastSync: 'Now', path: '/patient' },
  { name: 'Interop', status: 'online', icon: Database, lastSync: 'Now', path: '/interop' },
  { name: 'Surgery', status: 'online', icon: Stethoscope, lastSync: 'Now', path: '/surgery' },
  { name: 'Workforce', status: 'online', icon: Calendar, lastSync: 'Now', path: '/workforce' },
  { name: 'AI Advocate', status: 'online', icon: Brain, lastSync: 'Now', path: '/ai' },
  { name: 'Education', status: 'online', icon: GraduationCap, lastSync: 'Now', path: '/education' },
  { name: 'Collaboration', status: 'online', icon: Activity, lastSync: 'Now', path: '/collaboration' },
  { name: 'Sustainability', status: 'online', icon: Leaf, lastSync: 'Now', path: '/eco' }
];

const MOCK_SUSTAINABILITY = {
  carbonScore: 1240,
  waterUsed: 3450,
  wasteClassified: 156,
  rating: 'A',
  trendData: [
    { day: 'Mon', score: 92 },
    { day: 'Tue', score: 94 },
    { day: 'Wed', score: 91 },
    { day: 'Thu', score: 95 },
    { day: 'Fri', score: 93 },
    { day: 'Sat', score: 96 },
    { day: 'Sun', score: 94 }
  ]
};

export default DashboardOverview;
