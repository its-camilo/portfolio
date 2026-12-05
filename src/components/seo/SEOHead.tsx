import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { developerInfo, getDeveloperBiography } from '@/data/developer';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOHeadProps {
  /** Complete document title for the page. */
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
}

/**
 * Per-route meta tags (client side). Static HTML in index.html covers the home page for crawlers.
 */
export function SEOHead({
  title,
  description,
  image = developerInfo.seoImage,
  type = 'website'
}: SEOHeadProps) {
  const location = useLocation();
  const { language } = useLanguage();
  const siteName = 'Camilo Lagos';
  const fullTitle = title || 'Camilo Lagos | Portafolio';
  const fullDescription = description || developerInfo.heroIntroduction || getDeveloperBiography(language)[0];
  // HashRouter: the route lives after '#', and Vite's base is '/portfolio/'.
  const fullUrl = `${window.location.origin}${import.meta.env.BASE_URL}#${location.pathname}`;

  useEffect(() => {
    document.title = fullTitle;

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', fullDescription);
    updateMetaTag('og:title', fullTitle, true);
    updateMetaTag('og:description', fullDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:site_name', siteName, true);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:site', '@its_camilo7123');
    updateMetaTag('twitter:creator', '@its_camilo7123');
    updateMetaTag('twitter:title', fullTitle);
    updateMetaTag('twitter:description', fullDescription);
    updateMetaTag('twitter:image', image);
    updateMetaTag('author', developerInfo.alternateName);
  }, [fullTitle, fullDescription, fullUrl, image, type]);

  return null;
}
