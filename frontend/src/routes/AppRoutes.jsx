import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ROUTE_PATHS from "../constants/routePaths";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";
import LoadingSpinner from "../components/feedback/LoadingSpinner";

// Lazy-loaded Layouts
const MainLayout = lazy(() => import("../layouts/MainLayout"));
const AuthLayout = lazy(() => import("../layouts/AuthLayout"));

const NotFound = lazy(() => import("../pages/NotFound"));
const Unauthorized = lazy(() => import("../pages/Unauthorized"));

// Super Admin Pages
const SuperAdminLogin = lazy(() => import("../pages/super-admin/Login"));
const SuperAdminOrganizations = lazy(
  () => import("../pages/super-admin/Organizations"),
);

// Org Admin Pages
const OrgAdminLogin = lazy(() => import("../pages/admin/Login"));
const OrgAdminSignup = lazy(() => import("../pages/admin/Signup"));
const OrgAdminFeatures = lazy(() => import("../pages/admin/Features"));

// End User Pages
const CheckFeature = lazy(() => import("../pages/user/CheckFeature"));

/**
 * AppRoutes
 * Configuration file mapping application endpoints to components.
 * Enforces authentication and authorization logic using route guards.
 */
export const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#F8FAFC]">
          <LoadingSpinner
            size="large"
            tip="Loading Feature Flag Management Modules..."
          />
        </div>
      }
    >
      <Routes>
        {/* Redirection fallback from root to login */}
        <Route path="/" element={<Navigate to={ROUTE_PATHS.ORG_ADMIN.LOGIN} replace />} />

        {/* Public Routes - Wrapped in AuthLayout and PublicRoute Guard */}
        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={ROUTE_PATHS.LOGIN} element={<Navigate to={ROUTE_PATHS.ORG_ADMIN.LOGIN} replace />} />
            <Route
              path={ROUTE_PATHS.SUPER_ADMIN.LOGIN}
              element={<SuperAdminLogin />}
            />
            <Route
              path={ROUTE_PATHS.ORG_ADMIN.LOGIN}
              element={<OrgAdminLogin />}
            />
            <Route
              path={ROUTE_PATHS.ORG_ADMIN.SIGNUP}
              element={<OrgAdminSignup />}
            />
          </Route>
        </Route>

        {/* Protected Routes - Authenticated users only */}
        <Route element={<ProtectedRoute />}>
          {/* Main Layout wrapper for pages requiring sidebar/header */}
          <Route element={<MainLayout />}>
            {/* Super Admin Protected Pages */}
            <Route element={<RoleBasedRoute allowedRoles={["SUPER_ADMIN"]} />}>
              <Route
                path={ROUTE_PATHS.SUPER_ADMIN.DASHBOARD}
                element={
                  <Navigate
                    to={ROUTE_PATHS.SUPER_ADMIN.ORGANIZATIONS}
                    replace
                  />
                }
              />
              <Route
                path={ROUTE_PATHS.SUPER_ADMIN.ORGANIZATIONS}
                element={<SuperAdminOrganizations />}
              />
            </Route>

            {/* Org Admin Protected Pages */}
            <Route element={<RoleBasedRoute allowedRoles={["ORG_ADMIN"]} />}>
              <Route
                path={ROUTE_PATHS.ORG_ADMIN.DASHBOARD}
                element={
                  <Navigate to={ROUTE_PATHS.ORG_ADMIN.FEATURE_FLAGS} replace />
                }
              />
              <Route
                path={ROUTE_PATHS.ORG_ADMIN.FEATURE_FLAGS}
                element={<OrgAdminFeatures />}
              />
            </Route>

            {/* End User Protected Pages */}
            <Route element={<RoleBasedRoute allowedRoles={["END_USER"]} />}>
              <Route
                path={ROUTE_PATHS.END_USER.CHECK_FEATURE}
                element={<CheckFeature />}
              />
            </Route>

            {/* Unauthorized view */}
            <Route path={ROUTE_PATHS.UNAUTHORIZED} element={<Unauthorized />} />
          </Route>
        </Route>

        {/* Catch-all NotFound Route */}
        <Route path={ROUTE_PATHS.NOT_FOUND} element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
