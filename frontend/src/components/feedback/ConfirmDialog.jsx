import AppModal from './AppModal';
import AppButton from '../common/AppButton';

/**
 * ConfirmDialog
 * Overlay warning prompt to confirm dangerous actions (e.g. archiving or deletion).
 */
export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you absolutely sure?',
  message = 'This action cannot be undone. Please confirm.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isLoading = false,
  variant = 'danger',
  ...props
}) => {
  
  const footerContent = (
    <div className="flex justify-end gap-2.5">
      <AppButton
        variant="outline"
        size="sm"
        onClick={onClose}
        disabled={isLoading}
      >
        {cancelLabel}
      </AppButton>
      <AppButton
        variant={variant === 'danger' ? 'danger' : 'primary'}
        size="sm"
        onClick={onConfirm}
        isLoading={isLoading}
      >
        {confirmLabel}
      </AppButton>
    </div>
  );

  return (
    <AppModal
      isOpen={isOpen}
      onClose={isLoading ? null : onClose} // Lock close clicks during operation
      title={title}
      footer={footerContent}
      maxWidth="max-w-md"
      {...props}
    >
      <div className="flex gap-4 items-start py-1">
        {/* Warning Symbol Icon */}
        <span className="text-2xl select-none leading-none pt-0.5" role="presentation">
          ⚠️
        </span>
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-text-base m-0 leading-normal">
            {message}
          </p>
          <p className="text-xs text-text-muted m-0 leading-normal">
            Please make sure you want to run this process.
          </p>
        </div>
      </div>
    </AppModal>
  );
};

export default ConfirmDialog;
