/** Typed mock data factories for all domain entities. */

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'OWNER' | 'MEMBER';
}
export const createMockUser = (o?: Partial<MockUser>): MockUser => ({
  id: 'user-1', name: 'Test User', email: 'test@pidima.ai', role: 'MEMBER', ...o,
});

export interface MockAccount {
  id: string;
  name: string;
  organizationId: string;
}
export const createMockAccount = (o?: Partial<MockAccount>): MockAccount => ({
  id: 'account-1', name: 'Test Account', organizationId: 'org-1', ...o,
});

export interface MockProject {
  id: string;
  name: string;
  accountId: string;
  description?: string;
}
export const createMockProject = (o?: Partial<MockProject>): MockProject => ({
  id: 'project-1', name: 'Test Project', accountId: 'account-1', ...o,
});

export interface MockRequirement {
  id: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: string;
  type: string;
  domain: string;
  projectId: string;
  levelId?: string;
  actor: 'AI' | 'HUMAN';
  synced: boolean;
  createdAt: string;
  updatedAt: string;
}
export const createMockRequirement = (o?: Partial<MockRequirement>): MockRequirement => ({
  id: 'req-1', title: 'Test Requirement', description: 'Description',
  priority: 'MEDIUM', status: 'DRAFT', type: 'FUNCTIONAL', domain: 'General',
  projectId: 'project-1', actor: 'HUMAN', synced: false,
  createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', ...o,
});

export interface MockTestcase {
  id: string;
  title: string;
  status: string;
  projectId: string;
  levelId?: string;
  steps: unknown[];
  createdAt: string;
  updatedAt: string;
}
export const createMockTestcase = (o?: Partial<MockTestcase>): MockTestcase => ({
  id: 'tc-1', title: 'Test Case', status: 'DRAFT',
  projectId: 'project-1', steps: [],
  createdAt: '2025-01-01T00:00:00Z', updatedAt: '2025-01-01T00:00:00Z', ...o,
});

export interface MockJob {
  id: string;
  type: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  projectId: string;
  createdAt: string;
  completedAt?: string;
  errorMessage?: string;
}
export const createMockJob = (o?: Partial<MockJob>): MockJob => ({
  id: 'job-1', type: 'GAP_ANALYSIS', status: 'COMPLETED',
  projectId: 'project-1', createdAt: '2025-01-01T00:00:00Z', ...o,
});

export function createMockPaginatedResponse<T>(
  items: T[],
  overrides?: Partial<{ page: number; size: number; totalElements: number }>
) {
  const size = overrides?.size ?? 20;
  const totalElements = overrides?.totalElements ?? items.length;
  return {
    content: items,
    page: overrides?.page ?? 0,
    size,
    totalElements,
    totalPages: Math.ceil(totalElements / size),
    first: true,
    last: true,
    empty: items.length === 0,
  };
}
