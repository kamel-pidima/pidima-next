'use client';

/** Authenticated dashboard shell — sidebar + top nav + scrollable content area. */

import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
