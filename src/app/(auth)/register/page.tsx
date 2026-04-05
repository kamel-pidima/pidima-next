import type { Metadata } from 'next';

import { RegisterForm } from '@/modules/auth';

export const metadata: Metadata = { title: 'Create Account' };

export default function RegisterPage() {
  return <RegisterForm />;
}
