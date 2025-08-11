import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = 'http://localhost:3000/api';
let DEBUG = true;

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Enhanced cookie debug function
const debugCookies = () => {
  if (DEBUG) {
    console.log('[COOKIE DEBUG] Current cookies:', {
      token: Cookies.get('token'),
      user: Cookies.get('user'),
      allCookies: document.cookie,
      timestamp: new Date().toISOString(),
    });
  }
};

apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    if (DEBUG) {
      console.log(`[API REQUEST] ${config.method?.toUpperCase()} to ${config.url}`, {
        headers: config.headers,
        data: config.data,
      });
      debugCookies();
    }
    return config;
  },
  (error) => {
    if (DEBUG) {
      console.log('[API REQUEST ERROR]', error);
      debugCookies();
    }
    return Promise.reject(error);
  }
);

// Debug logger
const debugLog = (message, data = null) => {
  if (DEBUG) {
    console.log(`[API Debug] ${message}`, data || '');
  }
};
// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    if (DEBUG) {
      console.log(`[API RESPONSE] from ${response.config.url}`, {
        status: response.status,
        data: response.data,
      });
      debugCookies();
    }
    return response;
  },
  (error) => {
    if (DEBUG) {
      console.log('[API RESPONSE ERROR]', {
        status: error.response?.status,
        message: error.message,
        response: error.response?.data,
      });
      debugCookies();
    }
    
    if (error.response?.status === 401) {
      if (DEBUG) console.log('[AUTH] Clearing cookies due to 401');
      Cookies.remove('token');
      Cookies.remove('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

const handleResponse = (response) => {
  if (response.status === 204) return undefined;
  return response.data;
};


// Helper function for FormData requests
const createFormDataRequest = (url, method, formData) => {
  debugLog(`Creating FormData request: ${method} ${url}`);
  return apiClient({
    url,
    method,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }).then(handleResponse);
};


export const api = {
  // Auth
login: async (credentials) => {
  if (DEBUG) {
    console.log('[AUTH] Attempting login with:', credentials);
    debugCookies();
  }
  
  try {
    const response = await apiClient.post('/users/login', credentials);
    const { token, user } = response.data.data; // Corrected to response.data.data
    
    if (!token || !user) {
      throw new Error('Invalid login response: token or user missing');
    }

    if (DEBUG) {
      console.log('[AUTH] Login response:', response.data);
      console.log('[AUTH] Setting cookies...');
    }
    
    Cookies.set('token', token, { 
      expires: 1,
      secure: false,
      sameSite: 'Strict',
      path: '/',
    });
    debugCookies();
    
    Cookies.set('user', JSON.stringify(user), {
      expires: 1,
      secure: false,
      sameSite: 'Strict',
      path: '/',
    });
    debugCookies();

    if (DEBUG) {
      console.log('[AUTH] Cookies after set:');
      debugCookies();
    }
    
    return response.data;
  } catch (error) {
    if (DEBUG) {
      console.log('[AUTH] Login failed:', error);
      debugCookies();
    }
    throw error;
  }
},
register: async (userData) => {
  if (DEBUG) console.log('[API Debug] Attempting registration', { email: userData.email, name: userData.name });
  try {
    const response = await apiClient.post('/users/register', userData);
    const { token, user } = response.data.data; // Corrected to response.data.data
    
    if (!token || !user) {
      throw new Error('Invalid registration response: token or user missing');
    }

    Cookies.set('token', token, { 
      expires: 1, 
      secure: false, 
      sameSite: 'Strict',
      path: '/',
    });
    debugCookies();
    Cookies.set('user', JSON.stringify(user), { 
      expires: 1, 
      secure: false, 
      sameSite: 'Strict',
      path: '/',
    });
    debugCookies();
    return response.data;
  } catch (error) {
    if (DEBUG) console.log('[API Debug] Registration failed:', error);
    throw error;
  }
},
  logout: async () => {
    if (DEBUG) console.log('[API Debug] Attempting logout');
    try {
      await apiClient.post('/users/logout');
      Cookies.remove('token');
      Cookies.remove('user');
      debugCookies();
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Logout failed:', error);
      throw error;
    }
  },
  getProfile: async () => {
    if (DEBUG) console.log('[API Debug] Fetching user profile');
    try {
      const response = await apiClient.get('/users/me');
      return response.data;
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Profile fetch failed:', error);
      throw error;
    }
  },
  getUsers: async (page, limit) => {
    if (DEBUG) console.log('[API Debug] Fetching user profile');
    try {
      const response = await apiClient.get(`/users?page=${page}?limit=${limit}`)
      console.log(response)
      return response.data
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Profile fetch failed:', error);
      throw error; 
    }
  },
    // --- Products ---
  getProducts: async (params = {}) => {
    debugLog('Fetching products', params);
    const response = await apiClient.get('/products', { params });
    return handleResponse(response);
  },

  getProduct: async (id) => {
    debugLog('Fetching product', { id });
    const response = await apiClient.get(`/products/${id}`);
    return handleResponse(response);
  },

  createProduct: async (formData) => {
    debugLog('Creating product');
    return createFormDataRequest('/products', 'POST', formData);
  },

  updateProduct: async (id, formData) => {
    debugLog('Updating product', { id });
    return createFormDataRequest(`/products/${id}`, 'PUT', formData);
  },
  createOrder: async (orderData) => {
    if (DEBUG) console.log('[API Debug] Creating order', { orderData });
    try {
      const response = await apiClient.post('/orders', orderData);
      return handleResponse(response);
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Order creation failed:', error);
      throw error;
    }
  },

  deleteProduct: async (id) => {
    debugLog('Deleting product', { id });
    const response = await apiClient.delete(`/products/${id}`);
    return handleResponse(response);
  },
  // Cart
  getCart: async () => {
    if (DEBUG) console.log('[API Debug] Fetching cart');
    return apiClient.get('/cart').then(handleResponse);
  },
  addToCart: async (productId, quantity = 1) => {
    if (DEBUG) console.log('[API Debug] Adding to cart', { productId, quantity });
    return apiClient.post('/cart/add', { productId, quantity }).then(handleResponse);
  },
  updateCartItem: async (itemId, quantity) => {
    if (DEBUG) console.log('[API Debug] Updating cart item', { itemId, quantity });
    return apiClient.put(`/cart/items/${itemId}`, { quantity }).then(handleResponse);
  },
  removeFromCart: async (itemId) => {
    if (DEBUG) console.log('[API Debug] Removing from cart', { itemId });
    return apiClient.delete(`/cart/items/${itemId}`).then(handleResponse);
  },
  clearCart: async () => {
    if (DEBUG) console.log('[API Debug] Clearing cart');
    return apiClient.delete('/cart').then(handleResponse);
  },
  getOrdersByUser: async(id)=>{
    try {
      const response = await apiClient.get(`/users/${id}/order`)
      return handleResponse(response)
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Fetching users with orders failed:', error);
      throw error;
    }
  },
  // Orders
  getOrdersWithUsers: async ({ page = 1, limit = 10, search = '', role = 'all' } = {}) => {
    if (DEBUG) console.log('[API Debug] Fetching users with orders', { page, limit, search, role });
    try {
      const response = await apiClient.get('/users/with-orders', {
        params: { page, limit, search, role },
      });
      return handleResponse(response);
    } catch (error) {
      if (DEBUG) console.log('[API Debug] Fetching users with orders failed:', error);
      throw error;
    }
  },
};

export const debugAPI = {
  setDebugMode: (enabled) => {
    DEBUG = enabled;
  },
  testConnection: async () => {
    try {
      const response = await apiClient.get('/health').then(handleResponse);
      if (DEBUG) console.log('[API Debug] API Health Check:', response);
      return response;
    } catch (error) {
      if (DEBUG) console.log('[API Debug] API Health Check Failed:', error.message);
      throw error;
    }
  },
};


