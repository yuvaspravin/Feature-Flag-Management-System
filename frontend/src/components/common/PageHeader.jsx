/**
 * PageHeader
 * Shared component formatting top titles, descriptions, breadcrumbs, and actions.
 */
export const PageHeader = ({
  title,
  description,
  breadcrumbs = [],
  action,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-3 pb-5 border-b border-slate-200/60 ${className}`} {...props}>
      
      {/* Breadcrumb path */}
      {breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-text-muted select-none" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => (
            <div key={crumb.label} className="flex items-center gap-1.5">
              {idx > 0 && <span className="text-[10px] text-slate-300">/</span>}
              <span className={idx === breadcrumbs.length - 1 ? 'font-semibold text-text-base' : ''}>
                {crumb.label}
              </span>
            </div>
          ))}
        </nav>
      )}

      {/* Main Title & Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight text-text-base m-0 leading-none">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-text-muted m-0 font-medium leading-relaxed">
              {description}
            </p>
          )}
        </div>
        
        {action && <div className="shrink-0 flex items-center">{action}</div>}
      </div>

    </div>
  );
};

export default PageHeader;
