import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import Button from './ui/Button';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Critical Runtime Error Captured:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[400px] flex flex-col items-center justify-center p-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl animate-fade">
                    <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-rose-100">
                        <AlertTriangle className="w-8 h-8" />
                    </div>
                    <h2 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">Module Collision Detected</h2>
                    <p className="text-sm font-medium text-slate-500 text-center max-w-md mb-8 leading-relaxed uppercase tracking-tight">
                        A critical runtime exception occurred during rendering. This could be due to malformed API payloads or state inconsistencies.
                    </p>
                    <div className="flex gap-4">
                        <Button
                            variant="primary"
                            onClick={() => window.location.reload()}
                            className="bg-blue-600 shadow-blue-200"
                        >
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Force System Reset
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => this.setState({ hasError: false })}
                        >
                            Try Recovery
                        </Button>
                    </div>
                    {process.env.NODE_ENV === 'development' && (
                        <div className="mt-8 p-4 bg-slate-900 rounded-xl w-full max-w-2xl overflow-auto border-l-4 border-rose-600">
                            <code className="text-[10px] text-rose-200 font-mono">
                                {this.state.error?.toString()}
                            </code>
                        </div>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
