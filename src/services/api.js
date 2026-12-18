import axios from 'axios';
import { API_URL } from '@/config';

import { store } from '@/store';
import { setToken, logout } from '@/store/authSlice';
import { startLoading, stopLoading } from '@/store/loadingSlice';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

api.interceptors.request.use((config) => {
    if (config.headers['X-Loading'] !== 'false') {
        store.dispatch(startLoading());
    }

    const token = store.getState().auth.token;

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => {
        if (response.config.headers['X-Loading'] !== 'false') {
            store.dispatch(stopLoading());
        }

        return response;
    },
    (error) => {
        store.dispatch(stopLoading());

        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refreshToken");
            return axios.post(`${API_URL}/auth/refresh`, { refreshToken }, { withCredentials: true })
                .then(({ data }) => {
                    store.dispatch(setToken(data.accessToken));
                    if (data.refreshToken){
                        localStorage.setItem("refreshToken", data.refreshToken);
                    }
                    
                    originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
                    return api(originalRequest);
                })
                .catch((refreshError) => {
                    store.dispatch(logout());
                    window.location.href = '/';
                    return Promise.reject(refreshError);
                });
        }

        return Promise.reject(error);
    }
);

export default api;