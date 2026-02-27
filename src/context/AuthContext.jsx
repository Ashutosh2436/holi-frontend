import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('holiUser')); }
        catch { return null; }
    });
    const [loading, setLoading] = useState(false);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const { data } = await API.post('/auth/login', { email, password });
            setUser(data);
            localStorage.setItem('holiUser', JSON.stringify(data));
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Login failed' };
        } finally { setLoading(false); }
    };

    const register = async (name, email, password) => {
        setLoading(true);
        try {
            const { data } = await API.post('/auth/register', { name, email, password });
            setUser(data);
            localStorage.setItem('holiUser', JSON.stringify(data));
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Registration failed' };
        } finally { setLoading(false); }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('holiUser');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
