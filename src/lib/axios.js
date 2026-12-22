import axios from 'axios';

import { currentUser } from './session';

// La caché sin conexión se separa por usuario
const cacheKey = url => `kiopos_cache:${currentUser()?.id ?? 'anon'}:${url}`;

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
    // FormData debe salir sin Content-Type manual: el navegador/Axios agrega
    // multipart/form-data con el boundary correcto para que PHP reciba $_FILES.
    if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
        if (config.headers && typeof config.headers.delete === 'function') {
            config.headers.delete('Content-Type');
        } else if (config.headers) {
            delete config.headers['Content-Type'];
            delete config.headers['content-type'];
        }
    }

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
            localStorage.setItem(cacheKey(response.config.url), JSON.stringify(response.data));
        }
    } catch (_) {}
    return response;
}, error => {
    const config = error.config || {};

    // Sesión vencida o revocada: limpiar y volver al login (el catálogo público no se toca)
    if (error.response?.status === 401 && config.url !== '/login' && localStorage.getItem('kiopos_token')) {
        localStorage.removeItem('kiopos_token');
        localStorage.removeItem('kiopos_user');
        if (!window.location.pathname.startsWith('/catalogo-kiopos')) window.location.assign('/login');
    }
    const isNetworkError = !error.response && config.method === 'get';
    if (isNetworkError && ['/products', '/pos/data'].includes(config.url)) {
        try {
            const cached = localStorage.getItem(cacheKey(config.url));
            if (cached) return Promise.resolve({ data: JSON.parse(cached), status: 200, statusText: 'Cached', headers: {}, config, offlineCache: true });
        } catch (_) {}
    }
    return Promise.reject(error);
});

export default api;
