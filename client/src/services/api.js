const API_URL = '/api';

export const apiFetch = async (endpoint, options = {}) => {
    const token = localStorage.getItem('medisync_token');

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    console.log(`[API Request] ${options.method || 'GET'} ${API_URL}${endpoint}`);

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');

    if (!response.ok) {
        let errorMessage = 'API request failed';
        if (isJson) {
            const error = await response.json();
            errorMessage = error.message || errorMessage;
        } else {
            errorMessage = `Server Error: ${response.status} ${response.statusText}`;
        }
        throw new Error(errorMessage);
    }

    return isJson ? response.json() : response.text();
};
