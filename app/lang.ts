import { cookies } from 'next/headers'
import type { Lang } from '@/lib/i18n'
import { LANG_COOKIE } from '@/lib/preferences'

export async function getLang(): Promise<Lang> {
  return (await cookies()).get(LANG_COOKIE)?.value === 'en' ? 'en' : 'es'
}
