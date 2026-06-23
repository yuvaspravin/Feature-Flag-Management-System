import { useState, useEffect } from 'react';
import { WarningOutlined, FolderOpenOutlined } from '@ant-design/icons';
import useOrganizations from '../../hooks/useOrganizations';
import useFeatureCheck from '../../hooks/useFeatureCheck';
import useAuth from '../../hooks/useAuth';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import AppButton from '../../components/common/AppButton';
import DashboardCard from '../../components/common/DashboardCard';
import SkeletonLoader from '../../components/feedback/SkeletonLoader';
import toast from '../../utils/notification';

export const CheckFeature = () => {
  const { user } = useAuth();
  const { organizations, loading: orgsLoading } = useOrganizations();
  const { check, loading: checkLoading, result, error: checkError } = useFeatureCheck();

  const [selectedOrgId, setSelectedOrgId] = useState('');
  const [featureKey, setFeatureKey] = useState('');
  const [hasEvaluated, setHasEvaluated] = useState(false);

  const orgList = organizations;

  useEffect(() => {
    const targetId = user?.organizationId
      ? user.organizationId.toString()
      : orgList.length > 0
      ? orgList[0].id.toString()
      : '';
    
    if (targetId && targetId !== selectedOrgId) {
      const timer = setTimeout(() => {
        setSelectedOrgId(targetId);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [user, orgList, selectedOrgId]);

  const handleEvaluate = async (e) => {
    e.preventDefault();
    if (!selectedOrgId) {
      toast.warning('Input Required', 'Please select an organization.');
      return;
    }
    if (!featureKey.trim()) {
      toast.warning('Input Required', 'Please enter a feature key.');
      return;
    }

    setHasEvaluated(true);
    await check(selectedOrgId, featureKey.trim());
  };

  return (
    <PageContainer>
      <PageHeader
        title="Check Feature State"
        description="Query live toggle status for environments."
        breadcrumbs={[{ label: 'Home' }, { label: 'User' }, { label: 'Check Feature' }]}
      />

      <div className="max-w-xl mx-auto space-y-6">
        <DashboardCard className="p-6">
          <form onSubmit={handleEvaluate} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Select Organization
              </label>
              <select
                value={selectedOrgId}
                onChange={(e) => setSelectedOrgId(e.target.value)}
                disabled={orgsLoading}
                className="w-full text-sm border border-slate-200 bg-white px-3 py-2.5 h-11 font-semibold rounded-custom-sm text-text-base hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary transition-smooth cursor-pointer"
              >
                <option value="">Select Organization</option>
                {orgList.map((org) => (
                  <option key={org.id} value={org.id}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Feature Key
              </label>
              <input
                type="text"
                value={featureKey}
                onChange={(e) => setFeatureKey(e.target.value)}
                placeholder="e.g. stripe_checkout_integration"
                className="w-full text-sm border border-slate-200 bg-white px-3 py-2.5 h-11 font-medium rounded-custom-sm text-text-base hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary transition-smooth"
                required
              />
            </div>

            <AppButton
              type="submit"
              variant="primary"
              className="w-full h-11 font-bold text-xs"
              isLoading={checkLoading}
              disabled={!selectedOrgId || !featureKey}
            >
              Check Status
            </AppButton>
          </form>
        </DashboardCard>

        {/* Simplified Result Output */}
        {hasEvaluated && (
          <div className="animate-fade-in text-left">
            {checkLoading ? (
              <div className="bg-white border border-slate-200/80 rounded-custom p-6 shadow-custom-sm space-y-4">
                <SkeletonLoader variant="line" count={1} />
              </div>
            ) : checkError ? (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-custom p-4 text-xs font-semibold flex items-center gap-1.5">
                <WarningOutlined className="text-red-600 text-sm" /> {checkError}
              </div>
            ) : result ? (
              <div className="space-y-4">
                {result.enabled ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-custom p-5 shadow-custom-sm flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-wider mb-1 m-0">Feature Key</p>
                      <h4 className="text-sm font-mono font-bold m-0">{result.featureKey}</h4>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 text-xs font-extrabold uppercase bg-emerald-500 text-white rounded-full leading-none shadow-sm shrink-0 select-none">
                      Enabled
                    </span>
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 text-slate-800 rounded-custom p-5 shadow-custom-sm flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1 m-0">Feature Key</p>
                      <h4 className="text-sm font-mono font-bold m-0">{result.featureKey}</h4>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 text-xs font-extrabold uppercase bg-slate-300 text-slate-700 rounded-full leading-none shrink-0 select-none">
                      Disabled
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-custom p-6 text-center text-xs font-semibold text-text-muted flex items-center justify-center gap-1.5">
                <FolderOpenOutlined className="text-slate-400 text-sm" /> Feature key not found.
              </div>
            )}
          </div>
        )}
      </div>
    </PageContainer>
  );
};

export default CheckFeature;
