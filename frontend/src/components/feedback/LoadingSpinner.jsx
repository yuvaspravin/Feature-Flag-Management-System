/**
 * LoadingSpinner
 * Visual loading indicator with customizable size and text descriptions.
 */
export const LoadingSpinner = ({
  size = 'md',
  tip,
  className = '',
  ...props
}) => {
  
  const spinnerSizes = {
    small: "h-4 w-4 stroke-[3]",
    md: "h-8 w-8 stroke-[2]",
    large: "h-12 w-12 stroke-[1.5]",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 p-6 ${className}`}
      role="status"
      aria-live="polite"
      {...props}
    >
      {/* Animated SVG spinner */}
      <svg
        className={`animate-spin text-primary ${spinnerSizes[size]}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-20"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>

      {/* Renders tip description if present */}
      {tip && (
        <span className="text-xs font-semibold text-text-muted select-none">
          {tip}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
