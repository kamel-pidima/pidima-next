'use client';

/** Login mutation hook — posts credentials, stores token, redirects to dashboard. */

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

import { apiClient } from '@/shared/api/client';
import { useAuthStore } from '@/shared/stores/authStore';

import { AUTH_REDIRECT_AFTER_LOGIN } from '../constants/auth.constants';
import type { LoginRequest, LoginResponse } from '../types/auth.types';

export function useLogin() {
  const router = useRouter();
  const { login } = useAuthStore();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: (body): Promise<LoginResponse> => apiClient.post('/auth/login', body),
    onSuccess: (response) => {
      if (response.error) {
        throw new Error(response.error);
      }
      login(response.token, response.user);
      router.push(AUTH_REDIRECT_AFTER_LOGIN);
    },
  });
}
