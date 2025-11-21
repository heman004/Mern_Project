import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// For demo purposes, using a fixed user ID
const USER_ID = 'demo-user-123';

export const apiService = {
  // Health check
  healthCheck: () => api.get('/health'),
  
  // Products
  getProducts: () => api.get('/products'),
  
  // Shops
  getShops: () => api.get('/shops'),
  
  // Prices
  getPrices: () => api.get('/prices'),
  
  // Orders
  getOrders: () => api.get(`/orders/${USER_ID}`),
  createOrder: (orderData) => api.post('/orders', { ...orderData, userId: USER_ID }),
  deleteOrder: (orderId) => api.delete(`/orders/${orderId}`),
  clearAllOrders: () => api.delete(`/orders/user/${USER_ID}`),
  
  // Seed data
  seedData: () => api.post('/seed'),
};

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    if (error.code === 'ECONNREFUSED') {
      console.log('Backend server is not running');
    }
    return Promise.reject(error);
  }
);

export default api;