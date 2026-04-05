'use client';

/** Pulsing skeleton placeholder shown while a chart is loading. */

import { cn } from '@/lib/utils';

interface ChartSkeletonProps {
  height?: number;
  className?: string;
}

export default function ChartSkeleton({ height = 300, className }: ChartSkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700', className)}
      style={{ height }}
      aria-hidden="true"
    />
  );
}
