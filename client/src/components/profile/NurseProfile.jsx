import React from 'react';
import { LayoutGrid, Clock, Award, MapPin, Phone, Quote } from 'lucide-react';

const NurseProfile = ({ profile }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Nursing Assignment</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                            <LayoutGrid className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Department</div>
                            <div className="text-gray-900 font-bold">{profile.department || 'Not Specified'}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-teal-50 text-teal-600 rounded-lg">
                            <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Current Shift</div>
                            <div className="text-gray-900 font-bold">{profile.shift || 'Not Specified'}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                            <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-400">Assigned Ward</div>
                            <div className="text-gray-900 font-bold">{profile.assignedWard || 'Not Specified'}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Contact & Background</h3>

                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-lime-50 text-lime-600 rounded-lg">
                        <Award className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-400">Years of Experience</div>
                        <div className="text-gray-900 font-bold">{profile.experience || 'Not Specified'}</div>
                    </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                        <Phone className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-400">Contact Number</div>
                        <div className="text-gray-900 font-bold">{profile.phone || 'Not Specified'}</div>
                    </div>
                </div>

                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Quote className="w-4 h-4 text-green-400" />
                        <span className="text-sm font-medium text-gray-400">Personal Bio</span>
                    </div>
                    <p className="text-gray-600 italic leading-relaxed">
                        {profile.bio || "No professional biography provided yet."}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NurseProfile;
