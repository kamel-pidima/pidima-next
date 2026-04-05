'use client';

/** Main dashboard page — KPIs, charts, and recent activity with cascading filter. */

import { useState } from 'react';

import FilterDropdown from '@/shared/ui/FilterDropdown';
import PageHeader from '@/shared/ui/PageHeader';

import { CoverageByDomainChart }   from './components/CoverageByDomainChart';
import { CoverageByPriorityChart } from './components/CoverageByPriorityChart';
import { KpiRow }                  from './components/KpiRow';
import { RecentActivityTable }     from './components/RecentActivityTable';
import { StatusDistributionChart } from './components/StatusDistributionChart';
import type { DashboardFilter }    from './types/dashboard.types';

export function DashboardPage() {
  const [filter, setFilter] = useState<DashboardFilter>({});

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        actions={
          <FilterDropdown
            accountId={filter.accountId}
            projectId={filter.projectId}
            levelId={filter.levelId}
            onChange={({ accountId, projectId, levelId }) =>
              setFilter({ accountId, projectId, levelId })
            }
          />
        }
      />

      <KpiRow filter={filter} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CoverageByDomainChart   filter={filter} />
        <CoverageByPriorityChart filter={filter} />
        <StatusDistributionChart filter={filter} />
      </div>

      <RecentActivityTable filter={filter} />
    </div>
  );
}
