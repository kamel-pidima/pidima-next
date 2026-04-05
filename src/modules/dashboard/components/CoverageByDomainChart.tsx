'use client';

/** Area chart showing test coverage percentage per domain. */

import {
  Area,
  AreaChart,
  CartesianGrid,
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

interface Props { filter: DashboardFilter; }

export function CoverageByDomainChart({ filter }: Props) {
  const { byDomain } = useDashboardCharts(filter);

  const chartData = byDomain.data
    ? Object.entries(byDomain.data.coverage).map(([domain, cov]) => ({
        domain,
        coverage: Number((cov as { total: number }).total.toFixed(1)),
      }))
    : [];

  return (
    <div className="bg-card rounded-xl shadow-sm p-6">
      <SectionHeader title="Coverage by Domain" />
      {byDomain.isLoading ? (
        <ChartSkeleton height={240} />
      ) : chartData.length === 0 ? (
        <ChartEmptyState height={240} />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="coverageDomain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#826af9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#826af9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-body-text)" strokeOpacity={0.1} />
            <XAxis dataKey="domain" tick={{ fontSize: 11, fill: 'var(--color-body-text)' }} />
            <YAxis unit="%" tick={{ fontSize: 11, fill: 'var(--color-body-text)' }} />
            <Tooltip content={ChartTooltip({ formatter: (v) => `${v}%` })} />
            <Area
              type="monotone"
              dataKey="coverage"
              stroke="#826af9"
              strokeWidth={2}
              fill="url(#coverageDomain)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
