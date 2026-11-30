import { useEffect } from 'react';
import { useLocale } from '../../i18n/react';
import { translate } from '../../i18n/catalog';
import { ogLocales } from '../../i18n/locales';
import { alternateUrls, localizeSchema, localizedUrl, siteUrl } from '../../i18n/seo';

const SITE_URL = siteUrl;
const DEFAULT_IMAGE = '/images/hero/featured-project.jpg';

type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  robots?: string;
  structuredData?: JsonLd;
}

function absoluteUrl(value: string) {
  return value.startsWith('http') ? value : new URL(value, SITE_URL).toString();
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Ilalang Architect',
  alternateName: 'Ilalang Architect Corp',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}${DEFAULT_IMAGE}`,
  description: 'Studio arsitektur di Malang untuk desain arsitektur, interior, design and build, serta ruang komersial.',
  telephone: '+628113198800',
  email: 'hello@ilalangarch.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Simpang Pandan Arum No.1, Jatimulyo',
    addressLocality: 'Kota Malang',
    addressRegion: 'Jawa Timur',
    postalCode: '65141',
    addressCountry: 'ID',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Indonesia',
  },
  sameAs: ['https://www.instagram.com/ilalang.architect/'],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Ilalang Architect',
  inLanguage: 'id-ID',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export default function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  structuredData,
}: SeoProps) {
  const locale = useLocale();
  const localizedTitle = translate(locale, title);
  const localizedDescription = translate(locale, description);

  useEffect(() => {
    const canonicalUrl = localizedUrl(path, locale);
    const imageUrl = absoluteUrl(image);

    document.title = localizedTitle;

    setMeta('meta[name="description"]', 'name', 'description', localizedDescription);
    setMeta('meta[name="robots"]', 'name', 'robots', robots);
    setMeta('meta[property="og:title"]', 'property', 'og:title', localizedTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', localizedDescription);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', ogLocales[locale]);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Ilalang Architect');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', localizedTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', localizedDescription);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => link.remove());
    if (!robots.includes('noindex')) {
      for (const { language, href } of alternateUrls(path)) {
        const alternate = document.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = language;
        alternate.href = href;
        document.head.appendChild(alternate);
      }
    }

    const previousSchema = document.getElementById('page-structured-data');
    previousSchema?.remove();

    if (structuredData) {
      const schema = document.createElement('script');
      schema.id = 'page-structured-data';
      schema.type = 'application/ld+json';
      schema.textContent = JSON.stringify(localizeSchema(structuredData, locale));
      document.head.appendChild(schema);
    }
  }, [image, locale, localizedDescription, localizedTitle, path, robots, structuredData, type]);

  return null;
}
