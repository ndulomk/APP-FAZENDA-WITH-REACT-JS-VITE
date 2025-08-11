import { create } from 'zustand';
import Cookies from 'js-cookie';
import { api } from '../services/api';

const debugCookies = () => {
  console.log('[STORE COOKIE DEBUG]', {
    token: Cookies.get('token'),
    user: Cookies.get('user'),
    allCookies: document.cookie,
    timestamp: new Date().toISOString(),
  });
};

const useUserStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  // Initialize store from cookies
  initialize: () => {
    const token = Cookies.get('token');
    const userCookie = Cookies.get('user');
    
    console.log('[STORE INIT] Checking cookies...');
    debugCookies();
    
    try {
      const user = userCookie && userCookie !== 'undefined' ? JSON.parse(userCookie) : null;
      set({ user, isAuthenticated: !!token });
      console.log('[STORE INIT] Initial state:', { user, isAuthenticated: !!token });
    } catch (e) {
      console.error('[STORE INIT] Error parsing user cookie:', e);
      Cookies.remove('user');
      set({ user: null, isAuthenticated: false });
    }
  },

  login: (userData) => {
    console.log('[STORE LOGIN] Setting user data:', userData);
    try {
      set({ user: userData, isAuthenticated: true });
      debugCookies();
    } catch (e) {
      console.error('[STORE LOGIN] Error setting user data:', e);
    }
  },

  logout: () => {
    console.log('[STORE LOGOUT] Clearing auth state');
    Cookies.remove('token');
    Cookies.remove('user');
    set({ user: null, isAuthenticated: false });
    debugCookies();
  },

  checkAuth: async () => {
    console.log('[STORE CHECK AUTH] Starting auth check');
    set({ loading: true });
    debugCookies();
    
    try {
      const token = Cookies.get('token');
      if (token) {
        console.log('[STORE CHECK AUTH] Token found, verifying...');
        const response = await api.getProfile();
        const user = response.data; // Adjust based on actual response structure
        
        Cookies.set('user', JSON.stringify(user), {
          expires: 1,
          secure: false,
          sameSite: 'Strict',
          path: '/',
        });
        
        set({ user, isAuthenticated: true, loading: false });
        console.log('[STORE CHECK AUTH] Auth valid, user:', user);
      } else {
        console.log('[STORE CHECK AUTH] No token found');
        set({ user: null, isAuthenticated: false, loading: false });
      }
    } catch (error) {
      console.error('[STORE CHECK AUTH] Error verifying auth:', error);
      Cookies.remove('token');
      Cookies.remove('user');
      set({ user: null, isAuthenticated: false, loading: false });
    }
    
    debugCookies();
  },
}));

// Call initialize immediately to set initial state
useUserStore.getState().initialize();

export default useUserStore;