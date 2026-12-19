import { siteConfig } from '@/data/site';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://optimumdetailerz.com';

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: siteConfig.name,
    url: SITE_URL,
    description: siteConfig.description,
    inLanguage: 'en-IN',
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${SITE_URL}/#business`,
    name: siteConfig.name,
    url: SITE_URL,
    description: siteConfig.description,
    telephone: siteConfig.contact.phoneRaw,
    email: siteConfig.contact.email,
    hasMap:
      'https://www.google.com/maps/place/Optimum+Detailerz/@19.0315175,72.8847891,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c8a5b2f8acb1:0xade4348369aef177!8m2!3d19.0315175!4d72.887364!16s%2Fg%2F11clt18wvr',
    sameAs: [
      'https://www.instagram.com/optimum_detailerz/',
      'https://www.facebook.com/optimumdetailerz/',
    ],
    image: `${SITE_URL}/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.location.address}, ${siteConfig.location.area}`,
      addressLocality: siteConfig.location.city,
      addressRegion: 'Maharashtra',
      postalCode: siteConfig.location.pincode,
      addressCountry: 'IN',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Mumbai',
      },
      {
        '@type': 'State',
        name: 'Maharashtra',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Automotive Detailing & Protection Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Paint Protection Film (PPF) Installation',
            url: `${SITE_URL}/services/ppf`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Ceramic Coating & Paint Preparation',
            url: `${SITE_URL}/services/ceramic-coating`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Multi-Stage Paint Correction & Restoration Detailing',
            url: `${SITE_URL}/services`,
          },
        },
      ],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${params.path}#service`,
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    image: `${SITE_URL}${params.image}`,
    provider: {
      '@id': `${SITE_URL}/#business`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Mumbai',
    },
  };
}

export function buildWebPageSchema(params: {
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage';
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type || 'WebPage',
    '@id': `${SITE_URL}${params.path}#webpage`,
    name: params.name,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    about: {
      '@id': `${SITE_URL}/#business`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}${params.path}#article`,
    headline: params.headline,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    image: `${SITE_URL}${params.image}`,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    inLanguage: 'en-IN',
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: SITE_URL,
    },
    publisher: {
      '@id': `${SITE_URL}/#business`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${params.path}`,
    },
  };
}
