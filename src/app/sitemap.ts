import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://optimumdetailerz.com';
  const lastModified = new Date().toISOString();

  const routes: Array<{
    path: string;
    changeFrequency: 'weekly' | 'monthly';
    priority: number;
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services/ppf', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/ceramic-coating', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/showroom', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/transparency', changeFrequency: 'monthly', priority: 0.8 },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
