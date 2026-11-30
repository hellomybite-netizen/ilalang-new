import { siteCopy } from './site-copy';
import { landingCopy } from './landing-copy';
import { projectCopy } from './project-copy';
import { addArticleCopy } from './article-copy';
import type { Locale } from './locales';

const catalogs: Record<Locale, Map<string, string>> = {
  en: new Map(),
  id: new Map(),
  ar: new Map(),
};

// Rows are source, translation in the other Latin-script language, then Arabic.
function addCopy(sourceLocale: 'en' | 'id', rows: string) {
  const otherLocale = sourceLocale === 'en' ? 'id' : 'en';
  for (const line of rows.trim().split('\n')) {
    const [source, translation, arabic, extra] = line.split('¦');
    if (!source || !translation || !arabic || extra !== undefined) {
      throw new Error(`Invalid translation row: ${line}`);
    }
    catalogs[otherLocale].set(source, translation);
    catalogs.ar.set(source, arabic);
  }
}

addCopy('en', siteCopy.en);
addCopy('id', siteCopy.id);
addCopy('en', landingCopy.en);
addCopy('id', landingCopy.id);
addCopy('id', projectCopy);
addArticleCopy((source, english, arabic) => {
  catalogs.en.set(source, english);
  catalogs.ar.set(source, arabic);
});

export function translate(locale: Locale, source: string, parameters?: Record<string, string | number>) {
  const message = catalogs[locale].get(source) ?? source;
  return parameters
    ? message.replace(/\{(\w+)\}/g, (match, key) => String(parameters[key] ?? match))
    : message;
}

export function hasCopy(source: string) {
  return catalogs.ar.has(source);
}
