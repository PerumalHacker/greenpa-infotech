import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api.service';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initialize auth state from localStorage
    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (savedToken && savedUser) {
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    // Login function
    const login = async (credentials) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.login(credentials);

            const { user: userData, token: authToken } = response.data;

            setUser(userData);
            setToken(authToken);

            // Save to localStorage
            localStorage.setItem('token', authToken);
            localStorage.setItem('user', JSON.stringify(userData));

            setLoading(false);
            return { success: true, user: userData };
        } catch (err) {
            setLoading(false);
            setError(err.message || 'Login failed');
            return { success: false, error: err.message };
        }
    };

    // Register function
    const register = async (userData) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.register(userData);

            const { user: newUser, token: authToken } = response.data;

            setUser(newUser);
            setToken(authToken);

            // Save to localStorage
            localStorage.setItem('token', authToken);
            localStorage.setItem('user', JSON.stringify(newUser));

            setLoading(false);
            return { success: true, user: newUser };
        } catch (err) {
            setLoading(false);
            setError(err.message || 'Registration failed');
            return { success: false, error: err.message };
        }
    };

    // Logout function
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    // Update profile function
    const updateProfile = async (userData) => {
        try {
            setLoading(true);
            setError(null);

            const response = await authAPI.updateProfile(userData);
            const updatedUser = response.data.user;

            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));

            setLoading(false);
            return { success: true, user: updatedUser };
        } catch (err) {
            setLoading(false);
            setError(err.message || 'Profile update failed');
            return { success: false, error: err.message };
        }
    };

    // Check if user is admin
    const isAdmin = () => {
        return user?.role === 'admin';
    };

    // Check if user is authenticated
    const isAuthenticated = () => {
        return !!token && !!user;
    };

    const value = {
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        updateProfile,
        isAdmin,
        isAuthenticated
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
