import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-200">
                            <Activity className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
                            MediSync<span className="text-blue-600">360</span>
                        </span>
                    </div>
                    <div className="hidden lg:flex items-center space-x-12">
                        <nav className="flex items-center space-x-8">
                            <a href="#features" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">Intelligence Stack</a>
                            <a href="#ecosystem" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">Ecosystem</a>
                            <a href="#security" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">Security</a>
                        </nav>
                        <div className="h-6 w-px bg-slate-200" />
                        <div className="flex items-center space-x-6">
                            <Link to="/login" className="text-[10px] font-black uppercase tracking-widest text-slate-900 hover:text-blue-600 transition-colors">Console Access</Link>
                            <Link to="/register" className="bg-slate-900 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200 active:scale-95">
                                Request Demo
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
