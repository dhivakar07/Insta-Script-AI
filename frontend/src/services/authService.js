import api from './api';

export const registerUser = (payload) => api.post('/api/auth/register', payload);
export const loginUser = (payload) => api.post('/api/auth/login', payload);
export const fetchMe = () => api.get('/api/auth/me');
export const updateSettings = (payload) => api.patch('/api/auth/settings', payload);
export const changePassword = (payload) => api.patch('/api/auth/password', payload);
