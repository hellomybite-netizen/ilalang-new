import { translate } from './catalog';
import { locales, localizedPath, type Locale } from './locales';

export const siteUrl = 'https://ilalang.id';

export function localizedUrl(path: string, locale: Locale) {
  return `${siteUrl}${localizedPath(path, locale)}`;
}

export function alternateUrls(path: string) {
  return [
    ...locales.map(locale => ({ language: locale, href: localizedUrl(path, locale) })),
    { language: 'x-default', href: localizedUrl(path, 'en') },
  ];
}

export function localizeSchema<T>(schema: T, locale: Locale): T {
  if (Array.isArray(schema)) {
    return schema.map(item => localizeSchema(item, locale)) as T;
  }
  if (!schema || typeof schema !== 'object') return schema;

  const node = schema as Record<string, unknown>;
  return Object.fromEntries(Object.entries(node).map(([key, value]) => {
    if (typeof value !== 'string') return [key, localizeSchema(value, locale)];
    if (key === 'inLanguage') return [key, locale];
    if (['name', 'headline', 'description', 'text', 'serviceType'].includes(key)) {
      return [key, translate(locale, value)];
    }
    const isPageUrl = key === 'item' || key === 'mainEntityOfPage' ||
      (key === 'url' && node['@type'] !== 'ProfessionalService');
    if (isPageUrl && value.startsWith(`${siteUrl}/`)) {
      return [key, localizedUrl(new URL(value).pathname, locale)];
    }
    return [key, value];
  })) as T;
}
