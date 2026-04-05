'use client';

/** Forgot password form — email field with success confirmation state. */

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { apiClient } from '@/shared/api/client';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
});

type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    try {
      await apiClient.post('/auth/forgot-password', values);
      setSent(true);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (sent) {
    return (
      <div className="w-full max-w-[420px] bg-card rounded-xl shadow-md p-8 text-center flex flex-col items-center gap-4">
        <CheckCircle2 size={40} style={{ color: 'var(--color-success)' }} />
        <h1 className="text-heading-md" style={{ color: 'var(--color-heading)' }}>Check your email</h1>
        <p className="text-body-sm" style={{ color: 'var(--color-body-text)' }}>
          We&apos;ve sent password reset instructions to your email address.
        </p>
        <Link href="/login" className="text-label-md" style={{ color: 'var(--color-primary-600)' }}>
          ← Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] bg-card rounded-xl shadow-md p-8">
      <div className="mb-6 text-center">
        <span className="text-heading-md font-bold" style={{ color: 'var(--color-primary-600)' }}>
          Pidima
        </span>
      </div>

      <h1 className="text-heading-md mb-1" style={{ color: 'var(--color-heading)' }}>
        Reset your password
      </h1>
      <p className="text-body-sm mb-6" style={{ color: 'var(--color-body-text)' }}>
        Enter your email and we&apos;ll send you reset instructions
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-label-md" style={{ color: 'var(--color-heading)' }}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-card text-body-md focus:outline-none focus:ring-2 focus:ring-primary-400"
            {...register('email')}
          />
          {errors.email && (
            <span id="email-error" className="text-label-sm" style={{ color: 'var(--color-danger)' }}>
              {errors.email.message}
            </span>
          )}
        </div>

        {apiError && (
          <p className="text-label-sm" style={{ color: 'var(--color-danger)' }}>{apiError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 disabled:opacity-60 transition-colors"
        >
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          Send reset email
        </button>
      </form>

      <div className="mt-6 text-center">
        <Link href="/login" className="text-label-sm" style={{ color: 'var(--color-primary-600)' }}>
          ← Back to sign in
        </Link>
      </div>
    </div>
  );
}
