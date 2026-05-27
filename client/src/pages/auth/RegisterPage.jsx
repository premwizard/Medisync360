import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, User, Mail, Lock, ShieldCheck, ArrowRight, Loader2, Hospital, Stethoscope } from 'lucide-react';
import Alert from '../../components/ui/Alert';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'doctor'
    });
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);

    const { register, login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsRegistering(true);
        try {
            await register(formData);
            await login(formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Registration failure. Verify clinical licensing data.');
        } finally {
            setIsRegistering(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-[-5%] right-[-5%] w-[45%] h-[45%] bg-teal-400/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] left-[-5%] w-[45%] h-[45%] bg-blue-600/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="w-full max-w-[480px] relative z-10">
                {/* Branding */}
                <div className="flex items-center justify-center gap-3 mb-10 animate-fade">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Activity className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">
                        MediSync<span className="text-blue-600">360</span>
                    </span>
                </div>

                {/* Registration Card */}
                <div className="card shadow-2xl p-10 md:p-12 animate-fade border-t-4 border-blue-600">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2 uppercase italic">Practitioner Onboarding</h1>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-tight">Establish Clinical Node</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <Alert variant="danger">
                                {error}
                            </Alert>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Nomenclature</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all focus:border-blue-600/30"
                                    placeholder="Dr. Alexander Wright"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Professional Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all focus:border-blue-600/30"
                                    placeholder="alex.wright@medical.hub"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Secret Credentials</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all focus:border-blue-600/30"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Clinical Designation</label>
                            <div className="relative group">
                                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-blue-600 transition-colors pointer-events-none" />
                                <select
                                    name="role"
                                    className="input-field pl-12 h-14 bg-slate-50 border-slate-200 focus:bg-white transition-all appearance-none cursor-pointer focus:border-blue-600/30"
                                    value={formData.role}
                                    onChange={handleChange}
                                >
                                    <option value="doctor">Medical Specialist (MD/DO)</option>
                                    <option value="nurse">Clinical Nursing Staff (RN/NP)</option>
                                    <option value="admin">System Administrator</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                                    <Activity className="w-4 h-4 opacity-30" />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isRegistering}
                            className="btn-primary w-full h-14 bg-blue-600 hover:bg-blue-700 mt-6 flex items-center justify-center gap-3 text-sm tracking-[0.1em] shadow-blue-500/30"
                        >
                            {isRegistering ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Decrypting Node...
                                </>
                            ) : (
                                <>
                                    Initialize Deployment <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">
                            Already part of the network? <br />
                            <Link to="/login" className="text-blue-600 hover:text-blue-700 transition-colors mt-2 inline-block">Execute Secure Authentication</Link>
                        </p>
                    </div>
                </div>

                {/* Terms Badge */}
                <p className="mt-10 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] text-center opacity-50 px-12 leading-loose">
                    By initiating deployment, you agree to our <span className="text-slate-900 underline underline-offset-4">Protocol Terms</span> and <span className="text-slate-900 underline underline-offset-4">Clinical Safeguards</span>.
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
