import type { MetadataRoute } from 'next';
import { SITE_URL, SITE_CODE, API_BASE, REVALIDATE } from '@/lib/config';
import { allNews } from '@/app/news/data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    // News detail pages
    ...allNews.map((item) => ({
      url: `${SITE_URL}/news/${item.slug}`,
      lastModified: new Date(item.date),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
    { url: `${SITE_URL}/cases`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/resources`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    // Service detail pages
    { url: `${SITE_URL}/services/ai-teaching`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/services/ai-website`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/services/geo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/services/trade-promotion`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/services/seo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/services/software-dev`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/services/hardware-dev`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/services/iot`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    // Case detail pages
    { url: `${SITE_URL}/cases/ecommerce-geo-ai`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/manufacturer-trade-promotion`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/tech-company-ai-agent`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/tech-firm-seo-overhaul`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/retail-miniprogram-erp`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/agriculture-iot-smart-farm`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/fintech-ai-training`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/crossborder-ai-website`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/logistics-seo-tracking`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/education-seo-content`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/enterprise-erp-system`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cases/trade-seo-geo-combo`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];

  // Fetch blog posts for sitemap
  try {
    const res = await fetch(
      `${API_BASE}/api/public/cms/contents?contentTypeId=1&page=1&size=100`,
      { next: { revalidate: REVALIDATE.content } },
    );
    const json = await res.json();

    if (json.code === 200 && json.data?.items) {
      const blogPages: MetadataRoute.Sitemap = json.data.items.map(
        (item: { slug: string; publishedAt: string; lastModifiedAt?: string }) => ({
          url: `${SITE_URL}/blog/${item.slug}`,
          lastModified: new Date(item.lastModifiedAt || item.publishedAt),
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        }),
      );
      return [...staticPages, ...blogPages];
    }
  } catch {
    // If CMS is unavailable, return static pages only
  }

  return staticPages;
}
