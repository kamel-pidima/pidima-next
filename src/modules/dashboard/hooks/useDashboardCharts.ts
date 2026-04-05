/** Fetches all 3 chart datasets in parallel using React Query. */

import { useQueries } from '@tanstack/react-query';

import { apiClient } from '@/shared/api/client';

import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';
import type {
  DashboardFilter,
  TotalCoverageByDomain,
  TotalCoverageByPriority,
  TotalCoverageByStatus,
} from '../types/dashboard.types';

export function useDashboardCharts(filter: DashboardFilter) {
  const params = {
    ...(filter.accountId && { accountId: filter.accountId }),
    ...(filter.projectId && { projectId: filter.projectId }),
    ...(filter.levelId   && { levelId:   filter.levelId }),
  };

  const results = useQueries({
    queries: [
      {
        queryKey: [DASHBOARD_QUERY_KEYS.charts, 'domain', params],
        queryFn:  (): Promise<TotalCoverageByDomain> => apiClient.get('/dashboard/total-coverage-by-domain', { params }),
      },
      {
        queryKey: [DASHBOARD_QUERY_KEYS.charts, 'priority', params],
        queryFn:  (): Promise<TotalCoverageByPriority> => apiClient.get('/dashboard/total-coverage-by-priority', { params }),
      },
      {
        queryKey: [DASHBOARD_QUERY_KEYS.charts, 'status', params],
        queryFn:  (): Promise<TotalCoverageByStatus> => apiClient.get('/dashboard/total-coverage-by-status', { params }),
      },
    ],
  });

  return {
    byDomain:   results[0],
    byPriority: results[1],
    byStatus:   results[2],
    isLoading:  results.some((r) => r.isLoading),
  };
}
