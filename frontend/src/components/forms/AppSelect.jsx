import { WarningOutlined } from '@ant-design/icons';

/**
 * AppSelect
 * Custom dropdown menu component integrated with React Hook Form.
 * Displays list choices with layout alignment and validation feedback.
 */
export const AppSelect = ({
  label,
  name,
  options = [],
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

      <div className="relative w-full">
        <select
          id={name}
          aria-invalid={error ? "true" : "false"}
          className={`w-full text-sm px-3.5 py-2.5 bg-white border rounded-custom-sm appearance-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 transition-smooth cursor-pointer ${
            error
              ? 'border-danger focus-visible:outline-danger'
              : 'border-slate-200/80 focus-visible:outline-primary hover:border-slate-300'
          }`}
          {...registration}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        
        {/* Custom Caret Arrow Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-text-muted text-xs">
          ▼
        </div>
      </div>

      {/* Error Feedback Block */}
      {error && (
        <span className="text-xs font-medium text-danger mt-0.5 animate-fade-in flex items-center gap-1">
          <WarningOutlined /> {error.message}
        </span>
      )}
    </div>
  );
};

export default AppSelect;
