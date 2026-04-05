/** Fetches all 4 KPI metrics in parallel using React Query. */

import { useQueries } from '@tanstack/react-query';

import { apiClient } from '@/shared/api/client';

import { DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';
import type {
  DashboardFilter,
  TotalCoverage,
  TotalCoverageRate,
  TotalRequirements,
  TotalTestcases,
} from '../types/dashboard.types';

export function useDashboardKpis(filter: DashboardFilter) {
  const params = {
    ...(filter.accountId && { accountId: filter.accountId }),
    ...(filter.projectId && { projectId: filter.projectId }),
    ...(filter.levelId   && { levelId:   filter.levelId }),
  };

  const results = useQueries({
    queries: [
      {
        queryKey: [DASHBOARD_QUERY_KEYS.kpis, 'requirements', params],
        queryFn:  (): Promise<TotalRequirements> => apiClient.get('/dashboard/total-requirements', { params }),
      },
      {
        queryKey: [DASHBOARD_QUERY_KEYS.kpis, 'testcases', params],
        queryFn:  (): Promise<TotalTestcases> => apiClient.get('/dashboard/total-testcases', { params }),
      },
      {
        queryKey: [DASHBOARD_QUERY_KEYS.kpis, 'coverage', params],
        queryFn:  (): Promise<TotalCoverage> => apiClient.get('/dashboard/total-coverage', { params }),
      },
      {
        queryKey: [DASHBOARD_QUERY_KEYS.kpis, 'coverage-rate', params],
        queryFn:  (): Promise<TotalCoverageRate> => apiClient.get('/dashboard/total-coverage-rate', { params }),
      },
    ],
  });

  return {
    requirements:  results[0],
    testcases:     results[1],
    coverage:      results[2],
    coverageRate:  results[3],
    isLoading:     results.some((r) => r.isLoading),
  };
}
