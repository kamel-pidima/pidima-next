import type { Metadata } from 'next';

import { ForgotPasswordForm } from '@/modules/auth';

export const metadata: Metadata = { title: 'Reset Password' };

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
