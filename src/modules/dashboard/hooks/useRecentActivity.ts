'use client';

/** Fetches paginated recent activity feed. */

import { useState } from 'react';

import { useQuery } from '@tanstack/react-query';

import { apiClient } from '@/shared/api/client';
import type { PaginatedResponse } from '@/shared/types/api.types';

import { DASHBOARD_PAGE_SIZE, DASHBOARD_QUERY_KEYS } from '../constants/dashboard.constants';
import type { DashboardFilter, UserActivity } from '../types/dashboard.types';

export function useRecentActivity(filter: DashboardFilter) {
  const [page, setPage] = useState(0);

  const params = {
    page,
    size: DASHBOARD_PAGE_SIZE,
    ...(filter.accountId && { accountId: filter.accountId }),
    ...(filter.projectId && { projectId: filter.projectId }),
    ...(filter.levelId   && { levelId:   filter.levelId }),
  };

  const query = useQuery({
    queryKey: [DASHBOARD_QUERY_KEYS.recentActivity, params],
    queryFn:  (): Promise<PaginatedResponse<UserActivity>> => apiClient.get('/dashboard/recent-activity/paginated', { params }),
  });

  return { ...query, page, setPage };
}
