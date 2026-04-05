/** MSW handlers for project endpoints. */

import { http, HttpResponse } from 'msw';

import { createMockProject, createMockPaginatedResponse } from '../mockFactory';

const projects = [
  createMockProject({ id: 'project-1', name: 'Alpha Project' }),
  createMockProject({ id: 'project-2', name: 'Beta Project' }),
];

export const projectsHandlers = [
  http.get('/api/v1.0/projects/accounts/:accountId', () =>
    HttpResponse.json(projects)
  ),
  http.get('/api/v1.0/projects/paginated', () =>
    HttpResponse.json(createMockPaginatedResponse(projects))
  ),
  http.get('/api/v1.0/projects/:id', ({ params }) => {
    const project = projects.find((p) => p.id === params['id']) ?? projects[0];
    return HttpResponse.json(project);
  }),
  http.post('/api/v1.0/projects', async ({ request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockProject>>;
    return HttpResponse.json(createMockProject(body), { status: 201 });
  }),
  http.put('/api/v1.0/projects/:id', async ({ params, request }) => {
    const body = await request.json() as Partial<ReturnType<typeof createMockProject>>;
    return HttpResponse.json(createMockProject({ id: params['id'] as string, ...body }));
  }),
  http.delete('/api/v1.0/projects/:id', () =>
    new HttpResponse(null, { status: 204 })
  ),
];
