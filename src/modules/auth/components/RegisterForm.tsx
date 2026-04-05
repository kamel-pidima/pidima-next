'use client';

/** Register page — self-registration is not supported. Users are created by admins. */

import Link from 'next/link';
import { UserPlus } from 'lucide-react';

export default function RegisterForm() {
  return (
    <div className="w-full max-w-[420px] bg-card rounded-xl shadow-md p-8 text-center flex flex-col items-center gap-5">
      <div className="size-14 rounded-full bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
        <UserPlus size={28} style={{ color: 'var(--color-primary-600)' }} />
      </div>

      <div>
        <h1 className="text-heading-md mb-2" style={{ color: 'var(--color-heading)' }}>
          Account Registration
        </h1>
        <p className="text-body-sm" style={{ color: 'var(--color-body-text)' }}>
          New accounts are created by your organisation administrator.
          Please contact your admin to get access to Pidima.
        </p>
      </div>

      <Link
        href="/login"
        className="w-full flex items-center justify-center py-2.5 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 transition-colors"
      >
        Back to Sign In
      </Link>
    </div>
  );
}
