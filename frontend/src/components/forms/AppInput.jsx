import { WarningOutlined } from '@ant-design/icons';

/**
 * AppInput
 * Styled text input component integrated with React Hook Form.
 * Automatically handles validation errors, focus rings, and screen reader labels.
 */
export const AppInput = ({
  label,
  name,
  type = 'text',
  placeholder,
  error,
  registration,
  helperText,
  className = '',
  required = false,
  ...props
}) => {
  return (
    <div className={`w-full flex flex-col items-start gap-1 ${className}`}>
      {label && (
        <div className="flex flex-col items-start w-full">
          <label
            htmlFor={name}
            className="text-[10px] font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1 select-none"
          >
            {label}
            {required && <span className="text-danger">*</span>}
          </label>
          {helperText && (
            <span className="text-[10px] text-text-muted mt-0.5 select-none leading-normal">
              {helperText}
            </span>
          )}
        </div>
      )}
      
      <input
        type={type}
        id={name}
        placeholder={placeholder}
        aria-invalid={error ? "true" : "false"}
        className={`w-full text-sm px-3.5 py-2.5 bg-white border rounded-custom-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 transition-smooth ${
          error
            ? 'border-danger focus-visible:outline-danger'
            : 'border-slate-200/80 focus-visible:outline-primary hover:border-slate-300'
        }`}
        {...registration}
        {...props}
      />
      
      {/* Error Feedback Block */}
      {error && (
        <span className="text-xs font-medium text-danger mt-0.5 animate-fade-in flex items-center gap-1">
          <WarningOutlined /> {error.message}
        </span>
      )}
    </div>
  );
};

export default AppInput;
