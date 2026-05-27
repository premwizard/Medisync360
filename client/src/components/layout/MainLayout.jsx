import React from 'react';

const MainLayout = ({ children, title, subtitle }) => {
    return (
        <div className="main-container animate-fade">
            <div className="mb-8">
                {title && <h1 className="page-title">{title}</h1>}
                {subtitle && <p className="text-normal opacity-70">{subtitle}</p>}
            </div>
            <div className="space-y-6">
                {children}
            </div>
        </div>
    );
};

export default MainLayout;
