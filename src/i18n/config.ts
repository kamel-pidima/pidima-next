/** next-intl routing and locale configuration. */

import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ar', 'de', 'fr', 'hi', 'it', 'ja'],
  defaultLocale: 'en',
  localePrefix: 'never',
});

export const locales = ['en', 'ar', 'de', 'fr', 'hi', 'it', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const rtlLocales: Locale[] = ['ar'];
export const isRTL = (locale: Locale): boolean => rtlLocales.includes(locale);
