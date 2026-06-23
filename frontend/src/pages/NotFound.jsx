import { useNavigate } from 'react-router-dom';
import AppButton from '../components/common/AppButton';
import ROUTE_PATHS from '../constants/routePaths';
import useAuth from '../hooks/useAuth';

export const NotFound = () => {
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  const handleGoBack = () => {
    if (!isAuthenticated) {
      navigate(ROUTE_PATHS.LOGIN, { replace: true });
      return;
    }

    switch (role) {
      case 'SUPER_ADMIN':
        navigate(ROUTE_PATHS.SUPER_ADMIN.DASHBOARD, { replace: true });
        break;
      case 'ORG_ADMIN':
        navigate(ROUTE_PATHS.ORG_ADMIN.DASHBOARD, { replace: true });
        break;
      case 'END_USER':
        navigate(ROUTE_PATHS.END_USER.CHECK_FEATURE, { replace: true });
        break;
      default:
        navigate(ROUTE_PATHS.LOGIN, { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center">
      <div className="h-20 w-20 rounded-2xl bg-primary-light flex items-center justify-center text-primary text-4xl font-extrabold mb-6 animate-pulse-status">
        404
      </div>
      <h1 className="text-3xl font-extrabold text-text-base tracking-tight m-0">Page Not Found</h1>
      <p className="text-text-muted mt-3 max-w-md text-sm leading-relaxed">
        The link you followed may be broken or the page might have been removed. Let's get you back on track.
      </p>
      
      <div className="mt-8 flex gap-4">
        <AppButton variant="outline" onClick={() => navigate(-1)}>
          Go Back
        </AppButton>
        <AppButton variant="primary" onClick={handleGoBack}>
          Go Home
        </AppButton>
      </div>
    </div>
  );
};

export default NotFound;
