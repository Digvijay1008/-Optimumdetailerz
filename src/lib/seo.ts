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
  type?: 'WebPage' | 'CollectionPage';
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
