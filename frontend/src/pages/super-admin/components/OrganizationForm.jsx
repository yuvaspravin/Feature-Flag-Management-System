import React from 'react';
import AppModal from '../../../components/feedback/AppModal';
import FormWrapper from '../../../components/forms/FormWrapper';
import AppInput from '../../../components/forms/AppInput';
import AppButton from '../../../components/common/AppButton';

export const OrganizationForm = React.memo(({
  isOpen,
  onClose,
  isEditMode,
  onSubmit,
  register,
  errors,
  isSubmitting,
}) => {
  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Organization' : 'Register Organization'}
      footer={
        <div className="flex justify-end gap-2.5 w-full">
          <AppButton variant="outline" size="sm" onClick={onClose}>
            Cancel
          </AppButton>
          <AppButton variant="primary" size="sm" onClick={onSubmit} isLoading={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Create Organization'}
          </AppButton>
        </div>
      }
    >
      <FormWrapper onSubmit={onSubmit} className="space-y-4 pt-2">
        <AppInput
          label="Organization Name"
          name="name"
          placeholder="e.g. Acme Corp"
          registration={register('name')}
          error={errors.name}
          required
        />
      </FormWrapper>
    </AppModal>
  );
});

OrganizationForm.displayName = 'OrganizationForm';

export default OrganizationForm;
