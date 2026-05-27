import React, { useState } from 'react';

const LoginTest = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [consoleLogs, setConsoleLogs] = useState([]);

    const addLog = (msg, data = null) => {
        const logEntry = {
            time: new Date().toLocaleTimeString(),
            message: msg,
            data: data ? JSON.stringify(data, null, 2) : null
        };
        setConsoleLogs(prev => [logEntry, ...prev]);
        console.log(msg, data || '');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setError(null);

        const payload = { email, password };
        addLog('Initiating login request...', payload);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const status = response.status;
            const statusText = response.statusText;
            addLog(`Response Received: ${status} ${statusText}`);

            const contentType = response.headers.get('content-type');
            let data;
            if (contentType && contentType.includes('application/json')) {
                data = await response.json();
            } else {
                data = await response.text();
            }

            addLog('Response Body:', data);

            if (response.ok) {
                setResult(data);
            } else {
                setError(data.message || data || 'Login failed');
            }
        } catch (err) {
            addLog('Fetch Error:', err.message);
            setError(`Network Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto bg-gray-50 min-h-screen">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Auth System Connection Test</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                    <h2 className="text-lg font-semibold mb-4">Credentials</h2>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="test@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="******"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-2 rounded-lg font-semibold text-white transition-colors ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
                                }`}
                        >
                            {loading ? 'Testing...' : 'Run Login Test'}
                        </button>
                    </form>

                    {/* Result Box */}
                    <div className="mt-6">
                        <h2 className="text-lg font-semibold mb-2">Status Result</h2>
                        {result && (
                            <div className="p-4 bg-green-100 border border-green-300 text-green-800 rounded-lg animate-fade-in">
                                <p className="font-bold flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    Success! Backend Connected.
                                </p>
                                <p className="text-sm mt-1">Logged in as: <span className="font-mono">{result.user?.email}</span></p>
                            </div>
                        )}
                        {error && (
                            <div className="p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg animate-shake">
                                <p className="font-bold flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                    Backend Error (500)
                                </p>
                                <p className="text-sm mt-1">Message: {error}</p>
                                <div className="mt-2 text-xs opacity-75 border-t border-red-200 pt-2">
                                    <strong>Troubleshooting:</strong>
                                    <ul className="list-disc ml-4 mt-1">
                                        <li>Is Flask running on port 5000?</li>
                                        <li>Is MongoDB service started?</li>
                                        <li>Check Flask terminal for traceback.</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                        {!result && !error && !loading && (
                            <div className="p-4 bg-gray-100 border border-gray-300 text-gray-600 rounded-lg italic">
                                No test run yet.
                            </div>
                        )}
                    </div>
                </div>

                {/* Log Section */}
                <div className="bg-gray-900 text-green-400 p-6 rounded-xl shadow-md border border-gray-800 font-mono text-xs overflow-hidden flex flex-col h-[500px]">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                        <h2 className="text-sm font-semibold text-gray-300">Live Connection Logs</h2>
                        <button onClick={() => setConsoleLogs([])} className="text-gray-500 hover:text-gray-300">Clear</button>
                    </div>
                    <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                        {consoleLogs.length === 0 && <p className="text-gray-600">Waiting for activity...</p>}
                        {consoleLogs.map((log, i) => (
                            <div key={i} className="border-l-2 border-gray-700 pl-3">
                                <div className="flex gap-2">
                                    <span className="text-gray-500">[{log.time}]</span>
                                    <span className="font-bold">{log.message}</span>
                                </div>
                                {log.data && (
                                    <pre className="mt-1 text-blue-300 opacity-90 overflow-x-auto">
                                        {log.data}
                                    </pre>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginTest;
