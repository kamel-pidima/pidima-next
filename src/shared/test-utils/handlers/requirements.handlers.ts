/** MSW handlers for requirement endpoints. */

import { http, HttpResponse } from 'msw';

import { createMockRequirement, createMockPaginatedResponse } from '../mockFactory';

const requirements = Array.from({ length: 5 }, (_, i) =>
  createMockRequirement({ id: `req-${i + 1}`, title: `Requirement ${i + 1}` })
);

export const requirementsHandlers = [
  http.get('/api/v1.0/requirements/projects/:projectId/paginated', () =>
    HttpResponse.json(createMockPaginatedResponse(requirements))
  ),
  http.get('/api/v1.0/requirements/projects/:projectId', () =>
    HttpResponse.json(requirements)
  ),
  http.get('/api/v1.0/requirements/:id', ({ params }) => {
    const req = requirements.find((r) => r.id === params['id']) ?? requirements[0];
    return HttpResponse.json(req);
  }),
  http.post('/api/v1.0/requirements', async ({ request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockRequirement>>;
    return HttpResponse.json(createMockRequirement(body), { status: 201 });
  }),
  http.put('/api/v1.0/requirements/:id', async ({ params, request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockRequirement>>;
    return HttpResponse.json(createMockRequirement({ id: params['id'] as string, ...body }));
  }),
  http.delete('/api/v1.0/requirements/:id', () =>
    new HttpResponse(null, { status: 204 })
  ),
];
