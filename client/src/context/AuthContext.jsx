import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('medisync_token');
        if (token) {
            apiFetch('/auth/profile')
                .then(userData => {
                    if (userData && !userData.message) {
                        setUser(userData);
                    } else {
                        throw new Error('Invalid user data');
                    }
                })
                .catch(() => {
                    localStorage.removeItem('medisync_token');
                    setUser(null);
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            // Delay slightly to avoid sync setState warning in some lint rules
            const timer = setTimeout(() => setLoading(false), 0);
            return () => clearTimeout(timer);
        }
    }, []);

    const login = async (email, password) => {
        const response = await apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        localStorage.setItem('medisync_token', response.access_token);
        setUser(response.user);
        return response.user;
    };

    const register = async (userData) => {
        const response = await apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        return response;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('medisync_token');
    };

    const updateProfile = async (data) => {
        const response = await apiFetch('/auth/profile', {
            method: 'PUT',
            body: JSON.stringify(data)
        });
        const newUser = await apiFetch('/auth/profile');
        setUser(newUser);
        return response;
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, updateProfile, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
