import api from './api';

export const generateHooks = (payload) => api.post('/api/tools/hooks', payload);
export const generateCaptions = (payload) => api.post('/api/tools/captions', payload);
export const generateHashtags = (payload) => api.post('/api/tools/hashtags', payload);
export const rewriteScript = (payload) => api.post('/api/tools/rewrite', payload);
export const shortenScript = (payload) => api.post('/api/tools/shorten', payload);
export const generateIdeas = (payload) => api.post('/api/tools/ideas', payload);
export const translateScript = (payload) => api.post('/api/tools/translate', payload);
