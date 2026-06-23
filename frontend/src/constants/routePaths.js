/**
 * Standard Routing Constants
 * Prevents hardcoding route strings across components.
 */
export const ROUTE_PATHS = {
  LOGIN: '/login',
  
  SUPER_ADMIN: {
    LOGIN: '/super-admin/login',
    DASHBOARD: '/super-admin/dashboard',
    ORGANIZATIONS: '/super-admin/organizations',
  },
  
  ORG_ADMIN: {
    LOGIN: '/admin/login',
    SIGNUP: '/admin/signup',
    DASHBOARD: '/admin/dashboard',
    FEATURE_FLAGS: '/admin/feature-flags',
  },
  
  END_USER: {
    CHECK_FEATURE: '/user/check-feature',
  },
  
  UNAUTHORIZED: '/unauthorized',
  NOT_FOUND: '*',
};

export default ROUTE_PATHS;
