'use client';

/** Top navigation bar — page title, theme toggle, language switcher, user menu. */

import { useRouter, usePathname } from 'next/navigation';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Moon, Sun, Globe, LogOut, User, ChevronDown } from 'lucide-react';

import { useAuthStore } from '@/shared/stores/authStore';
import { useTheme } from '@/shared/hooks/useTheme';
import { routes } from '@/shared/navigation/routes';

const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'it', label: 'Italiano' },
  { code: 'ja', label: '日本語' },
];

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isDark, toggle: toggleTheme } = useTheme();
  const { user, logout } = useAuthStore();

  const currentRoute = routes.find(
    (r) => pathname === r.path || pathname.startsWith(r.path + '/')
  );
  const pageTitle = currentRoute?.key.replace(/-/g, ' ') ?? 'Dashboard';

  function handleLogout() {
    logout();
    router.push('/login');
  }

  return (
    <header
      className="h-16 flex items-center gap-4 px-6 border-b border-gray-200 dark:border-gray-700 bg-card shrink-0"
    >
      {/* Page title */}
      <h2 className="text-heading-sm capitalize me-auto" style={{ color: 'var(--color-heading)' }}>
        {pageTitle}
      </h2>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        style={{ color: 'var(--color-body-text)' }}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Language switcher */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            aria-label="Language switcher"
            className="flex items-center gap-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-label-md"
            style={{ color: 'var(--color-body-text)' }}
          >
            <Globe size={18} />
            <ChevronDown size={14} />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className="bg-card rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-1 min-w-36 z-[var(--z-overlay)]"
            align="end"
          >
            {LOCALES.map((locale) => (
              <DropdownMenu.Item
                key={locale.code}
                className="px-3 py-2 rounded text-body-sm cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 focus:outline-none"
                style={{ color: 'var(--color-body-text)' }}
                onSelect={() => router.push(`/${locale.code}${pathname}`)}
              >
                {locale.label}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>

      {/* User menu */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            style={{ color: 'var(--color-body-text)' }}
          >
            <div className="size-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-label-sm font-semibold" style={{ color: 'var(--color-primary-600)' }}>
              {user?.name?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <ChevronDown size={14} />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className="bg-card rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-1 min-w-44 z-[var(--z-overlay)]"
            align="end"
          >
            <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800 mb-1">
              <p className="text-label-md truncate" style={{ color: 'var(--color-heading)' }}>{user?.name}</p>
              <p className="text-caption truncate" style={{ color: 'var(--color-body-text)' }}>{user?.email}</p>
            </div>
            <DropdownMenu.Item
              className="flex items-center gap-2 px-3 py-2 rounded text-body-sm cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-900/30 focus:outline-none"
              style={{ color: 'var(--color-body-text)' }}
              onSelect={() => router.push('/profile')}
            >
              <User size={14} /> Profile
            </DropdownMenu.Item>
            <DropdownMenu.Item
              className="flex items-center gap-2 px-3 py-2 rounded text-body-sm cursor-pointer hover:bg-danger/10 focus:outline-none"
              style={{ color: 'var(--color-danger)' }}
              onSelect={handleLogout}
            >
              <LogOut size={14} /> Sign out
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </header>
  );
}
