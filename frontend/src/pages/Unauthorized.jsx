import { useNavigate } from 'react-router-dom';
import { LockOutlined } from '@ant-design/icons';
import AppButton from '../components/common/AppButton';
import ROUTE_PATHS from '../constants/routePaths';
import useAuth from '../hooks/useAuth';

export const Unauthorized = () => {
  const navigate = useNavigate();
  const { role, logout } = useAuth();

  const handleGoHome = () => {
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
    <div className="flex flex-col items-center justify-center p-12 text-center max-w-lg mx-auto h-[60vh]">
      <div className="h-16 w-16 rounded-full bg-danger/10 text-danger flex items-center justify-center text-3xl mb-6">
        <LockOutlined />
      </div>
      <h1 className="text-2xl font-bold text-text-base m-0">Access Denied</h1>
      <p className="text-sm text-text-muted mt-3 leading-relaxed">
        You don't have permission to access this page. Your account role (<span className="font-mono text-xs px-1.5 py-0.5 bg-slate-100 border rounded text-slate-700 font-semibold">{role}</span>) is restricted from viewing this module.
      </p>

      <div className="mt-8 flex gap-3">
        <AppButton variant="outline" onClick={logout}>
          Sign Out
        </AppButton>
        <AppButton variant="primary" onClick={handleGoHome}>
          Go to Dashboard
        </AppButton>
      </div>
    </div>
  );
};

export default Unauthorized;
