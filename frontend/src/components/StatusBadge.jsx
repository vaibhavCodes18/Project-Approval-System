const statusConfig = {
  DRAFT:          { label: 'Draft',             className: 'bg-muted/60 text-muted-foreground border-border' },
  SUBMITTED:      { label: 'Submitted',         className: 'bg-warning/10 text-warning border-warning/20' },
  GUIDE_APPROVED: { label: 'Guide Approved',    className: 'bg-info/10 text-info border-info/20' },
  GUIDE_REJECTED: { label: 'Guide Rejected',    className: 'bg-destructive/10 text-destructive border-destructive/20' },
  HOD_APPROVED:   { label: 'HOD Approved ✓',   className: 'bg-success/10 text-success border-success/20' },
  HOD_REJECTED:   { label: 'HOD Rejected',      className: 'bg-destructive/10 text-destructive border-destructive/20' },
};

const StatusBadge = ({ status }) => {
  const config = statusConfig[status] || { label: status, className: 'bg-muted text-muted-foreground border-border' };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${config.className}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
