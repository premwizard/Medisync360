import React from 'react';
import { Stethoscope, Award, Hash, Building2, Quote } from 'lucide-react';

const DoctorProfile = ({ profile }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Professional Details</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                            <Stethoscope className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Specialization</div>
                            <div className="text-gray-900 font-bold">{profile.specialization || 'Not Specified'}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Award className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Years of Experience</div>
                            <div className="text-gray-900 font-bold">{profile.experience || 'Not Specified'}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                            <Hash className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Medical License Number</div>
                            <div className="text-gray-900 font-bold">{profile.licenseNumber || 'Not Specified'}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${profile.status === 'Busy' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                            <Activity className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Status</div>
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${profile.status === 'Busy' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                                <span className="text-gray-900 font-bold">{profile.status || 'Available'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Workplace & Bio</h3>

                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-cyan-50 text-cyan-600 rounded-lg">
                        <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-400">Hospital / Clinic</div>
                        <div className="text-gray-900 font-bold">{profile.hospital || 'Not Specified'}</div>
                    </div>
                </div>

                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Quote className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-medium text-gray-400">Professional Bio</span>
                    </div>
                    <p className="text-gray-600 italic leading-relaxed">
                        {profile.bio || "No professional biography provided yet."}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfile;
