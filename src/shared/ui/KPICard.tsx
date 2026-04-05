'use client';

/** KPI metric card with optional trend indicator and loading skeleton. */

import { TrendingDown, TrendingUp } from 'lucide-react';

import { cn } from '@/lib/utils';

interface KPICardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: { value: number; direction: 'up' | 'down' };
  isLoading?: boolean;
  className?: string;
}

export default function KPICard({ label, value, icon, trend, isLoading, className }: KPICardProps) {
  if (isLoading) {
    return (
      <div className={cn('bg-card rounded-xl shadow-sm p-6 animate-pulse', className)}>
        <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-700 mb-3" />
        <div className="h-8 w-16 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    );
  }

  return (
    <div className={cn('bg-card rounded-xl shadow-sm p-6 relative', className)}>
      {icon && (
        <div className="absolute top-4 end-4 opacity-70">{icon}</div>
      )}
      <p className="text-label-md mb-1" style={{ color: 'var(--color-body-text)' }}>
        {label}
      </p>
      <p className="text-heading-lg" style={{ color: 'var(--color-heading)' }}>
        {value}
      </p>
      {trend && (
        <div
          className={cn(
            'flex items-center gap-1 mt-1 text-label-sm',
            trend.direction === 'up' ? 'text-success' : 'text-danger'
          )}
        >
          {trend.direction === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{trend.value}%</span>
        </div>
      )}
    </div>
  );
}
