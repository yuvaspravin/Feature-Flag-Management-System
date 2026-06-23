import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import ROUTE_PATHS from '../../constants/routePaths';
import AppButton from '../../components/common/AppButton';
import AppInput from '../../components/forms/AppInput';
import FormWrapper from '../../components/forms/FormWrapper';
import toast from '../../utils/notification';

// Validation schema using Zod
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const SuperAdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [apiError, setApiError] = useState(null);

  // Check redirect path
  const from = location.state?.from?.pathname || '';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setApiError(null);
    try {
      // Call the login context function with the target role type
      const loggedInUser = await login(data.email, data.password, 'SUPER_ADMIN');
      
      toast.success('Login Successful', 'Welcome to Super Admin panel');

      if (from) {
        navigate(from, { replace: true });
        return;
      }

      // Navigate dynamically depending on role returned by backend response / JWT payload
      if (loggedInUser?.role === 'SUPER_ADMIN') {
        navigate(ROUTE_PATHS.SUPER_ADMIN.ORGANIZATIONS, { replace: true });
      } else if (loggedInUser?.role === 'ORG_ADMIN') {
        navigate(ROUTE_PATHS.ORG_ADMIN.FEATURE_FLAGS, { replace: true });
      } else {
        navigate(ROUTE_PATHS.END_USER.CHECK_FEATURE, { replace: true });
      }
    } catch (err) {
      const errorMsg = err?.message || 'Login failed. Please check your credentials.';
      setApiError(errorMsg);
      toast.error('Authentication Error', errorMsg);
    }
  };

  return (
    <div className="w-full max-w-[440px] mx-auto p-4 select-none">
      <div className="bg-white p-8 sm:p-10 rounded-custom border border-slate-200/80 shadow-custom-md space-y-6">
        {/* Project Logo & Name */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm">
              F
            </span>
            <span className="font-bold text-xl tracking-tight text-text-base">
              Feature Flag Management
            </span>
          </div>
          <h2 className="text-lg font-extrabold text-text-base mt-2 m-0 tracking-tight">
            Super Admin Login
          </h2>
        </div>

        {apiError && (
          <div className="p-3 bg-danger/10 border border-danger/25 text-danger rounded-custom-sm text-xs font-semibold text-center select-text">
            {apiError}
          </div>
        )}

        <FormWrapper onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <AppInput
            label="Email Address"
            type="email"
            placeholder="e.g. admin@featureflag.com"
            registration={register("email")}
            error={errors.email}
            required
          />

          <AppInput
            label="Password"
            type="password"
            placeholder="••••••••"
            registration={register("password")}
            error={errors.password}
            required
          />

          <AppButton
            type="submit"
            variant="primary"
            className="w-full h-11 font-bold text-xs mt-2"
            isLoading={isSubmitting}
          >
            Login
          </AppButton>
        </FormWrapper>

        {/* Demo Credentials Box */}
        <div className="pt-2 border-t border-slate-100">
          <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-custom-sm text-xs">
            <div className="font-bold text-text-base mb-2 flex items-center gap-1.5">
              <span>🔑</span> Demo Credentials
            </div>
            <div className="space-y-2 text-text-muted">
              <div>
                <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Email</span>
                <span className="font-mono text-text-base select-text">admin@featureflag.com</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Password</span>
                <span className="font-mono text-text-base select-text">Admin@123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminLogin;
