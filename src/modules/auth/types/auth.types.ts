/** Auth module domain types — mirrors Java backend response shapes exactly. */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export type RoleType =
  | 'PIDIMA_MANAGEMENT'
  | 'ORGANIZATION_SUPER_ADMIN'
  | 'ACCOUNT_ADMIN'
  | 'PROJECT_MANAGER'
  | 'PROJECT_USER';

export interface RoleAssignment {
  id: string;
  roleType: RoleType;
  organization?: { id: string; name: string };
  account?: { id: string; name: string };
  project?: { id: string; name: string };
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  status?: string;
  roles?: RoleAssignment[];
}

/** Backend LoginUserResponse shape */
export interface LoginResponse {
  token: string;
  user: AuthUser;
  error?: string;
}

/** Derived role for UI display */
export type AppRole = 'ADMIN' | 'OWNER' | 'MEMBER';

export function deriveAppRole(user: AuthUser): AppRole {
  const roles = user.roles ?? [];
  if (roles.some((r) => r.roleType === 'PIDIMA_MANAGEMENT' || r.roleType === 'ORGANIZATION_SUPER_ADMIN')) {
    return 'ADMIN';
  }
  if (roles.some((r) => r.roleType === 'ACCOUNT_ADMIN')) {
    return 'OWNER';
  }
  return 'MEMBER';
}
