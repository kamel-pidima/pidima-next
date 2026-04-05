/** Empty state shown when a chart has no data to display. */

import { BarChart2 } from 'lucide-react';

interface ChartEmptyStateProps {
  message?: string;
  height?: number;
}

export default function ChartEmptyState({
  message = 'No data available',
  height = 300,
}: ChartEmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2"
      style={{ height, color: 'var(--color-body-text)' }}
    >
      <BarChart2 size={32} className="opacity-40" />
      <p className="text-body-sm opacity-60">{message}</p>
    </div>
  );
}
