import React from 'react';
import { SettingOutlined, RocketOutlined } from '@ant-design/icons';
import AppModal from '../../../components/feedback/AppModal';
import FormWrapper from '../../../components/forms/FormWrapper';
import FormSection from '../../../components/forms/FormSection';
import AppInput from '../../../components/forms/AppInput';
import AppTextarea from '../../../components/forms/AppTextarea';
import AppSwitch from '../../../components/forms/AppSwitch';
import AppButton from '../../../components/common/AppButton';

export const FeatureForm = React.memo(({
  isOpen,
  onClose,
  isEditMode,
  onSubmit,
  register,
  errors,
  control,
  isSubmitting,
}) => {
  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Modify Release Flag' : 'Add Feature Identifier'}
      footer={
        <div className="flex justify-end gap-2.5 w-full">
          <AppButton variant="outline" size="sm" onClick={onClose}>
            Cancel
          </AppButton>
          <AppButton variant="primary" size="sm" onClick={onSubmit} isLoading={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Create Feature'}
          </AppButton>
        </div>
      }
    >
      <FormWrapper onSubmit={onSubmit} className="space-y-5 py-1">
        <FormSection
          icon={<SettingOutlined className="text-sm text-primary" />}
          title="Configuration Fields"
          description="Provide release name identifiers and details."
        >
          <AppInput
            label="Feature Name"
            name="name"
            placeholder="e.g. Stripe Checkout Integration"
            registration={register('name')}
            error={errors.name}
            required
          />
          <AppInput
            label="Feature Key"
            name="key"
            placeholder="e.g. stripe_checkout_integration"
            registration={register('key')}
            error={errors.key}
            required
            disabled={isEditMode}
          />
          <AppTextarea
            label="Description"
            name="description"
            placeholder="Describe release scope parameters..."
            rows={3}
            registration={register('description')}
            error={errors.description}
          />
        </FormSection>

        <FormSection
          icon={<RocketOutlined className="text-sm text-primary" />}
          title="Release Strategy"
          description="Select default rollout state."
        >
          <AppSwitch
            name="status"
            control={control}
            label="Default Enabled status"
            helperText="Live flags will instantly evaluate to enabled on initialization."
          />
        </FormSection>
      </FormWrapper>
    </AppModal>
  );
});

FeatureForm.displayName = 'FeatureForm';

export default FeatureForm;
