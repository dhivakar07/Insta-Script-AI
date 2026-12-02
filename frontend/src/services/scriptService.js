import api from './api';

export const generateScript = (payload) => api.post('/api/scripts/generate', payload);
export const saveScript = (payload) => api.post('/api/scripts/save', payload);
export const fetchHistory = (saved = false) =>
  api.get('/api/scripts/history', { params: saved ? { saved: true } : {} });
export const fetchStats = () => api.get('/api/scripts/stats');
export const fetchScript = (id) => api.get(`/api/scripts/${id}`);
export const deleteScript = (id) => api.delete(`/api/scripts/${id}`);
