/** Pulsing skeleton placeholder shown while a table is loading. */

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export default function TableSkeleton({ rows = 5, columns = 4 }: TableSkeletonProps) {
  return (
    <div className="w-full overflow-hidden rounded-lg" aria-hidden="true">
      {/* Header */}
      <div className="flex gap-4 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        {Array.from({ length: columns }).map((_, i) => (
          <div key={i} className="h-4 flex-1 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4 px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          {Array.from({ length: columns }).map((_, c) => (
            <div key={c} className="h-4 flex-1 animate-pulse rounded bg-gray-100 dark:bg-gray-800" />
          ))}
        </div>
      ))}
    </div>
  );
}
