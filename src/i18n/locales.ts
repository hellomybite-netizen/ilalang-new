export const locales = ['en', 'id', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  id: 'Bahasa Indonesia',
  ar: 'العربية',
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  id: 'id_ID',
  ar: 'ar_AR',
};

export function localeFromPath(pathname: string): Locale {
  const prefix = pathname.split('/')[1];
  return prefix === 'id' || prefix === 'ar' ? prefix : 'en';
}

export function pagePath(pathname: string) {
  return pathname.replace(/^\/(id|ar)(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}

export function localizedPath(pathname: string, locale: Locale) {
  const path = pagePath(pathname);
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return path === '/' ? `${prefix}/` : `${prefix}${path}/`;
}

export function direction(locale: Locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
