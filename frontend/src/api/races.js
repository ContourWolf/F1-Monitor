import api from './axios.js';

export const getRaces = (season = '2026') => api.get(`/api/races?season=${season}`).then(r => r.data);
export const getRace = id => api.get(`/api/races/${id}`).then(r => r.data);
export const getSeasons = () => api.get('/api/races/seasons').then(r => r.data);
