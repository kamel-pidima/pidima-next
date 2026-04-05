/** Auth state — token + user. Persisted to localStorage. */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AppRole, AuthUser } from '@/modules/auth/types/auth.types';
import { deriveAppRole } from '@/modules/auth/types/auth.types';

interface StoredUser {
  id: string;
  name: string;
  email: string;
  role: AppRole;
  roles: AuthUser['roles'];
}

interface AuthState {
  token: string | null;
  user: StoredUser | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      login: (token, user) =>
        set({
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: deriveAppRole(user),
            roles: user.roles,
          },
        }),
      logout: () => set({ token: null, user: null }),
      isAuthenticated: () => Boolean(get().token),
    }),
    { name: 'pidima-auth' }
  )
);
