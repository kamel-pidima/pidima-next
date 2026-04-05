'use client';

/** Collapsible sidebar navigation with active route highlight and role-based visibility. */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3, Boxes, Building, Cpu, FileBarChart, FileText,
  FolderKanban, GitBranch, Globe, LayoutDashboard, Network,
  PanelLeftClose, PanelLeftOpen, ShieldCheck, TestTube,
} from 'lucide-react';

import { useAuthStore } from '@/shared/stores/authStore';
import { routes, type RouteConfig } from '@/shared/navigation/routes';
import { useSidebarState } from '@/shared/hooks/useSidebarState';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  FolderKanban:    <FolderKanban size={18} />,
  FileText:        <FileText size={18} />,
  TestTube:        <TestTube size={18} />,
  BarChart3:       <BarChart3 size={18} />,
  GitBranch:       <GitBranch size={18} />,
  Network:         <Network size={18} />,
  Boxes:           <Boxes size={18} />,
  FileBarChart:    <FileBarChart size={18} />,
  Cpu:             <Cpu size={18} />,
  Building:        <Building size={18} />,
  Globe:           <Globe size={18} />,
  ShieldCheck:     <ShieldCheck size={18} />,
};

function NavItem({ route, collapsed, active }: { route: RouteConfig; collapsed: boolean; active: boolean }) {
  return (
    <Link
      href={route.path}
      title={collapsed ? route.key : undefined}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-label-md transition-colors',
        active
          ? 'bg-primary-600 text-white'
          : 'hover:bg-primary-50 dark:hover:bg-primary-900/30',
      )}
      style={active ? {} : { color: 'var(--color-body-text)' }}
    >
      <span className="shrink-0">{ICON_MAP[route.icon]}</span>
      {!collapsed && <span className="truncate capitalize">{route.key.replace(/-/g, ' ')}</span>}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebarState();
  const user = useAuthStore((s) => s.user);

  const visibleRoutes = routes.filter(
    (r) => !r.roles || (user?.role && r.roles.includes(user.role))
  );

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-card border-e border-gray-200 dark:border-gray-700 transition-all duration-200 shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className={cn('flex items-center h-16 px-4 border-b border-gray-200 dark:border-gray-700', collapsed ? 'justify-center' : 'gap-2')}>
        {!collapsed && (
          <span className="text-heading-sm font-bold" style={{ color: 'var(--color-primary-600)' }}>
            Pidima
          </span>
        )}
        <button
          onClick={toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="ms-auto p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          style={{ color: 'var(--color-body-text)' }}
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto p-2 flex flex-col gap-0.5">
        {visibleRoutes.map((route) => (
          <NavItem
            key={route.key}
            route={route}
            collapsed={collapsed}
            active={pathname === route.path || pathname.startsWith(route.path + '/')}
          />
        ))}
      </nav>
    </aside>
  );
}
