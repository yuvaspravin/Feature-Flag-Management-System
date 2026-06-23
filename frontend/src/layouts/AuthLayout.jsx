import { Outlet } from "react-router-dom";

/**
 * AuthLayout
 * Shared viewport wrapper for public authentication routes.
 * Centers the login cards and displays decorative branding details.
 */
export const AuthLayout = () => {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Premium background decorative shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="w-full flex justify-center z-10 animate-fade-in">
        <Outlet />
      </div>

      <div className="mt-8 text-center text-xs text-text-muted z-10">
        &copy; {new Date().getFullYear()} Feature Flag Management. All rights
        reserved. Built with React 19 & Tailwind.
      </div>
    </div>
  );
};

export default AuthLayout;
