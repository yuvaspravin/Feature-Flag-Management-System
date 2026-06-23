/**
 * DashboardCard
 * Renders consistent 16px rounded panels with soft borders and hover shadow effects.
 * Serves as both DashboardCard and CardWrapper.
 */
export const DashboardCard = ({
  children,
  title,
  subtitle,
  extra,
  className = '',
  bodyClassName = '',
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-slate-200/65 rounded-custom shadow-[0_2px_8px_rgba(15,23,42,0.03),0_1px_3px_rgba(15,23,42,0.02)] overflow-hidden transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-primary/20 hover:shadow-custom-md' : ''
      } ${className}`}
      {...props}
    >
      
      {/* Header bar if title or extra exists */}
      {(title || subtitle || extra) && (
        <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h3 className="text-sm font-bold text-text-base m-0 tracking-tight truncate">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-text-muted mt-1 m-0 truncate">
                {subtitle}
              </p>
            )}
          </div>
          {extra && <div className="shrink-0">{extra}</div>}
        </div>
      )}

      {/* Main Card Viewport */}
      <div className={`p-6 ${bodyClassName}`}>
        {children}
      </div>

    </div>
  );
};

export default DashboardCard;
export { DashboardCard as CardWrapper };
