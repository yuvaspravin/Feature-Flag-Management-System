import { useState, useEffect, useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusOutlined } from '@ant-design/icons';

// Services, Hooks & Sub-components
import featureService from '../../services/feature.service';
import useModal from '../../hooks/useModal';
import FeatureTable from './components/FeatureTable';
import FeatureForm from './components/FeatureForm';

// Reusable Layout & UI elements
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import AppButton from '../../components/common/AppButton';
import ConfirmDialog from '../../components/feedback/ConfirmDialog';
import DashboardCard from '../../components/common/DashboardCard';
import SearchInput from '../../components/forms/SearchInput';
import toast from '../../utils/notification';

// Validation Schema using Zod
const featureSchema = z.object({
  name: z.string().min(1, 'Feature Name is required').max(50, 'Too long'),
  key: z
    .string()
    .min(1, 'Feature Key is required')
    .regex(/^[a-z0-9_]+$/, 'Key must contain lowercase alphanumeric characters and underscores only')
    .max(50, 'Too long'),
  description: z.string().max(200, 'Description is too long').optional(),
  status: z.boolean().default(false),
});

export const Features = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState('');
  const [editId, setEditId] = useState(null);
  const [targetFeature, setTargetFeature] = useState(null);

  const { isOpen: isModalOpen, open: openModal, close: closeModal } = useModal(false);
  const { isOpen: isConfirmOpen, open: openConfirm, close: closeConfirm } = useModal(false);

  const isEditMode = !!editId;

  // React Hook Form
  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(featureSchema),
    defaultValues: { name: '', key: '', description: '', status: false },
  });

  const nameVal = watch('name');

  // Real-time slug key generation from Name in Create Mode
  useEffect(() => {
    if (!isEditMode && nameVal) {
      const slug = nameVal
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
      setValue('key', slug, { shouldValidate: true });
    }
  }, [nameVal, setValue, isEditMode]);

  const getFriendlyName = (key) => {
    if (!key) return '';
    return key
      .split(/[_-]/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await featureService.getFeatures();
      const rawList = res?.data || [];
      const formattedList = rawList.map((item) => ({
        ...item,
        name: getFriendlyName(item?.featureKey),
        status: item?.enabled ? 'ENABLED' : 'DISABLED',
        createdDate: item?.createdAt?.split('T')[0] || '2026-06-22',
        updatedDate: item?.updatedAt?.split('T')[0] || '2026-06-22',
      }));
      setFeatures(formattedList);
    } catch (err) {
      toast.error('Data Load Failure', err?.message || 'Failed to retrieve feature flags.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [loadData]);

  // Safe search logic utilizing optional chaining and fallback strings
  const filteredData = useMemo(() => {
    let result = [...features];
    if (searchVal) {
      const query = searchVal.toLowerCase().trim();
      result = result.filter(
        (f) =>
          (f?.name || '').toLowerCase().includes(query) ||
          (f?.featureKey || '').toLowerCase().includes(query)
      );
    }
    return result;
  }, [features, searchVal]);

  const handleOpenCreateModal = () => {
    setEditId(null);
    reset({ name: '', key: '', description: '', status: false });
    openModal();
  };

  const handleOpenEditModal = (flag) => {
    setEditId(flag.id);
    reset({
      name: flag?.name || '',
      key: flag?.featureKey || '',
      description: flag?.description || `Release flag for ${flag?.featureKey}`,
      status: flag?.enabled === true,
    });
    openModal();
  };

  const handleOpenDeleteConfirm = (flag) => {
    setTargetFeature(flag);
    openConfirm();
  };

  const handleFormSubmit = async (data) => {
    try {
      if (isEditMode) {
        await featureService.updateFeature(editId, data);
        toast.success('Feature Flag Updated', `"${data.name}" successfully updated.`);
      } else {
        await featureService.createFeature(data);
        toast.success('Feature Flag Created', `"${data.name}" successfully registered.`);
      }
      closeModal();
      loadData(true);
    } catch (err) {
      toast.error('Submission Error', err?.message || 'Operation failed.');
    }
  };

  const handleDeleteSubmit = async () => {
    if (!targetFeature) return;
    try {
      await featureService.deleteFeature(targetFeature.id);
      toast.success('Feature Flag Deleted', `"${targetFeature.name}" was permanently removed.`);
      closeConfirm();
      setTargetFeature(null);
      loadData(true);
    } catch (err) {
      toast.error('Operation Failure', err?.message || 'Failed to delete flag.');
    }
  };

  const handleToggleStatus = async (flagId, flagName, featureKey, enabled) => {
    try {
      await featureService.toggleFeatureStatus(flagId, featureKey, enabled);
      toast.success(
        'Status Flipped',
        `"${flagName}" is now ${!enabled ? 'Enabled' : 'Disabled'}`
      );
      loadData(true);
    } catch (err) {
      toast.error('Toggle Failure', err?.message || 'Failed to flip flag status.');
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Feature Flags Console"
        description="Release toggle endpoints and override routing values in real-time."
        breadcrumbs={[{ label: 'Home' }, { label: 'Admin' }, { label: 'Feature Flags' }]}
        action={
          <AppButton
            variant="primary"
            size="sm"
            onClick={handleOpenCreateModal}
            className="text-xs h-9 font-semibold flex items-center gap-1.5"
          >
            <PlusOutlined /> Create Flag
          </AppButton>
        }
      />

      <DashboardCard className="p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <SearchInput
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onClear={() => setSearchVal('')}
            placeholder="Search feature flags..."
            className="max-w-xs"
          />
        </div>

        <FeatureTable
          dataSource={filteredData}
          loading={loading}
          onEdit={handleOpenEditModal}
          onDelete={handleOpenDeleteConfirm}
          onToggleStatus={handleToggleStatus}
        />
      </DashboardCard>

      <FeatureForm
        isOpen={isModalOpen}
        onClose={() => {
          closeModal();
          reset();
        }}
        isEditMode={isEditMode}
        onSubmit={handleSubmit(handleFormSubmit)}
        register={register}
        errors={errors}
        control={control}
        isSubmitting={isSubmitting}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={closeConfirm}
        onConfirm={handleDeleteSubmit}
        title="Delete Release Toggle?"
        message={`Are you sure you want to delete "${targetFeature?.name}"?`}
      />
    </PageContainer>
  );
};

export default Features;
