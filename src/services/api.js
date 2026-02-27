import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'https://southeast-three-librarian-helmet.trycloudflare.com/api' });

API.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('holiUser') || 'null');
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
    return config;
});

export default API;
