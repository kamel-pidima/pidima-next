'use client';

/** Register hook — not implemented (users are created by admins via /api/v1.0/users). */

export function useRegister() {
  return { mutate: () => undefined, isPending: false, error: null };
}
