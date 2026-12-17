import axios from 'axios';

const api = axios.create({
    // Cambia esto por la URL local de tu API en Laragon (ej: http://api-kiopos.test/api o http://localhost/api-kiopos/public/api)
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://contectservicios-com.us.stackstaging.com/kiopos-api/public/api', 
    //baseURL: 'http://127.0.0.1:8000/api', 
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Interceptor opcional: Inyectar automáticamente el token de Passport si el usuario está logueado
api.interceptors.request.use(config => {
    const token = localStorage.getItem('kiopos_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Conserva datos de consulta recientes para que el POS pueda abrirse durante cortes breves.
api.interceptors.response.use(response => {
    try {
        if (response.config.method === 'get' && ['/products', '/pos/data'].includes(response.config.url)) {
            localStorage.setItem('kiopos_cache:' + response.config.url, JSON.stringify(response.data));
            localStorage.setItem('kiopos_cache_time:' + response.config.url, String(Date.now()));
        }
    } catch (_) {}
    return response;
}, error => {
    const config = error.config || {};
    const isNetworkError = !error.response && config.method === 'get';
    if (isNetworkError && ['/products', '/pos/data'].includes(config.url)) {
        try {
            const cached = localStorage.getItem('kiopos_cache:' + config.url);
            if (cached) return Promise.resolve({ data: JSON.parse(cached), status: 200, statusText: 'Cached', headers: {}, config, offlineCache: true });
        } catch (_) {}
    }
    return Promise.reject(error);
});

export default api;
