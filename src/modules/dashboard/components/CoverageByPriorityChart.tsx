'use client';

/** Bar chart showing test coverage percentage per requirement priority. */

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import ChartEmptyState from '@/shared/charts/ChartEmptyState';
import ChartSkeleton from '@/shared/charts/ChartSkeleton';
import ChartTooltip from '@/shared/charts/ChartTooltip';
import SectionHeader from '@/shared/ui/SectionHeader';

import { useDashboardCharts } from '../hooks/useDashboardCharts';
import type { DashboardFilter } from '../types/dashboard.types';

const PRIORITY_COLORS: Record<string, string> = {
  LOW:      '#26c6f9',
  MEDIUM:   '#fdb528',
  HIGH:     '#ff4d49',
  CRITICAL: '#826af9',
};

interface Props { filter: DashboardFilter; }

export function CoverageByPriorityChart({ filter }: Props) {
  const { byPriority } = useDashboardCharts(filter);

  const chartData = byPriority.data
    ? Object.entries(byPriority.data.coverage).map(([priority, cov]) => ({
        priority,
        coverage: Number((cov as { total: number }).total.toFixed(1)),
      }))
    : [];

  return (
    <div className="bg-card rounded-xl shadow-sm p-6">
      <SectionHeader title="Coverage by Priority" />
      {byPriority.isLoading ? (
        <ChartSkeleton height={240} />
      ) : chartData.length === 0 ? (
        <ChartEmptyState height={240} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-body-text)" strokeOpacity={0.1} />
            <XAxis dataKey="priority" tick={{ fontSize: 11, fill: 'var(--color-body-text)' }} />
            <YAxis unit="%" tick={{ fontSize: 11, fill: 'var(--color-body-text)' }} />
            <Tooltip content={ChartTooltip({ formatter: (v) => `${v}%` })} />
            <Bar dataKey="coverage" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={entry.priority} fill={PRIORITY_COLORS[entry.priority] ?? '#826af9'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
