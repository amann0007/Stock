import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  signup: (username, email, password, confirmPassword) =>
    api.post('/auth/signup', { username, email, password, confirmPassword }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getCurrentUser: () =>
    api.get('/auth/user')
};

// Stock APIs
export const stockAPI = {
  searchStock: (symbol) =>
    api.get(`/stock/search?symbol=${symbol}`),
  getHistoricalData: (symbol, interval = '60min') =>
    api.get(`/stock/history?symbol=${symbol}&interval=${interval}`)
};

// Watchlist APIs
export const watchlistAPI = {
  addWatchlist: (symbol) =>
    api.post('/watchlist/add', { symbol }),
  removeWatchlist: (symbol) =>
    api.post('/watchlist/remove', { symbol }),
  getWatchlist: () =>
    api.get('/watchlist')
};

// Transaction APIs
export const transactionAPI = {
  submitTransaction: (symbol, type, quantity, price) =>
    api.post('/transaction/submit', { 
      symbol: String(symbol),
      type: String(type),
      quantity: Number(quantity),
      price: Number(price)
    }),
  getUserTransactions: () =>
    api.get('/transaction/user'),
  getAllTransactions: () =>
    api.get('/transaction/all'),
  approveTransaction: (transactionId) =>
    api.post(`/transaction/approve/${transactionId}`),
  rejectTransaction: (transactionId, reason) =>
    api.post(`/transaction/reject/${transactionId}`, { reason })
};

export default api;
