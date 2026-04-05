/** Empty state shown when a table has no records to display. */

import { Inbox } from 'lucide-react';

interface TableEmptyStateProps {
  message?: string;
  action?: React.ReactNode;
}

export default function TableEmptyState({
  message = 'No records found',
  action,
}: TableEmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-16"
      style={{ color: 'var(--color-body-text)' }}
    >
      <Inbox size={40} className="opacity-40" />
      <p className="text-body-sm opacity-60">{message}</p>
      {action}
    </div>
  );
}
