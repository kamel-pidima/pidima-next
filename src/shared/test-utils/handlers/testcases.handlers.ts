/** MSW handlers for test case endpoints. */

import { http, HttpResponse } from 'msw';

import { createMockTestcase, createMockPaginatedResponse } from '../mockFactory';

const testcases = Array.from({ length: 5 }, (_, i) =>
  createMockTestcase({ id: `tc-${i + 1}`, title: `Test Case ${i + 1}` })
);

export const testcasesHandlers = [
  http.get('/api/v1.0/testcases/projects/:projectId/paginated', () =>
    HttpResponse.json(createMockPaginatedResponse(testcases))
  ),
  http.get('/api/v1.0/testcases/projects/:projectId', () =>
    HttpResponse.json(testcases)
  ),
  http.get('/api/v1.0/testcases/:id', ({ params }) => {
    const tc = testcases.find((t) => t.id === params['id']) ?? testcases[0];
    return HttpResponse.json(tc);
  }),
  http.post('/api/v1.0/testcases', async ({ request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockTestcase>>;
    return HttpResponse.json(createMockTestcase(body), { status: 201 });
  }),
  http.put('/api/v1.0/testcases/:id', async ({ params, request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockTestcase>>;
    return HttpResponse.json(createMockTestcase({ id: params['id'] as string, ...body }));
  }),
  http.delete('/api/v1.0/testcases/:id', () =>
    new HttpResponse(null, { status: 204 })
  ),
];
