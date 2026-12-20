import 'server-only';
import { cookies } from 'next/headers';
import { LANG_COOKIE, type Language } from '@/lib/i18n';

export async function getServerLanguage(): Promise<Language> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LANG_COOKIE)?.value;
  return value === 'bn' ? 'bn' : 'en';
}
