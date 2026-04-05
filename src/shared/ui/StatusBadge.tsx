/** Status badge — maps status strings to semantic color variants. */

interface StatusBadgeProps {
  status: string;
}

const STATUS_CLASSES: Record<string, string> = {
  ACTIVE:      'bg-success/10 text-success',
  PASSED:      'bg-success/10 text-success',
  COMPLETED:   'bg-success/10 text-success',
  PENDING:     'bg-warning/10 text-warning',
  IN_PROGRESS: 'bg-warning/10 text-warning',
  DRAFT:       'bg-warning/10 text-warning',
  FAILED:      'bg-danger/10 text-danger',
  REJECTED:    'bg-danger/10 text-danger',
  BLOCKED:     'bg-danger/10 text-danger',
  SKIPPED:     'bg-gray-100 text-gray-500 dark:bg-gray-800',
  CANCELLED:   'bg-gray-100 text-gray-500 dark:bg-gray-800',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const classes = STATUS_CLASSES[status.toUpperCase()] ?? 'bg-info/10 text-info';
  const label = status.replace(/_/g, ' ').toUpperCase();

  return (
    <span className={`inline-flex items-center text-label-sm rounded-full px-2 py-0.5 ${classes}`}>
      {label}
    </span>
  );
}
