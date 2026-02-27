import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://backend-flax-theta-16.vercel.app/api',
});

API.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('holiUser') || 'null');
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
    return config;
});

export default API;
