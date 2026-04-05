/** Priority badge — maps priority levels to semantic color variants. */

interface PriorityBadgeProps {
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

const PRIORITY_CLASSES: Record<PriorityBadgeProps['priority'], string> = {
  LOW:      'bg-info/10 text-info',
  MEDIUM:   'bg-warning/10 text-warning',
  HIGH:     'bg-danger/10 text-danger',
  CRITICAL: 'bg-danger text-white',
};

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`inline-flex items-center text-label-sm rounded-full px-2 py-0.5 ${PRIORITY_CLASSES[priority]}`}>
      {priority}
    </span>
  );
}
