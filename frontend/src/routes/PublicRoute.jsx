import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ROUTE_PATHS from '../constants/routePaths';
import LoadingSpinner from '../components/feedback/LoadingSpinner';

/**
 * PublicRoute Guard
 * Restricts logged-in users from visiting auth pages like login.
 * Redirects them to their respective dashboards based on role.
 */
export const PublicRoute = () => {
  const { isAuthenticated, role, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-bg-base">
        <LoadingSpinner size="large" tip="Verifying session status..." />
      </div>
    );
  }

  if (isAuthenticated) {
    // Redirect to respective listings depending on role
    switch (role) {
      case 'SUPER_ADMIN':
        return <Navigate to={ROUTE_PATHS.SUPER_ADMIN.ORGANIZATIONS} replace />;
      case 'ORG_ADMIN':
        return <Navigate to={ROUTE_PATHS.ORG_ADMIN.FEATURE_FLAGS} replace />;
      case 'END_USER':
        return <Navigate to={ROUTE_PATHS.END_USER.CHECK_FEATURE} replace />;
      default:
        return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
    }
  }

  return <Outlet />;
};

export default PublicRoute;
