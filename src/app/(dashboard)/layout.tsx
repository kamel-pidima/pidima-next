/** Authenticated dashboard layout — AuthGuard + full sidebar/top-nav shell. */

import { AuthGuard } from '@/shared/auth/AuthGuard';
import { DashboardShell } from '@/shared/layouts/DashboardShell';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <DashboardShell>{children}</DashboardShell>
    </AuthGuard>
  );
}
