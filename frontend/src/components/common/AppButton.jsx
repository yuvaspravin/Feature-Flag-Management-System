import { forwardRef } from 'react';

/**
 * AppButton
 * Reusable button with support for states, variants, and custom styles.
 */
export const AppButton = forwardRef(({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  icon,
  ...props
}, ref) => {
  
  // Style base tokens
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-custom transition-all duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.97]";

  // Variant color mappings (Emerald primary, Orange accent)
  const variants = {
    primary: "bg-primary text-white border border-emerald-500/10 hover:bg-primary-hover focus-visible:outline-primary shadow-[0_2px_4px_rgba(16,185,129,0.16),0_1px_2px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_8px_rgba(16,185,129,0.26),0_2px_4px_rgba(0,0,0,0.08)]",
    accent: "bg-accent text-white border border-amber-500/10 hover:bg-accent-hover focus-visible:outline-accent shadow-[0_2px_4px_rgba(245,158,11,0.16)] hover:shadow-[0_4px_8px_rgba(245,158,11,0.26)]",
    outline: "border border-slate-200/80 bg-white text-text-base hover:bg-slate-50 hover:border-slate-300 focus-visible:outline-slate-400 shadow-custom-sm",
    danger: "bg-danger text-white border border-red-500/10 hover:bg-red-600 focus-visible:outline-danger shadow-[0_2px_4px_rgba(239,68,68,0.16)]",
    ghost: "text-text-muted hover:text-text-base hover:bg-slate-100 focus-visible:outline-slate-300",
  };

  // Size specifications
  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-5.5 py-3 text-base gap-2.5",
  };

  return (
    <button
      ref={ref}
      type={type}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {/* Loading Spinner */}
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}

      {/* Render optional icon */}
      {!isLoading && icon && <span className="inline-flex shrink-0">{icon}</span>}
      
      {children}
    </button>
  );
});

AppButton.displayName = 'AppButton';

export default AppButton;
