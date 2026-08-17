import api from './axios.js';

export const getDriverStandings = (season = '2026') =>
  api.get(`/api/standings/drivers?season=${season}`).then(r => r.data);

export const getConstructorStandings = (season = '2026') =>
  api.get(`/api/standings/constructors?season=${season}`).then(r => r.data);

export const getDriverPointsHistory = driverId =>
  api.get(`/api/standings/drivers/history/${driverId}`).then(r => r.data);
