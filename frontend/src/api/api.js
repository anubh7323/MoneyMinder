import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Proxy handles localhost:5000
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add User ID header if available
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('moneyMinderUser'));
    if (user && user._id) {
        config.headers['x-user-id'] = user._id;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;
