import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, Lock, Mail, ArrowRight, Loader2, ShieldCheck, HeartPulse } from 'lucide-react';
import Alert from '../../components/ui/Alert';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoggingIn(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Invalid credentials. Please attempt re-authentication.');
        } finally {
            setIsLoggingIn(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-[440px] relative z-10">
                {/* Branding */}
                <div className="flex items-center justify-center gap-3 mb-10 animate-fade">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Activity className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
                        MediSync<span className="text-blue-600">360</span>
                    </span>
                </div>

                {/* Login Card */}
                <div className="card shadow-2xl p-10 md:p-12 animate-fade border-t-4 border-blue-600">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2 uppercase italic">Clinical Access</h1>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-tight">Verify Secure Credentials</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <Alert variant="danger">
                                {error}
                            </Alert>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Work Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all shadow-sm focus:border-blue-600/30"
                                    placeholder="name@hospital.tld"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Secret Key</label>
                                <a href="#" className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Recovery</a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all shadow-sm focus:border-blue-600/30"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="btn-primary w-full h-14 bg-blue-600 hover:bg-blue-700 mt-4 flex items-center justify-center gap-3 text-sm tracking-[0.1em] shadow-blue-500/30"
                        >
                            {isLoggingIn ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Decrypting...
                                </>
                            ) : (
                                <>
                                    Initialize Session <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">
                            Unauthorized Access Prohibited. <br />
                            <Link to="/register" className="text-blue-600 hover:text-blue-700 transition-colors mt-2 inline-block">Request New Practitioner Account</Link>
                        </p>
                    </div>
                </div>

                {/* Footer Badges */}
                <div className="mt-12 flex items-center justify-center gap-8 animate-fade [animation-delay:200ms]">
                    <div className="flex items-center gap-2 grayscale brightness-125 opacity-30 select-none">
                        <ShieldCheck className="w-4 h-4 text-slate-900" />
                        <span className="text-[9px] font-black uppercase tracking-widest">HIPAA Compliant</span>
                    </div>
                    <div className="flex items-center gap-2 grayscale brightness-125 opacity-30 select-none">
                        <HeartPulse className="w-4 h-4 text-slate-900" />
                        <span className="text-[9px] font-black uppercase tracking-widest">Clinical Grade AI</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
