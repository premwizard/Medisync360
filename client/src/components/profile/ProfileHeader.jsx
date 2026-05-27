import React from 'react';
import { Mail, Shield, Calendar, Activity } from 'lucide-react';

const ProfileHeader = ({ user }) => {
    return (
        <div className="premium-card p-10 mb-10 overflow-hidden relative">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>

            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                <div className="relative">
                    <div className="w-40 h-40 rounded-[40px] overflow-hidden border-2 border-white/10 p-2 bg-gradient-to-br from-red-600/20 to-transparent">
                        <img
                            src={`https://ui-avatars.com/api/?name=${user.name}&background=DC2626&color=fff&size=200`}
                            alt={user.name}
                            className="w-full h-full rounded-[32px] object-cover shadow-2xl shadow-red-900/40"
                        />
                    </div>
                    <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-[#0B0B0D] rounded-full shadow-lg"></div>
                </div>

                <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                        <h1 className="text-4xl font-extrabold text-white tracking-tight">{user.name}</h1>
                        <span className="px-4 py-1 bg-red-600/10 text-red-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-red-600/20">
                            Verified {user.role}
                        </span>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-6 text-[var(--text-secondary)] font-medium">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-red-600" /> {user.email}
                        </div>
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-500" /> License: {user.profile?.licenseNumber || 'Active'}
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-emerald-500" /> Member since {new Date(user.createdAt || '2025-01-01').getFullYear()}
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="text-center px-6 py-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm min-w-[100px]">
                        <div className="text-2xl font-black text-white">124</div>
                        <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-black mt-1">Cases</div>
                    </div>
                    <div className="text-center px-6 py-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm min-w-[100px]">
                        <div className="text-2xl font-black text-white">4.9</div>
                        <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-black mt-1">Rating</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
