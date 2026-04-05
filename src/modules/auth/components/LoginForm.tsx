'use client';

/** Login form — email + password with visibility toggle, Zod validation, FailurePopup on error. */

import { useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import FailurePopup from '@/shared/popups/FailurePopup';

import { useLogin } from '../hooks/useLogin';

const schema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof schema>;

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);

  const { mutate, isPending, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    mutate(values, { onError: () => setErrorOpen(true) });
  }

  return (
    <>
      <div className="w-full max-w-[420px] bg-card rounded-xl shadow-md p-8">
        {/* Logo */}
        <div className="mb-6 text-center">
          <span className="text-heading-md font-bold" style={{ color: 'var(--color-primary-600)' }}>
            Pidima
          </span>
        </div>

        <h1 className="text-heading-md mb-1" style={{ color: 'var(--color-heading)' }}>
          Welcome back
        </h1>
        <p className="text-body-sm mb-6" style={{ color: 'var(--color-body-text)' }}>
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          {/* Email */}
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

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-label-md" style={{ color: 'var(--color-heading)' }}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                aria-describedby={errors.password ? 'password-error' : undefined}
                aria-invalid={!!errors.password}
                className="w-full px-3 py-2 pe-10 rounded-lg border border-gray-200 dark:border-gray-700 bg-card text-body-md focus:outline-none focus:ring-2 focus:ring-primary-400"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 end-3 flex items-center opacity-50 hover:opacity-100"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <span id="password-error" className="text-label-sm" style={{ color: 'var(--color-danger)' }}>
                {errors.password.message}
              </span>
            )}
          </div>

          <div className="flex justify-end">
            <Link href="/forgot-password" className="text-label-sm" style={{ color: 'var(--color-primary-600)' }}>
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 disabled:opacity-60 transition-colors"
          >
            {isPending && <Loader2 size={16} className="animate-spin" />}
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-body-sm" style={{ color: 'var(--color-body-text)' }}>
          Don&apos;t have an account?{' '}
          <Link href="/register" style={{ color: 'var(--color-primary-600)' }} className="hover:underline">
            Sign up
          </Link>
        </p>
      </div>

      <FailurePopup
        isOpen={errorOpen && !!error}
        title="Invalid email or password"
        message={error?.message ?? 'Please check your credentials and try again.'}
        onClose={() => setErrorOpen(false)}
      />
    </>
  );
}
