/**
 * StatusBadge
 * Renders state indicators (e.g. Active, Inactive, Archived, Pending)
 * using responsive pills and micro-pulse animations.
 */
export const StatusBadge = ({ status, className = '' }) => {
  const normStatus = (status || '').toUpperCase().trim();

  // Color mapping configurations
  const styles = {
    ACTIVE: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    INACTIVE: "bg-slate-50 text-slate-600 border-slate-200/60",
    ARCHIVED: "bg-red-50 text-red-700 border-red-200/60",
    PENDING: "bg-amber-50 text-amber-700 border-amber-200/60",
  };

  const labels = {
    ACTIVE: 'Active',
    INACTIVE: 'Inactive',
    ARCHIVED: 'Archived',
    PENDING: 'Pending',
  };

  const activeStyle = styles[normStatus] || "bg-slate-50 text-slate-500 border-slate-200";
  const activeLabel = labels[normStatus] || status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold border rounded-full select-none ${activeStyle} ${className}`}
    >
      {/* Live pulse dot for Active states */}
      {normStatus === 'ACTIVE' && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-status shrink-0"></span>
      )}
      {activeLabel}
    </span>
  );
};

export default StatusBadge;
