/// <reference types="@testing-library/jest-dom" />
import { render, screen, fireEvent } from '@testing-library/react';

import { useAuthStore } from '@/shared/stores/authStore';

import { Sidebar } from '../Sidebar';

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('Sidebar', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: 'tok', user: { id: '1', name: 'Test', email: 'test@test.com', role: 'MEMBER', roles: [] } });
    localStorage.clear();
  });

  it('renders navigation links', () => {
    render(<Sidebar />);
    expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument();
  });

  it('highlights the active route', () => {
    render(<Sidebar />);
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
    expect(dashboardLink.className).toMatch(/bg-primary-600/);
  });

  it('hides admin link for non-admin users', () => {
    render(<Sidebar />);
    expect(screen.queryByRole('link', { name: /admin/i })).not.toBeInTheDocument();
  });

  it('shows admin link for admin users', () => {
    useAuthStore.setState({ token: 'tok', user: { id: '1', name: 'Admin', email: 'admin@test.com', role: 'ADMIN', roles: [] } });
    render(<Sidebar />);
    expect(screen.getByRole('link', { name: /admin/i })).toBeInTheDocument();
  });

  it('toggles collapsed state when toggle button is clicked', () => {
    render(<Sidebar />);
    const toggleBtn = screen.getByRole('button', { name: /collapse sidebar/i });
    fireEvent.click(toggleBtn);
    expect(localStorage.getItem('pidima-sidebar-collapsed')).toBe('true');
  });
});
