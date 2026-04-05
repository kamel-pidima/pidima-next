/** Root layout — wraps the entire app with global providers. */

import type { Metadata } from 'next';

import { Providers } from '@/shared/layouts/Providers';

import '@/app/globals.css';

export const metadata: Metadata = {
  title: { template: '%s | Pidima', default: 'Pidima' },
  description: 'Requirements Management Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
