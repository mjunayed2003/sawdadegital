'use server';

import { cookies } from 'next/headers';
import { LANG_COOKIE, type Language } from '@/lib/i18n';

export async function setLanguageAction(lang: Language) {
  const safeLang: Language = lang === 'bn' ? 'bn' : 'en';
  const cookieStore = await cookies();
  cookieStore.set(LANG_COOKIE, safeLang, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
}
