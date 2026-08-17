import api from './axios.js';

export const getHistoryByYear = year => api.get(`/api/history?year=${year}`).then(r => r.data);
export const getAllChampionships = () => api.get('/api/history/all').then(r => r.data);
