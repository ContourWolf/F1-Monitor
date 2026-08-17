import api from './axios.js';

export const getTeams = () => api.get('/api/teams').then(r => r.data);
export const getTeam = id => api.get(`/api/teams/${id}`).then(r => r.data);
