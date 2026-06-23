import axiosInstance from '../api/axiosInstance';

/**
 * Authentication Service Client
 * Handles logging in, token caching, and session clearing by talking to the live Express server.
 */
export const authService = {
  /**
   * Performs Super Admin authentication against Express API
   * @param {string} email 
   * @param {string} password 
   */
  superAdminLogin: async (email, password) => {
    const res = await axiosInstance.post('/auth/super-admin/login', { email, password });
    if (res && res.success && res.data) {
      return {
        token: res.data.token,
        user: res.data.user,
      };
    }
    throw new Error(res?.message || 'Super Admin login failed.');
  },

  /**
   * Performs Organization Admin authentication against Express API
   * @param {string} email 
   * @param {string} password 
   */
  adminLogin: async (email, password) => {
    const res = await axiosInstance.post('/auth/login', { email, password });
    if (res && res.success && res.data) {
      return {
        token: res.data.token,
        user: res.data.user,
      };
    }
    throw new Error(res?.message || 'Admin login failed.');
  },

  /**
   * Performs Organization Admin registration against Express API
   * @param {object} payload 
   */
  adminSignup: async ({ name, email, password, organizationId }) => {
    const res = await axiosInstance.post('/auth/signup', {
      name,
      email,
      password,
      organizationId: Number(organizationId),
    });
    if (res && res.success) {
      return res;
    }
    throw new Error(res?.message || 'Registration failed.');
  },

  /**
   * Clears local authentication state
   */
  logout: async () => {
    localStorage.removeItem('vanguard_token');
    localStorage.removeItem('vanguard_user');
    return Promise.resolve(true);
  }
};

export default authService;
