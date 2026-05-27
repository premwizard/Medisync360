import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';

const RecordCard = ({ name, details, dark }) => (
    <div className={`flex items-center gap-5 p-5 rounded-2xl transition-all cursor-pointer group border ${dark ? 'bg-slate-900/40 border-slate-800/50 hover:bg-slate-800 hover:border-blue-500/30' : 'bg-white border-slate-100 hover:bg-blue-50 hover:border-blue-100'}`}>
        <div className={`p-3.5 rounded-xl shadow-sm transition-all ${dark ? 'bg-slate-800 text-slate-400 group-hover:bg-blue-500 group-hover:text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-white group-hover:text-blue-600'}`}>
            <FileText className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
            <p className={`text-sm font-black truncate uppercase italic tracking-tighter ${dark ? 'text-slate-200' : 'text-slate-900'}`}>{name}</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{details}</p>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-500 group-hover:translate-x-2 transition-all" />
    </div>
);

export default RecordCard;
