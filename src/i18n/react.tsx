import { Link as RouterLink, useLocation, type LinkProps } from 'react-router-dom';
import { translate } from './catalog';
import { localeFromPath, localizedPath, pagePath } from './locales';

export function useLocale() {
  return localeFromPath(useLocation().pathname);
}

export function useTranslation() {
  const locale = useLocale();
  return (source: string, parameters?: Record<string, string | number>) =>
    translate(locale, source, parameters);
}

export function Link({ to, ...props }: LinkProps) {
  const locale = useLocale();
  return <RouterLink {...props} to={typeof to === 'string' && to.startsWith('/') ? localizedPath(to, locale) : to} />;
}

export function usePagePath() {
  return pagePath(useLocation().pathname);
}
