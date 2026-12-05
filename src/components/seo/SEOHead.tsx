import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { developerInfo, getDeveloperBiography } from '@/data/developer';
import { useLanguage } from '@/contexts/LanguageContext';

// Stable @id values shared with the static JSON-LD graph in index.html.
const PERSON_ID = 'https://its-camilo.github.io/portfolio/#person';
const WEBSITE_ID = 'https://its-camilo.github.io/portfolio/#website';
const SITE_NAME = 'Camilo Lagos';
const ROUTE_SCRIPT_ID = 'route-jsonld';

interface SEOHeadProps {
  /** Complete document title, for example "Projects — Camilo Lagos". */
  title?: string;
  /** Plain-text summary, 120 to 160 characters. */
  description?: string;
  /** Absolute URL or site-relative asset path. Defaults to the brand card. */
  image?: string;
  type?: 'website' | 'article';
  /** Schema.org type of this route's JSON-LD node. */
  schemaType?: 'WebPage' | 'CreativeWork';
  noindex?: boolean;
}

/**
 * Turns the first sentences of a text into a summary of at most `max` characters.
 * Keeps whole sentences when possible, otherwise cuts at a word boundary.
 */
export function summarize(text: string, max = 160): string {
  const sentences = text.split(/(?<=[.!?])\s+/);
  let out = '';
  for (const sentence of sentences) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > max) break;
    out = next;
  }
  if (out) return out;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

const toAbsolute = (src: string) =>
  /^https?:\/\//.test(src) ? src : `${window.location.origin}${src}`;

const upsertMeta = (name: string, content: string, isProperty = false) => {
  const attribute = isProperty ? 'property' : 'name';
  let element = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const upsertCanonical = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
};

/**
 * Per-route SEO: title, description, canonical, Open Graph and Twitter tags,
 * og:locale and a JSON-LD WebPage or CreativeWork node for the current route.
 * Crawlers that do not run JavaScript only see index.html (home page).
 */
export function SEOHead({
  title,
  description,
  image,
  type = 'website',
  schemaType = 'WebPage',
  noindex = false
}: SEOHeadProps) {
  const location = useLocation();
  const { language } = useLanguage();

  const fullTitle = title || `${SITE_NAME} | Portafolio`;
  const fullDescription = description || developerInfo.heroIntroduction || getDeveloperBiography(language)[0];
  // HashRouter: the route lives after '#', and Vite's base path is '/portfolio/'.
  const fullUrl = `${window.location.origin}${import.meta.env.BASE_URL}#${location.pathname}`;
  const imageUrl = toAbsolute(image ?? developerInfo.seoImage);
  const locale = language === 'en' ? 'en_US' : 'es_CO';
  const alternateLocale = language === 'en' ? 'es_CO' : 'en_US';

  useEffect(() => {
    document.title = fullTitle;
    upsertCanonical(fullUrl);

    upsertMeta('description', fullDescription);
    upsertMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('og:title', fullTitle, true);
    upsertMeta('og:description', fullDescription, true);
    upsertMeta('og:type', type, true);
    upsertMeta('og:url', fullUrl, true);
    upsertMeta('og:image', imageUrl, true);
    upsertMeta('og:site_name', SITE_NAME, true);
    upsertMeta('og:locale', locale, true);
    upsertMeta('og:locale:alternate', alternateLocale, true);
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:site', '@its_camilo7123');
    upsertMeta('twitter:creator', '@its_camilo7123');
    upsertMeta('twitter:title', fullTitle);
    upsertMeta('twitter:description', fullDescription);
    upsertMeta('twitter:image', imageUrl);
    upsertMeta('author', developerInfo.alternateName);

    let script = document.getElementById(ROUTE_SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = ROUTE_SCRIPT_ID;
      document.head.appendChild(script);
    }
    const node: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      '@id': fullUrl,
      url: fullUrl,
      name: fullTitle,
      description: fullDescription,
      inLanguage: language,
      isPartOf: { '@id': WEBSITE_ID }
    };
    if (schemaType === 'CreativeWork') {
      node.author = { '@id': PERSON_ID };
      node.image = imageUrl;
    } else {
      node.about = { '@id': PERSON_ID };
    }
    script.textContent = JSON.stringify(node);
  }, [fullTitle, fullDescription, fullUrl, imageUrl, type, schemaType, noindex, language, locale, alternateLocale]);

  return null;
}
