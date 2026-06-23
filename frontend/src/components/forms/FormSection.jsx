/**
 * FormSection
 * Visual separator for forms, organizing inputs under a section header with icons and descriptions.
 */
export const FormSection = ({
  icon,
  title,
  description,
  children,
  className = '',
  innerClassName = '',
}) => {
  return (
    <div className={`space-y-3.5 ${className}`}>
      
      {/* Section Header */}
      {(icon || title || description) && (
        <div className="flex flex-col gap-1 select-none">
          <div className="flex items-center gap-2 text-text-base">
            {icon && <span className="text-xs">{icon}</span>}
            {title && (
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                {title}
              </span>
            )}
          </div>
          {description && (
            <p className="text-[10px] text-text-muted m-0 leading-normal">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Inputs container wrapper */}
      <div className={`space-y-3 bg-slate-50/30 p-4 border border-slate-100/80 rounded-custom ${innerClassName}`}>
        {children}
      </div>

    </div>
  );
};

export default FormSection;
