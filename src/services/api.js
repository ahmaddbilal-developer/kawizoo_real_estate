import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle token refresh on 401
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refresh_token');
                const response = await axios.post(`${API_URL}/auth/token/refresh/`, {
                    refresh: refreshToken,
                });

                const { access } = response.data;
                localStorage.setItem('access_token', access);

                originalRequest.headers.Authorization = `Bearer ${access}`;
                return api(originalRequest);
            } catch (refreshError) {
                // Refresh failed, logout user
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                window.location.href = '/signin';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export const authService = {
    register: async (userData) => {
        const response = await api.post('/auth/register/', userData);
        if (response.data.tokens) {
            localStorage.setItem('access_token', response.data.tokens.access);
            localStorage.setItem('refresh_token', response.data.tokens.refresh);
        }
        return response.data;
    },

    login: async (username, password) => {
        const response = await api.post('/auth/login/', { username, password });
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    },

    getCurrentUser: async () => {
        const response = await api.get('/auth/user/');
        return response.data;
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('access_token');
    },
};

export const propertyService = {
    getAll: async () => {
        const response = await api.get('/properties/');
        return response.data;
    },
    getById: async (id) => {
        const response = await api.get(`/properties/${id}/`);
        return response.data;
    },
};

export const blogService = {
    getAll: async () => {
        const response = await api.get('/blog-posts/');
        return response.data;
    },
    getById: async (id) => {
        const response = await api.get(`/blog-posts/${id}/`);
        return response.data;
    },
};

export const agentService = {
    getAll: async () => {
        const response = await api.get('/agents/');
        return response.data;
    },
};

export const favoriteService = {
    getAll: async () => {
        const response = await api.get('/favorites/');
        return response.data;
    },

    toggle: async (propertyId) => {
        const response = await api.post('/favorites/toggle/', { property: propertyId });
        return response.data;
    },
};

export default api;

