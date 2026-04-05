/// <reference types="@testing-library/jest-dom" />
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

import { createTestQueryWrapper } from '@/shared/test-utils/renderWithProviders';
import { server } from '@/shared/test-utils/server';
import { createMockPaginatedResponse } from '@/shared/test-utils/mockFactory';

import { useRecentActivity } from '../hooks/useRecentActivity';

const mockActivity = {
  date: '2025-01-01T00:00:00Z',
  formattedDate: 'Jan 1, 2025',
  user: { id: '1', name: 'Alice', email: 'alice@test.com' },
  description: { en: 'Created requirement' },
  project: { id: 'p1', name: 'Alpha' },
};

describe('useRecentActivity', () => {
  it('fetches paginated activity on mount', async () => {
    server.use(
      http.get('/api/v1.0/dashboard/recent-activity/paginated', () =>
        HttpResponse.json(createMockPaginatedResponse([mockActivity]))
      )
    );
    const { result } = renderHook(() => useRecentActivity({}), { wrapper: createTestQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.content).toHaveLength(1);
    expect(result.current.data?.content[0]?.user.name).toBe('Alice');
  });

  it('starts at page 0', () => {
    const { result } = renderHook(() => useRecentActivity({}), { wrapper: createTestQueryWrapper() });
    expect(result.current.page).toBe(0);
  });

  it('updates page when setPage is called', () => {
    const { result } = renderHook(() => useRecentActivity({}), { wrapper: createTestQueryWrapper() });
    result.current.setPage(2);
    expect(result.current.page).toBe(2);
  });

  it('returns empty content when API returns empty list', async () => {
    server.use(
      http.get('/api/v1.0/dashboard/recent-activity/paginated', () =>
        HttpResponse.json(createMockPaginatedResponse([]))
      )
    );
    const { result } = renderHook(() => useRecentActivity({}), { wrapper: createTestQueryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.content).toHaveLength(0);
    expect(result.current.data?.empty).toBe(true);
  });
});
