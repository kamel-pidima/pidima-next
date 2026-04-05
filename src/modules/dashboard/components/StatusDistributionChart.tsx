'use client';

/** Donut chart showing test case distribution by status. */

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import ChartEmptyState from '@/shared/charts/ChartEmptyState';
import ChartSkeleton from '@/shared/charts/ChartSkeleton';
import ChartTooltip from '@/shared/charts/ChartTooltip';
import SectionHeader from '@/shared/ui/SectionHeader';

import { useDashboardCharts } from '../hooks/useDashboardCharts';
import type { DashboardFilter } from '../types/dashboard.types';

const STATUS_COLORS: Record<string, string> = {
  PASSED:      '#37972d',
  FAILED:      '#ff4d49',
  DRAFT:       '#fdb528',
  IN_PROGRESS: '#26c6f9',
  SKIPPED:     '#d2b0ff',
  BLOCKED:     '#826af9',
};

interface Props { filter: DashboardFilter; }

export function StatusDistributionChart({ filter }: Props) {
  const { byStatus } = useDashboardCharts(filter);

  const chartData = byStatus.data
    ? Object.entries(byStatus.data.coverage).map(([status, cov]) => ({
        name: status.replace(/_/g, ' '),
        value: Number((cov as { total: number }).total.toFixed(1)),
        status,
      }))
    : [];

  return (
    <div className="bg-card rounded-xl shadow-sm p-6">
      <SectionHeader title="Status Distribution" />
      {byStatus.isLoading ? (
        <ChartSkeleton height={240} />
      ) : chartData.length === 0 ? (
        <ChartEmptyState height={240} />
      ) : (
        <div className="flex items-center gap-4">
          <ResponsiveContainer width="60%" height={240}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.status} fill={STATUS_COLORS[entry.status] ?? '#826af9'} />
                ))}
              </Pie>
              <Tooltip content={ChartTooltip({ formatter: (v) => `${v}%` })} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2">
            {chartData.map((entry) => (
              <div key={entry.status} className="flex items-center gap-2 text-label-sm" style={{ color: 'var(--color-body-text)' }}>
                <span
                  className="inline-block size-2.5 rounded-full shrink-0"
                  style={{ background: STATUS_COLORS[entry.status] ?? '#826af9' }}
                />
                <span>{entry.name}</span>
                <span className="ms-auto font-medium">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
