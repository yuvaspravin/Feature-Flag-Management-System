/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/auth.service';

// Initialize context
export const AuthContext = createContext(null);

/**
 * AuthProvider
 * Arrow function provider wrapping application routes under authentication contexts.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session from localStorage on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem('vanguard_user');
        const storedToken = localStorage.getItem('vanguard_token');
        
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
        }
      } catch (err) {
        console.error('Session initialization failure', err);
        localStorage.removeItem('vanguard_user');
        localStorage.removeItem('vanguard_token');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    setToken(null);
  }, []);

  // Set up unauthorized event listeners (API errors)
  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth-unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('auth-unauthorized', handleUnauthorized);
    };
  }, [logout]);

  // Login handler delegating to proper authService API endpoint
  const login = useCallback(async (email, password, targetRole) => {
    setIsLoading(true);
    try {
      let response;
      if (targetRole === 'SUPER_ADMIN') {
        response = await authService.superAdminLogin(email, password);
      } else {
        response = await authService.adminLogin(email, password);
      }
      
      localStorage.setItem('vanguard_token', response.token);
      localStorage.setItem('vanguard_user', JSON.stringify(response.user));
      
      setUser(response.user);
      setToken(response.token);
      setIsLoading(false);
      return response.user;
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  }, []);

  // Signup handler delegating to authService API endpoint
  const signup = useCallback(async (payload) => {
    setIsLoading(true);
    try {
      const response = await authService.adminSignup(payload);
      setIsLoading(false);
      return response;
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  }, []);

  const value = {
    token,
    user, // keeping user for backwards-compatibility with some files if any
    currentUser: user,
    isAuthenticated: !!user,
    isLoading,
    role: user?.role || null,
    organizationId: user?.organizationId || null,
    login,
    logout,
    signup,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
