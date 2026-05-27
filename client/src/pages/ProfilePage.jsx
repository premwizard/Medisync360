import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';
import EditProfileModal from '../components/profile/EditProfileModal';
import { Edit2, User, Mail, ShieldCheck, Briefcase, MapPin, Award } from 'lucide-react';

const ProfilePage = () => {
    const { user, updateProfile } = useAuth();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    if (!user) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
    );

    const handleSaveProfile = async (formData) => {
        await updateProfile(formData);
    };

    const roleBadgeClass = user.role?.toLowerCase() === 'doctor' ? 'badge-blue' : 'badge-teal';

    return (
        <MainLayout title="Professional Identity" subtitle="Clinical credentials and institutional profile management">
            <div className="flex flex-col gap-8">
                {/* Profile Header Card */}
                <div className="card overflow-visible">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                        <div className="relative group">
                            <div className="w-40 h-40 rounded-full bg-blue-50 border-4 border-white shadow-xl flex items-center justify-center text-blue-600 overflow-hidden text-5xl font-black transition-transform group-hover:scale-105">
                                {user.profile_image ? (
                                    <img src={user.profile_image} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    user.name?.[0] || 'U'
                                )}
                            </div>
                            <div className="absolute bottom-2 right-4 bg-emerald-500 w-8 h-8 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{user.name}</h2>
                                <span className={`badge ${roleBadgeClass}`}>
                                    {user.role}
                                </span>
                                {user.profile?.verified && (
                                    <span className="badge badge-green flex items-center gap-1.5">
                                        <ShieldCheck className="w-3 h-3" /> System Verified
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-wrap justify-center md:justify-start gap-6">
                                <IconDetail icon={Mail} text={user.email} />
                                <IconDetail icon={MapPin} text={user.profile?.hospital || 'Central Medical Complex'} />
                                <IconDetail icon={Briefcase} text={user.profile?.department || 'Emergency Medicine'} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setIsEditModalOpen(true)}
                                className="btn-primary"
                            >
                                <Edit2 className="w-4 h-4" /> Edit Profile
                            </button>
                        </div>
                    </div>
                </div>

                {/* Details Card */}
                <div className="card card-header-line">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="flex items-center gap-3">
                            <Award className="w-6 h-6 text-blue-600" />
                            <span>Clinical Credentials Matrix</span>
                        </h3>
                        <button
                            onClick={() => setIsEditModalOpen(true)}
                            className="text-blue-600 text-[11px] font-black uppercase tracking-widest hover:text-blue-800 transition-colors"
                        >
                            Modify Attributes
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-12">
                        <DetailItem label="Full Nomenclature" value={user.name} />
                        <DetailItem label="Institutional Role" value={user.role} isBadge badgeClass={roleBadgeClass} />
                        <DetailItem label="Clinical Specialization" value={user.profile?.specialization || 'General Practice'} />
                        <DetailItem label="Service Experience" value={`${user.profile?.experience || '0'} Years`} />
                        <DetailItem label="Sovereign License" value={user.profile?.license_number || 'L-4802-993-X'} />
                        <DetailItem label="Assigned Dept" value={user.profile?.department || 'Critical Care'} />
                        <DetailItem label="Host Hospital" value={user.profile?.hospital || 'Central Medical Complex'} />
                        <DetailItem label="Clinical Mailbox" value={user.email} />
                        <DetailItem label="Verification Status" value="Active Compliance" />
                    </div>
                </div>
            </div>

            <EditProfileModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                user={user}
                onSave={handleSaveProfile}
            />
        </MainLayout>
    );
};

const IconDetail = ({ icon: Icon, text }) => (
    <div className="flex items-center gap-2.5 text-slate-500 font-semibold text-sm">
        <Icon className="w-4 h-4 text-slate-400" />
        {text}
    </div>
);

const DetailItem = ({ label, value, isBadge, badgeClass }) => (
    <div className="flex flex-col gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        {isBadge ? (
            <span className={`badge ${badgeClass} w-fit`}>
                {value}
            </span>
        ) : (
            <p className="text-slate-900 font-extrabold text-lg tracking-tight">{value || 'Not Logged'}</p>
        )}
    </div>
);

export default ProfilePage;
