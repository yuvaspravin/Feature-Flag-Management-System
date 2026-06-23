import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Custom hook to access Authentication Context states and triggers.
 * Ensures the component consuming context is wrapped under AuthProvider.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be consumed within an AuthProvider component hierarchy.');
  }
  return context;
};

export default useAuth;
