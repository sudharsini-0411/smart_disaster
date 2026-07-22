import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const reportDisaster = async (disasterData) => {
  const res = await api.post('/disasters/report', disasterData);
  return res.data;
};

export const getAllDisasters = async () => {
  const res = await api.get('/disasters/all');
  return res.data;
};

export const updateDisasterStatus = async (id, status) => {
  const res = await api.patch(`/disasters/${id}/status`, { status });
  return res.data;
};

export const getAllTeams = async () => {
  const res = await api.get('/teams/all');
  return res.data;
};

export const assignTeam = async (disasterId, teamId) => {
  const res = await api.post('/disasters/assign-team', { disasterId, teamId });
  return res.data;
};

export const getNearbyTeams = async (latitude, longitude) => {
  const res = await api.get('/teams/nearby', {
    params: { lat: latitude, lng: longitude, distance: 5000000 }
  });
  return res.data;
};

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => reject(error)
      );
    }
  });
};
