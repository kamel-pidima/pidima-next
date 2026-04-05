'use client';

/** Row of 4 KPI metric cards for the dashboard. */

import { BarChart3, CheckSquare, TrendingUp, Zap } from 'lucide-react';

import KPICard from '@/shared/ui/KPICard';

import { useDashboardKpis } from '../hooks/useDashboardKpis';
import type { DashboardFilter } from '../types/dashboard.types';

interface KpiRowProps {
  filter: DashboardFilter;
}

export function KpiRow({ filter }: KpiRowProps) {
  const { requirements, testcases, coverage, coverageRate, isLoading } = useDashboardKpis(filter);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KPICard
        label="Total Requirements"
        value={requirements.data?.total ?? 0}
        icon={<BarChart3 size={20} style={{ color: 'var(--color-primary-600)' }} />}
        trend={requirements.data ? {
          value: Math.abs(requirements.data.percentageChange),
          direction: requirements.data.percentageChange >= 0 ? 'up' : 'down',
        } : undefined}
        isLoading={isLoading}
      />
      <KPICard
        label="Total Test Cases"
        value={testcases.data?.total ?? 0}
        icon={<CheckSquare size={20} style={{ color: 'var(--color-success)' }} />}
        trend={testcases.data ? {
          value: Math.abs(testcases.data.percentageChange),
          direction: testcases.data.percentageChange >= 0 ? 'up' : 'down',
        } : undefined}
        isLoading={isLoading}
      />
      <KPICard
        label="Coverage"
        value={coverage.data ? `${coverage.data.total.toFixed(1)}%` : '0%'}
        icon={<TrendingUp size={20} style={{ color: 'var(--color-info)' }} />}
        trend={coverage.data ? {
          value: Math.abs(coverage.data.percentageChange),
          direction: coverage.data.percentageChange >= 0 ? 'up' : 'down',
        } : undefined}
        isLoading={isLoading}
      />
      <KPICard
        label="Coverage Rate"
        value={coverageRate.data ? `${coverageRate.data.total.toFixed(1)}%` : '0%'}
        icon={<Zap size={20} style={{ color: 'var(--color-warning)' }} />}
        trend={coverageRate.data ? {
          value: Math.abs(coverageRate.data.percentageChange),
          direction: coverageRate.data.percentageChange >= 0 ? 'up' : 'down',
        } : undefined}
        isLoading={isLoading}
      />
    </div>
  );
}
