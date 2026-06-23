import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import ROUTE_PATHS from '../../constants/routePaths';
import AppButton from '../../components/common/AppButton';
import AppInput from '../../components/forms/AppInput';
import AppSelect from '../../components/forms/AppSelect';
import FormWrapper from '../../components/forms/FormWrapper';
import toast from '../../utils/notification';
import organizationService from '../../services/organization.service';

// Validation schema using Zod
const signupSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  organizationId: z.string().min(1, 'Organization is required').refine((val) => {
    const num = Number(val);
    return !isNaN(num) && Number.isInteger(num) && num > 0;
  }, 'Invalid organization selected'),
});

export const OrgAdminSignup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [publicEndpointMissing, setPublicEndpointMissing] = useState(false);

  // Try to load organizations to check public endpoint availability
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await organizationService.getPublicOrganizations();
        if (response && response.success && Array.isArray(response.data)) {
          setOrganizations(response.data);
        } else if (Array.isArray(response)) {
          setOrganizations(response);
        } else {
          console.warn('Unexpected API response format for public organizations list', response);
          setPublicEndpointMissing(true);
        }
      } catch (err) {
        console.warn(
          'Developer Warning: Failed to fetch public organizations list. ' +
          'A lightweight public endpoint (e.g., GET /api/organizations/public or GET /api/organizations/list) ' +
          'returning only { id, name } is required on the backend instead of hardcoding IDs.',
          err
        );
        setPublicEndpointMissing(true);
      }
    };
    fetchOrganizations();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      organizationId: '',
    },
  });

  const onSubmit = async (data) => {
    setApiError(null);
    try {
      await signup({
        name: data.name,
        email: data.email,
        password: data.password,
        organizationId: Number(data.organizationId),
      });
      
      toast.success('Registration Successful', 'Account created. Please log in.');
      navigate(ROUTE_PATHS.ORG_ADMIN.LOGIN);
    } catch (err) {
      const errorMsg = err?.message || 'Registration failed. Please verify input fields.';
      setApiError(errorMsg);
      toast.error('Registration Error', errorMsg);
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
            Admin Registration
          </h2>
        </div>

        {apiError && (
          <div className="p-3 bg-danger/10 border border-danger/25 text-danger rounded-custom-sm text-xs font-semibold text-center select-text">
            {apiError}
          </div>
        )}

        <FormWrapper onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <AppInput
            label="Full Name"
            type="text"
            placeholder="e.g. John Doe"
            registration={register("name")}
            error={errors.name}
            required
          />

          <AppInput
            label="Email Address"
            type="email"
            placeholder="e.g. admin@yourorg.com"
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

          <AppSelect
            label="Organization"
            name="organizationId"
            registration={register("organizationId")}
            error={errors.organizationId}
            options={[
              { value: '', label: publicEndpointMissing ? 'Failed to load organizations' : 'Select Organization' },
              ...organizations.map((org) => ({
                value: String(org.id),
                label: org.name,
              })),
            ]}
            required
          />

          <AppButton
            type="submit"
            variant="primary"
            className="w-full h-11 font-bold text-xs mt-2"
            isLoading={isSubmitting}
          >
            Sign Up
          </AppButton>
        </FormWrapper>

        {/* Login Redirect Link */}
        <div className="text-center pt-2">
          <p className="text-xs text-text-muted m-0 font-medium">
            Already have an account?{' '}
            <Link
              to={ROUTE_PATHS.ORG_ADMIN.LOGIN}
              className="text-primary hover:text-primary-hover font-bold hover:underline transition-smooth"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrgAdminSignup;
