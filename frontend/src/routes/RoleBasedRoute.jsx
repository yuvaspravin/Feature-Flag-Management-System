import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ROUTE_PATHS from '../constants/routePaths';

/**
 * RoleBasedRoute Guard
 * Limits route access to specific user roles (e.g. SUPER_ADMIN, ORG_ADMIN, END_USER).
 * Redirects unauthorized users to the /unauthorized page.
 */
export const RoleBasedRoute = ({ allowedRoles = [] }) => {
  const { role } = useAuth();

  const isAuthorized = allowedRoles.includes(role);

  if (!isAuthorized) {
    return <Navigate to={ROUTE_PATHS.UNAUTHORIZED} replace />;
  }

  return <Outlet />;
};

export default RoleBasedRoute;
