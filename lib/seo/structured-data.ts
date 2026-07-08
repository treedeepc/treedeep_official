import { COMPANY, SITE_URL } from '@/lib/config';

interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  alternateName: string;
  url: string;
  logo: string;
  description: string;
  foundingDate: string;
  email: string;
  telephone: string;
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  sameAs: string[];
  knowsAbout: string[];
  serviceType: string[];
}

export function generateOrganizationSchema(): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    alternateName: COMPANY.shortNameEn,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: '专注于AI工具教学、企业AI Agent开发、AI建站、外贸推广、GEO/SEO优化、软件开发的技术服务公司',
    foundingDate: `${COMPANY.founded}-01-01`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address,
      addressLocality: '深圳',
      addressRegion: '广东省',
      addressCountry: 'CN',
    },
    sameAs: [],
    knowsAbout: [
      'AI工具教学（Codex、Claude Code、OpenClaw）',
      '企业AI Agent开发',
      'AI智能建站',
      '外贸推广',
      'GEO生成式引擎优化',
      'SEO搜索引擎优化',
      '软件开发',
      'App开发',
      '小程序开发',
      '硬件开发',
      '物联网',
    ],
    serviceType: [
      'AI Tool Training',
      'AI Agent Development',
      'AI Website Building',
      'Foreign Trade Promotion',
      'GEO Optimization',
      'SEO Optimization',
      'Software Development',
      'Hardware Development',
      'IoT Solutions',
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY.name,
    url: SITE_URL,
    description: COMPANY.slogan,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

interface ArticleSchemaInput {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  modifiedAt?: string;
  author?: string;
}

export function generateArticleSchema(input: ArticleSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    url: input.url,
    image: input.image,
    datePublished: input.publishedAt,
    dateModified: input.modifiedAt || input.publishedAt,
    author: {
      '@type': 'Organization',
      name: input.author || COMPANY.shortName,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.url,
    },
  };
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url,
    image: service.image,
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'Country',
      name: 'China',
    },
  };
}
