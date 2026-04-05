/** MSW handlers for authentication endpoints. */

import { http, HttpResponse } from 'msw';

import { createMockUser } from '../mockFactory';

export const authHandlers = [
  http.post('/api/v1.0/auth/login', () =>
    HttpResponse.json({ token: 'mock-token', user: createMockUser() })
  ),
  http.get('/api/v1.0/auth/me', () =>
    HttpResponse.json(createMockUser())
  ),
];
