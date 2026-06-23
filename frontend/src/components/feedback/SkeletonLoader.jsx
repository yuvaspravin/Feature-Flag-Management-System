/**
 * SkeletonLoader
 * Pulsing skeleton placeholder representing layouts during loading transitions.
 */
export const SkeletonLoader = ({
  variant = 'line', // 'line' | 'circle' | 'card'
  count = 1,
  className = '',
  ...props
}) => {
  const items = Array.from({ length: count });

  const renderSkeleton = () => {
    switch (variant) {
      case 'circle':
        return (
          <div className="h-10 w-10 rounded-full bg-slate-200 animate-pulse shrink-0" />
        );
      
      case 'card':
        return (
          <div className="border border-slate-200 rounded-custom p-6 bg-white space-y-4 animate-pulse w-full">
            <div className="h-4 bg-slate-200 rounded w-1/3" />
            <div className="h-8 bg-slate-200 rounded w-1/2" />
            <div className="h-3 bg-slate-200 rounded w-3/4" />
          </div>
        );

      case 'line':
      default:
        return (
          <div className="h-4 bg-slate-200 rounded animate-pulse w-full" />
        );
    }
  };

  return (
    <div className={`space-y-3.5 w-full ${className}`} {...props}>
      {items.map((_, idx) => (
        <div key={idx} className="flex items-center gap-3">
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
