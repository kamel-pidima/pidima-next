/** MSW handlers for dashboard KPI and chart endpoints. */

import { http, HttpResponse } from 'msw';

export const dashboardHandlers = [
  http.get('/api/v1.0/dashboard/total-requirements', () =>
    HttpResponse.json({ total: 42 })
  ),
  http.get('/api/v1.0/dashboard/total-testcases', () =>
    HttpResponse.json({ total: 18 })
  ),
  http.get('/api/v1.0/dashboard/total-coverage-rate', () =>
    HttpResponse.json({ rate: 76.5 })
  ),
  http.get('/api/v1.0/dashboard/total-coverage', () =>
    HttpResponse.json([
      { label: 'Covered', value: 32 },
      { label: 'Uncovered', value: 10 },
    ])
  ),
  http.get('/api/v1.0/dashboard/total-coverage-by-status', () =>
    HttpResponse.json([
      { status: 'PASSED', count: 20 },
      { status: 'FAILED', count: 5 },
      { status: 'DRAFT', count: 17 },
    ])
  ),
  http.get('/api/v1.0/dashboard/total-coverage-by-priority', () =>
    HttpResponse.json([
      { priority: 'HIGH', count: 15 },
      { priority: 'MEDIUM', count: 18 },
      { priority: 'LOW', count: 9 },
    ])
  ),
  http.get('/api/v1.0/dashboard/total-coverage-by-domain', () =>
    HttpResponse.json([
      { domain: 'Auth', count: 12 },
      { domain: 'Payments', count: 8 },
      { domain: 'Reports', count: 22 },
    ])
  ),
  http.get('/api/v1.0/dashboard/recent-activity', () =>
    HttpResponse.json([])
  ),
];
