'use client';

/** Paginated recent activity table showing user actions across projects. */

import TableEmptyState from '@/shared/tables/TableEmptyState';
import TableSkeleton from '@/shared/tables/TableSkeleton';
import SectionHeader from '@/shared/ui/SectionHeader';

import { DASHBOARD_PAGE_SIZE } from '../constants/dashboard.constants';
import { useRecentActivity } from '../hooks/useRecentActivity';
import type { DashboardFilter, UserActivity } from '../types/dashboard.types';

interface Props { filter: DashboardFilter; }

export function RecentActivityTable({ filter }: Props) {
  const { data, isLoading, page, setPage } = useRecentActivity(filter);

  const activities = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <div className="bg-card rounded-xl shadow-sm p-6">
      <SectionHeader title="Recent Activity" />

      {isLoading ? (
        <TableSkeleton rows={5} columns={4} />
      ) : activities.length === 0 ? (
        <TableEmptyState message="No recent activity" />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-body-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {['Date', 'User', 'Project', 'Action'].map((h) => (
                    <th
                      key={h}
                      className="text-start py-2 px-3 text-label-sm font-medium"
                      style={{ color: 'var(--color-body-text)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activities.map((activity: UserActivity, i: number) => (
                  <tr
                    key={i}
                    className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30"
                  >
                    <td className="py-2.5 px-3 text-caption whitespace-nowrap" style={{ color: 'var(--color-body-text)' }}>
                      {activity.formattedDate}
                    </td>
                    <td className="py-2.5 px-3" style={{ color: 'var(--color-heading)' }}>
                      {activity.user.name}
                    </td>
                    <td className="py-2.5 px-3" style={{ color: 'var(--color-body-text)' }}>
                      {activity.project?.name ?? '—'}
                    </td>
                    <td className="py-2.5 px-3" style={{ color: 'var(--color-body-text)' }}>
                      {activity.description['en'] ?? Object.values(activity.description)[0] ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 text-label-sm" style={{ color: 'var(--color-body-text)' }}>
              <span>
                Page {page + 1} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="px-3 py-1 rounded border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  className="px-3 py-1 rounded border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
