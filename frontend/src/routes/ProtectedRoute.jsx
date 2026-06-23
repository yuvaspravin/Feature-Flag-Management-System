import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ROUTE_PATHS from '../constants/routePaths';
import LoadingSpinner from '../components/feedback/LoadingSpinner';

/**
 * ProtectedRoute Guard
 * Restricts access to authenticated users only.
 * Redirects unauthenticated users to the correct login path.
 */
export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading, role } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-bg-base">
        <LoadingSpinner size="large" tip="Authenticating session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    // Intelligently choose which login page to redirect to based on path
    let targetLoginRoute = ROUTE_PATHS.LOGIN;
    
    if (location.pathname.startsWith('/super-admin')) {
      targetLoginRoute = ROUTE_PATHS.SUPER_ADMIN.LOGIN;
    } else if (location.pathname.startsWith('/admin')) {
      targetLoginRoute = ROUTE_PATHS.ORG_ADMIN.LOGIN;
    }

    return <Navigate to={targetLoginRoute} state={{ from: location }} replace />;
  }

  // Enforce role isolation
  const path = location.pathname;
  if (role === 'SUPER_ADMIN') {
    if (!path.startsWith('/super-admin') && path !== ROUTE_PATHS.UNAUTHORIZED) {
      return <Navigate to={ROUTE_PATHS.UNAUTHORIZED} replace />;
    }
  } else if (role === 'ORG_ADMIN') {
    if (!path.startsWith('/admin') && path !== ROUTE_PATHS.UNAUTHORIZED) {
      return <Navigate to={ROUTE_PATHS.UNAUTHORIZED} replace />;
    }
  } else if (role === 'END_USER') {
    if (!path.startsWith('/user') && path !== ROUTE_PATHS.UNAUTHORIZED) {
      return <Navigate to={ROUTE_PATHS.UNAUTHORIZED} replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
