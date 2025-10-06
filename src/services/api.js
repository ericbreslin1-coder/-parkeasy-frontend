import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Parking Spots API
export const parkingAPI = {
  getAllSpots: () => api.get('/parking'),
  createSpot: (spotData) => api.post('/parking', spotData),
  updateSpot: (id, spotData) => api.put(`/parking/${id}`, spotData),
  deleteSpot: (id) => api.delete(`/parking/${id}`),
};

// Reviews API
export const reviewsAPI = {
  getReviewsBySpot: (spotId) => api.get(`/reviews/spot/${spotId}`),
  createReview: (reviewData) => api.post('/reviews', reviewData),
  updateReview: (id, reviewData) => api.put(`/reviews/${id}`, reviewData),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
};

// Admin API
export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  toggleUserStatus: (id) => api.put(`/admin/users/${id}/toggle-status`),
  getAllReviews: () => api.get('/admin/reviews'),
  getStats: () => api.get('/admin/stats'),
};

export default api;
