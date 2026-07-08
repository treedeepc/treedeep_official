import type { Metadata } from 'next';
import { COMPANY, SITE_URL, SITE_CODE } from '@/lib/config';

interface PageSEO {
  title?: string;
  description?: string;
  keywords?: string[];
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noindex?: boolean;
}

export function generatePageMetadata(seo: PageSEO = {}): Metadata {
  const {
    title,
    description = COMPANY.slogan,
    keywords = [],
    path = '',
    image,
    type = 'website',
    noindex = false,
  } = seo;

  const fullTitle = title
    ? `${title} | ${COMPANY.shortName}`
    : `${COMPANY.name} - ${COMPANY.slogan}`;

  const url = `${SITE_URL}${path}`;
  const ogImage = image || `${SITE_URL}/og-default.jpg`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.length > 0 ? keywords.join(', ') : undefined,
    authors: [{ name: COMPANY.shortName }],
    creator: COMPANY.shortName,
    publisher: COMPANY.shortName,
    robots: noindex ? 'noindex, nofollow' : 'index, follow',
    alternates: {
      canonical: url,
      languages: {
        'zh-CN': `${SITE_URL}/zh-CN${path}`,
        'en': `${SITE_URL}/en${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: COMPANY.name,
      locale: 'zh_CN',
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title || COMPANY.shortName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
