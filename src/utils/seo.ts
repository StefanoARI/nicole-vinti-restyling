import { useEffect } from 'react';
import { MEDIA } from '../data/media';

interface UsePageSEOOptions {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageSEO({ title, description, canonicalPath, jsonLd }: UsePageSEOOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', `${window.location.origin}${MEDIA.nicolePortrait}`);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}${canonicalPath}`);

    const existingScripts = document.head.querySelectorAll('script[data-nv-jsonld="true"]');
    existingScripts.forEach((el) => el.remove());

    if (jsonLd) {
      const items = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      items.forEach((entry) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-nv-jsonld', 'true');
        script.textContent = JSON.stringify(entry);
        document.head.appendChild(script);
      });
    }

    return () => {
      const scripts = document.head.querySelectorAll('script[data-nv-jsonld="true"]');
      scripts.forEach((el) => el.remove());
    };
  }, [title, description, canonicalPath, jsonLd]);
}

export const HAIR_SALON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: 'Nicole Vinti — Hair Stylist & Consulente d’Immagine',
  image: MEDIA.nicolePortrait,
  telephone: '+390331777600',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via E. Ferrario, 24',
    addressLocality: 'Gallarate',
    addressRegion: 'VA',
    postalCode: '21013',
    addressCountry: 'IT',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '09:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '12:00', closes: '21:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '09:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '09:00', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '18:00' },
  ],
  sameAs: [
    'https://www.instagram.com/nicole.vinti_official/',
    'https://www.instagram.com/nicole_vinti_bridalhairstylist/',
    'https://www.instagram.com/nvfashioncollection/',
  ],
};

export function createFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
