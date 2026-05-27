import React from 'react';
import { TimelineSkeleton } from '../../../components/ui/Skeleton';
import { Search, ListFilter, AlertTriangle, Plus, FileUp, Database } from 'lucide-react';
import Button from '../../../components/ui/Button';

const TimelineHeader = ({
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    filterSeverity,
    setFilterSeverity,
    isClinician,
    setIsAddModalOpen,
    onExport,
    onSeed,
    seeding
}) => {
    return (
        <div className="px-10 py-10 border-b border-slate-50 bg-slate-50/50 flex flex-col xl:flex-row justify-between items-center gap-10">
            <div className="flex flex-wrap items-center gap-6 w-full xl:w-auto">
                {/* Modern Enterprise Search */}
                <div className="relative flex-1 min-w-[350px] group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                        <Search className="w-5 h-5" />
                    </div>
                    <input
                        type="search"
                        placeholder="Search clinical registry..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-16 pl-16 pr-8 bg-white border border-slate-200 rounded-3xl text-[11px] font-black uppercase tracking-tight focus:ring-8 focus:ring-blue-600/5 focus:border-blue-600/50 transition-all outline-none shadow-sm group-hover:shadow-md"
                    />
                </div>

                {/* Filter Grid */}
                <div className="flex flex-wrap gap-4">
                    <div className="relative group">
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="h-16 pl-8 pr-16 bg-white border border-slate-200 rounded-3xl text-[10px] font-black uppercase tracking-widest outline-none appearance-none focus:ring-8 focus:ring-blue-600/5 transition-all min-w-[180px] cursor-pointer hover:border-slate-300 shadow-sm"
                        >
                            <option value="All">All Classifications</option>
                            <option value="consultation">Encounters</option>
                            <option value="medication">Pharmaceutical</option>
                            <option value="lab">Diagnostic Lab</option>
                        </select>
                        <ListFilter className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" />
                    </div>

                    <div className="relative group">
                        <select
                            value={filterSeverity}
                            onChange={(e) => setFilterSeverity(e.target.value)}
                            className="h-16 pl-8 pr-16 bg-white border border-slate-200 rounded-3xl text-[10px] font-black uppercase tracking-widest outline-none appearance-none focus:ring-8 focus:ring-blue-600/5 transition-all min-w-[180px] cursor-pointer hover:border-slate-300 shadow-sm"
                        >
                            <option value="All">All severities</option>
                            <option value="Critical">Critical Only</option>
                            <option value="Moderate">Moderate</option>
                            <option value="Low">Stable</option>
                        </select>
                        <AlertTriangle className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none group-hover:text-rose-500 transition-colors" />
                    </div>
                </div>
            </div>

            {/* Action Matrix */}
            <div className="flex items-center gap-4 w-full xl:w-auto">
                <Button
                    variant="outline"
                    size="lg"
                    onClick={onExport}
                    className="flex-1 xl:flex-none h-16 px-8 rounded-3xl border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 gap-3 text-[10px] font-black tracking-widest"
                >
                    <FileUp className="w-5 h-5" /> EXPORT CSV
                </Button>

                {isClinician && (
                    <>
                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={onSeed}
                            disabled={seeding}
                            className="flex-1 xl:flex-none h-16 px-8 rounded-3xl bg-slate-900 text-white hover:bg-slate-800 gap-3 text-[10px] font-black tracking-widest active:scale-95"
                        >
                            <Database className={`w-5 h-5 ${seeding ? 'animate-spin' : ''}`} /> {seeding ? 'SYNCHING...' : 'SEED ANALYTICS'}
                        </Button>
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex-1 xl:flex-none h-16 px-10 rounded-3xl bg-blue-600 shadow-2xl shadow-blue-500/30 hover:bg-blue-700 hover:shadow-blue-500/40 gap-4 text-[11px] font-black tracking-[0.1em] active:scale-95 translate-y-[-2px] hover:translate-y-[-4px] transition-all"
                        >
                            <Plus className="w-6 h-6" /> INITIALIZE NODE
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
};

export default TimelineHeader;
