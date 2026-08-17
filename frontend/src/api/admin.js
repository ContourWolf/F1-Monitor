import api from './axios.js';

export const adminLogin = (username, password) =>
  api.post('/api/admin/login', { username, password }).then(r => r.data);

export const getAdminRaces = () => api.get('/api/admin/races').then(r => r.data);

export const addRaceResults = (raceId, data) =>
  api.post(`/api/admin/races/${raceId}/results`, data).then(r => r.data);

export const updateRaceStatus = (raceId, status) =>
  api.put(`/api/admin/races/${raceId}/status`, { status }).then(r => r.data);
