/// <reference types="@testing-library/jest-dom" />
import { render, screen, fireEvent } from '@testing-library/react';

import { useAuthStore } from '@/shared/stores/authStore';

import { TopNav } from '../TopNav';

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

jest.mock('@/shared/hooks/useTheme', () => ({
  useTheme: () => ({ isDark: false, toggle: jest.fn(), theme: 'light' }),
}));

describe('TopNav', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: 'tok', user: { id: '1', name: 'Jane Doe', email: 'jane@test.com', role: 'MEMBER', roles: [] } });
  });

  it('renders the current page title', () => {
    render(<TopNav />);
    expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
  });

  it('renders user initial in avatar', () => {
    render(<TopNav />);
    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('renders theme toggle button', () => {
    render(<TopNav />);
    expect(screen.getByRole('button', { name: /toggle dark mode/i })).toBeInTheDocument();
  });

  it('renders language switcher button', () => {
    render(<TopNav />);
    expect(screen.getByRole('button', { name: /language switcher/i })).toBeInTheDocument();
  });

  it('calls logout and redirects on sign out', () => {
    const mockPush = jest.fn();
    jest.requireMock('next/navigation').useRouter.mockReturnValue({ push: mockPush });
    render(<TopNav />);
    fireEvent.click(screen.getAllByRole('button').find(b => b.textContent?.includes('J'))!);
    const signOut = screen.getByText(/sign out/i);
    fireEvent.click(signOut);
    expect(useAuthStore.getState().token).toBeNull();
  });
});
