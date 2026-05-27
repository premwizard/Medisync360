import React from 'react';
import { Activity, Shield } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white py-24 border-t border-slate-100">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 mb-24">
                    <div className="col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <Activity className="h-6 w-6 text-blue-600" />
                            <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
                                MediSync<span className="text-blue-600">360</span>
                            </span>
                        </div>
                        <p className="text-slate-500 font-medium max-w-xs leading-relaxed">
                            The sovereign clinical platform powering the future of precision medicine and institutional infrastructure.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Ecosystem</h4>
                        <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Risk Engine</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Workforce OS</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">HoloCare VR</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Governance</h4>
                        <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">HIPAA Secure</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">GDPR Health</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Compliance</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-8">Support</h4>
                        <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Terminal Log</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Emergency</a></li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-100 gap-6">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">© 2025 MEDISYNC360 TECHNOLOGIES GMBH. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <div className="flex items-center gap-2 grayscale brightness-125 opacity-20 hover:opacity-100 transition-opacity cursor-pointer">
                            <Shield className="w-4 h-4 text-slate-900" />
                            <span className="text-[9px] font-black uppercase tracking-widest">ISO 27001</span>
                        </div>
                        <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
                            <a href="#" className="hover:text-blue-600 transition-colors">Legal</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
