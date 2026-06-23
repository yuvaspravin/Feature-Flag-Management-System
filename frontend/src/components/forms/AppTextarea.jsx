import { WarningOutlined } from '@ant-design/icons';

/**
 * AppTextarea
 * Reusable multi-line text input component.
 * Integrated with react-hook-form, custom helpers, and Zod error validations.
 */
export const AppTextarea = ({
  label,
  name,
  placeholder,
  error,
  registration,
  helperText,
  rows = 3,
  className = '',
  required = false,
  ...props
}) => {
  return (
    <div className={`w-full flex flex-col items-start gap-1 ${className}`}>
      {label && (
        <div className="flex flex-col items-start w-full select-none">
          <label
            htmlFor={name}
            className="text-[10px] font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1"
          >
            {label}
            {required && <span className="text-danger">*</span>}
          </label>
          {helperText && (
            <span className="text-[10px] text-text-muted mt-0.5 leading-normal">
              {helperText}
            </span>
          )}
        </div>
      )}

      <textarea
        id={name}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={error ? "true" : "false"}
        className={`w-full text-sm px-3.5 py-2.5 bg-white border rounded-custom-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 transition-smooth ${
          error
            ? 'border-danger focus-visible:outline-danger'
            : 'border-slate-200/80 focus-visible:outline-primary hover:border-slate-300'
        }`}
        {...registration}
        {...props}
      />

      {error && (
        <span className="text-xs font-medium text-danger mt-0.5 animate-fade-in flex items-center gap-1">
          <WarningOutlined /> {error.message}
        </span>
      )}
    </div>
  );
};

export default AppTextarea;
