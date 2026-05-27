import React from 'react';

const Skeleton = ({ className = '', variant = 'rect' }) => {
    const variants = {
        rect: 'rounded-xl',
        circle: 'rounded-full',
        card: 'rounded-3xl border border-slate-100 bg-white p-8'
    };

    return (
        <div
            className={`animate-pulse bg-slate-100 ${variants[variant]} ${className}`}
        />
    );
};

export const TimelineSkeleton = () => (
    <div className="space-y-12">
        {[1, 2, 3].map(i => (
            <div key={i} className="relative pl-20">
                <Skeleton className="absolute left-0 top-1 w-12 h-12" variant="rect" />
                <div className="card p-8 border-transparent shadow-sm">
                    <div className="flex justify-between mb-6">
                        <div className="w-1/2">
                            <Skeleton className="h-4 w-20 mb-3" />
                            <Skeleton className="h-8 w-full" />
                        </div>
                    </div>
                    <Skeleton className="h-20 w-full mb-8" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
        ))}
    </div>
);

export default Skeleton;
