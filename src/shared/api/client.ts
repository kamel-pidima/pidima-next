/** Axios API client with auth interceptors and error normalization. */

import axios, { type AxiosError, type AxiosInstance } from 'axios';

import { ApiError } from '../types/api.types';
import { useAuthStore } from '../stores/authStore';

const apiClient: AxiosInstance = axios.create({
  baseURL: '/api/v1.0',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30_000,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<{ message: string; details?: string[] }>) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    throw new ApiError(
      error.response?.status ?? 0,
      error.response?.data?.details ?? [],
      error.response?.data?.message ?? error.message
    );
  }
);

export { apiClient };
