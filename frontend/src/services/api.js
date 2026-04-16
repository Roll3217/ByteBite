// API Service Configuration
// Handles all API calls using Axios

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// AUTH API CALLS
// ============================================
export const authAPI = {
  signup: (name, email, password) => 
    api.post('/auth/signup', { name, email, password }),
  
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  getProfile: () => 
    api.get('/auth/profile'),
  
  updateProfile: (name, email) => 
    api.put('/auth/profile', { name, email })
};

// ============================================
// FOOD API CALLS
// ============================================
export const foodAPI = {
  getAllFoods: (category = null) => 
    api.get('/foods', { params: { category } }),
  
  getFoodById: (id) => 
    api.get(`/foods/${id}`),
  
  searchFoods: (query) => 
    api.get('/foods/search', { params: { query } }),
  
  getCategories: () => 
    api.get('/foods/categories'),
  
  getPopularFoods: () => 
    api.get('/foods/popular'),
  
  addFood: (formData) => 
    api.post('/foods', formData, { 
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  
  updateFood: (id, formData) => 
    api.put(`/foods/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  
  deleteFood: (id) => 
    api.delete(`/foods/${id}`)
};

// ============================================
// CART API CALLS
// ============================================
export const cartAPI = {
  getCart: () => 
    api.get('/cart'),
  
  addToCart: (foodId, quantity) => 
    api.post('/cart', { foodId, quantity }),
  
  updateQuantity: (cartId, quantity) => 
    api.put(`/cart/${cartId}`, { quantity }),
  
  removeFromCart: (cartId) => 
    api.delete(`/cart/${cartId}`),
  
  clearCart: () => 
    api.delete('/cart'),
  
  getCartTotal: () => 
    api.get('/cart/total')
};

// ============================================
// ORDER API CALLS
// ============================================
export const orderAPI = {
  placeOrder: (address, items = []) => 
    api.post('/orders', { address, items }),
  
  getMyOrders: () => 
    api.get('/orders'),
  
  getOrderById: (orderId) => 
    api.get(`/orders/${orderId}`),
  
  updateOrderStatus: (orderId, status) => 
    api.put(`/orders/${orderId}/status`, { status }),
  
  cancelOrder: (orderId) => 
    api.delete(`/orders/${orderId}`)
};

// ============================================
// ADMIN API CALLS
// ============================================
export const adminAPI = {
  getDashboard: () => 
    api.get('/admin/dashboard'),
  
  getAllOrders: () => 
    api.get('/admin/orders'),
  
  getAllUsers: () => 
    api.get('/admin/users'),
  
  getSalesReport: (startDate, endDate) => 
    api.get('/admin/sales-report', { 
      params: { startDate, endDate } 
    })
};

export default api;
