/// <reference types="@testing-library/jest-dom" />
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';

import { createTestQueryWrapper } from '@/shared/test-utils/renderWithProviders';
import { server } from '@/shared/test-utils/server';
import { useAuthStore } from '@/shared/stores/authStore';

import { useLogin } from '../hooks/useLogin';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), back: jest.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

describe('useLogin', () => {
  beforeEach(() => {
    mockPush.mockClear();
    useAuthStore.setState({ token: null, user: null });
  });

  it('calls POST /auth/login with correct body', async () => {
    let capturedBody: unknown;
    server.use(
      http.post('/api/v1.0/auth/login', async ({ request }) => {
        capturedBody = await request.json();
        return HttpResponse.json({ token: 'tok', user: { id: '1', name: 'Test', email: 'test@test.com', role: 'MEMBER' } });
      })
    );
    const { result } = renderHook(() => useLogin(), { wrapper: createTestQueryWrapper() });
    result.current.mutate({ email: 'test@test.com', password: 'pass' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(capturedBody).toEqual({ email: 'test@test.com', password: 'pass' });
  });

  it('calls authStore.login with token and user on success', async () => {
    const { result } = renderHook(() => useLogin(), { wrapper: createTestQueryWrapper() });
    result.current.mutate({ email: 'test@test.com', password: 'pass' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(useAuthStore.getState().token).toBe('mock-token');
  });

  it('redirects to /dashboard on success', async () => {
    const { result } = renderHook(() => useLogin(), { wrapper: createTestQueryWrapper() });
    result.current.mutate({ email: 'test@test.com', password: 'pass' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockPush).toHaveBeenCalledWith('/dashboard');
  });

  it('exposes error when API returns 401', async () => {
    server.use(
      http.post('/api/v1.0/auth/login', () =>
        HttpResponse.json({ message: 'Unauthorized', details: [] }, { status: 401 })
      )
    );
    const { result } = renderHook(() => useLogin(), { wrapper: createTestQueryWrapper() });
    result.current.mutate({ email: 'bad@test.com', password: 'wrong' });
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error).toBeTruthy();
  });
});
