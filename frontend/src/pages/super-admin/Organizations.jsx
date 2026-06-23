import { useState, useEffect, useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusOutlined } from '@ant-design/icons';

// Services, Hooks & Sub-components
import organizationService from '../../services/organization.service';
import useModal from '../../hooks/useModal';
import OrganizationTable from './components/OrganizationTable';
import OrganizationForm from './components/OrganizationForm';

// Layout & Reusable UI elements
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import AppButton from '../../components/common/AppButton';
import ConfirmDialog from '../../components/feedback/ConfirmDialog';
import DashboardCard from '../../components/common/DashboardCard';
import SearchInput from '../../components/forms/SearchInput';
import toast from '../../utils/notification';

// Validation schema using Zod
const orgSchema = z.object({
  name: z.string().min(1, 'Organization Name is required').max(50, 'Too long'),
});

export const Organizations = () => {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState('');
  const [editId, setEditId] = useState(null);
  const [targetOrg, setTargetOrg] = useState(null);

  const { isOpen: isModalOpen, open: openModal, close: closeModal } = useModal(false);
  const { isOpen: isConfirmOpen, open: openConfirm, close: closeConfirm } = useModal(false);

  const isEditMode = !!editId;

  // React Hook Form
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(orgSchema),
    defaultValues: { name: '' },
  });

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await organizationService.getOrganizations();
      setOrganizations(res?.data || []);
    } catch (err) {
      toast.error('Data Load Failure', err?.message || 'Failed to retrieve organizations.');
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
    let result = [...organizations];
    if (searchVal) {
      const query = searchVal.toLowerCase().trim();
      result = result.filter((o) => (o?.name || '').toLowerCase().includes(query));
    }
    return result;
  }, [organizations, searchVal]);

  const handleOpenCreateModal = () => {
    setEditId(null);
    reset({ name: '' });
    openModal();
  };

  const handleOpenEditModal = (org) => {
    setEditId(org.id);
    reset({ name: org?.name || '' });
    openModal();
  };

  const handleOpenDeleteConfirm = (org) => {
    setTargetOrg(org);
    openConfirm();
  };

  const handleFormSubmit = async (data) => {
    try {
      if (isEditMode) {
        await organizationService.updateOrganization(editId, data);
        toast.success('Organization Updated', `"${data.name}" successfully updated.`);
      } else {
        await organizationService.createOrganization(data);
        toast.success('Organization Created', `"${data.name}" successfully registered.`);
      }
      closeModal();
      loadData(true);
    } catch (err) {
      if (err?.status === 404 || err?.status === 405) {
        console.error('Endpoint PUT /api/organizations/:id is not implemented on the backend.', err);
      } else {
        toast.error('Submission Error', err?.message || 'Operation failed.');
      }
    }
  };

  const handleDeleteSubmit = async () => {
    if (!targetOrg) return;
    try {
      await organizationService.deleteOrganization(targetOrg.id);
      toast.success('Organization Deleted', `"${targetOrg.name}" removed from registry.`);
      closeConfirm();
      setTargetOrg(null);
      loadData(true);
    } catch (err) {
      if (err?.status === 404 || err?.status === 405) {
        console.error('Endpoint DELETE /api/organizations/:id is not implemented on the backend.', err);
      } else {
        toast.error('Operation Failure', err?.message || 'Failed to delete organization.');
      }
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Organizations Console"
        description="Provision customer tenant profiles and manage access parameters."
        breadcrumbs={[{ label: 'Home' }, { label: 'Super Admin' }, { label: 'Organizations' }]}
        action={
          <AppButton
            variant="primary"
            size="sm"
            onClick={handleOpenCreateModal}
            className="text-xs h-9 font-semibold flex items-center gap-1.5"
          >
            <PlusOutlined /> Create Organization
          </AppButton>
        }
      />

      <DashboardCard className="p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <SearchInput
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onClear={() => setSearchVal('')}
            placeholder="Search organizations..."
            className="max-w-xs"
          />
        </div>

        <OrganizationTable
          dataSource={filteredData}
          loading={loading}
          onEdit={handleOpenEditModal}
          onDelete={handleOpenDeleteConfirm}
        />
      </DashboardCard>

      <OrganizationForm
        isOpen={isModalOpen}
        onClose={() => {
          closeModal();
          reset();
        }}
        isEditMode={isEditMode}
        onSubmit={handleSubmit(handleFormSubmit)}
        register={register}
        errors={errors}
        isSubmitting={isSubmitting}
      />

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={closeConfirm}
        onConfirm={handleDeleteSubmit}
        title="Delete Organization"
        message={`Are you sure you want to delete "${targetOrg?.name || 'this organization'}"?`}
      />
    </PageContainer>
  );
};

export default Organizations;
