import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
    Menu, X, Home, Users, Activity, Calendar,
    MessageSquare, Settings, LogOut, ChevronRight,
    Bell, Search, User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { icon: Home, label: 'Overview', path: '/dashboard', roles: ['all'] },
        { icon: User, label: 'My Profile', path: '/profile', roles: ['all'] },
        { icon: Activity, label: 'Patient Timeline', path: '/patient/69372bb371c0d8c149fe71c8/timeline', roles: ['doctor', 'nurse'] },
        { icon: MessageSquare, label: 'Consultation', path: '/chat', roles: ['doctor'] },
        { icon: Users, label: 'Workforce', path: '/workforce', roles: ['nurse', 'admin', 'manager'] },
        { icon: Calendar, label: 'Shift Manager', path: '/manager', roles: ['admin', 'manager'] },
        { icon: Activity, label: 'Surgery AI+', path: '/surgery', roles: ['surgeon', 'doctor'] },
        { icon: Activity, label: 'HoloCare VR', path: '/holocare', roles: ['surgeon', 'student'] },
        { icon: Settings, label: 'Interop Lab', path: '/interop', roles: ['admin', 'researcher'] },
        { icon: Activity, label: 'Sustainability', path: '/eco', roles: ['admin', 'manager'] },
    ];

    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-900">
            {/* Sidebar Overlay for Mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 z-20 md:hidden animate-fade"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          bg-[#0F172A] border-r border-slate-800 transition-all duration-300 ease-in-out flex flex-col z-30 shadow-xl fixed md:relative h-full
          ${sidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'}
        `}
            >
                <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
                    <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center w-full'}`}>
                        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        {sidebarOpen && (
                            <span className="font-extrabold text-xl text-white tracking-tight">MediSync<span className="text-blue-500">360</span></span>
                        )}
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
                    {!sidebarOpen && (
                        <div className="hidden md:flex justify-center mb-6">
                            <button aria-label="Open Sidebar" onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg transition-all text-slate-400 hover:text-white">
                                <Menu className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all
                ${isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 sidebar-link-active'
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}
                ${!sidebarOpen && 'justify-center px-0'}
              `}
                        >
                            <item.icon className={`w-5 h-5 flex-shrink-0`} />
                            {sidebarOpen && <span>{item.label}</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800 bg-[#1e293b]/50">
                    <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
                        <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 shadow-sm flex items-center justify-center flex-shrink-0 text-blue-500 font-bold text-sm">
                            {user?.name?.[0] || 'U'}
                        </div>
                        {sidebarOpen && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
                                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate capitalize">{user?.role || 'Guest'}</p>
                            </div>
                        )}
                        {sidebarOpen && (
                            <button aria-label="Logout" onClick={handleLogout} className="text-slate-500 hover:text-white transition-all p-2 hover:bg-slate-800 rounded-lg">
                                <LogOut className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
                    <div className="flex items-center gap-6 flex-1">
                        <button aria-label="Toggle Sidebar" onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-slate-600 md:hidden">
                            <Menu className="w-5 h-5" />
                        </button>
                        {!sidebarOpen && (
                            <button aria-label="Open Sidebar" onClick={() => setSidebarOpen(true)} className="hidden md:block text-slate-400 hover:text-slate-600">
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div className="relative w-full max-w-lg group hidden sm:block">
                            <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                            <input
                                type="text"
                                aria-label="Search"
                                placeholder="Search clinical records, patients, etc..."
                                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 hover:bg-white border border-slate-200 rounded-lg text-sm transition-all focus:border-blue-600/50 focus:ring-4 focus:ring-blue-600/5 outline-none"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4 md:gap-6">
                        <button aria-label="Notifications" className="relative p-2 text-slate-400 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white animate-pulse"></span>
                        </button>
                        <div className="w-px h-8 bg-slate-200"></div>
                        <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] hidden md:block">
                            {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                    </div>
                </header>

                {/* Page Content Scrollable Area */}
                <main className="flex-1 overflow-auto bg-[#F1F5F9] scroll-smooth">
                    <div className="w-full h-full pb-10">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
