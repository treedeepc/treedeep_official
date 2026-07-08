import { SITE_CODE, REVALIDATE } from '@/lib/config';
import { apiFetch, apiFetchText } from './client';
import type {
  PublicSiteDTO,
  ColumnDTO,
  FooterLinkDTO,
  PageResult,
  ContentSummaryDTO,
  PublicContentDTO,
} from '@/lib/types/cms';

const BASE = `/api/public/sites/${SITE_CODE}`;

export async function getSiteConfig(): Promise<PublicSiteDTO> {
  return apiFetch<PublicSiteDTO>(BASE, {
    revalidate: REVALIDATE.site,
  });
}

export async function getColumnTree(language = 'zh-CN'): Promise<ColumnDTO[]> {
  return apiFetch<ColumnDTO[]>(`${BASE}/columns/tree?language=${language}`, {
    revalidate: REVALIDATE.navigation,
  });
}

export async function getColumnDetail(slug: string, language = 'zh-CN') {
  return apiFetch<ColumnDTO>(`${BASE}/columns/${slug}?language=${language}`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getSiteContentList(params: {
  columnId?: number;
  language?: string;
  page?: number;
  size?: number;
}): Promise<PageResult<ContentSummaryDTO>> {
  const searchParams = new URLSearchParams();
  if (params.columnId) searchParams.set('columnId', String(params.columnId));
  searchParams.set('language', params.language || 'zh-CN');
  searchParams.set('page', String(params.page || 1));
  searchParams.set('size', String(params.size || 20));

  return apiFetch<PageResult<ContentSummaryDTO>>(
    `${BASE}/content?${searchParams.toString()}`,
    { revalidate: REVALIDATE.list },
  );
}

export async function getSiteContentBySlug(slug: string): Promise<PublicContentDTO> {
  return apiFetch<PublicContentDTO>(`${BASE}/contents/${slug}`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getFooterLinks(): Promise<FooterLinkDTO[]> {
  return apiFetch<FooterLinkDTO[]>(`${BASE}/footer-links`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getFAQ(): Promise<string> {
  return apiFetchText(`${BASE}/faq`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getSitemapXml(): Promise<string> {
  return apiFetchText(`${BASE}/sitemap.xml`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getRobotsTxt(): Promise<string> {
  return apiFetchText(`${BASE}/robots.txt`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getRssXml(): Promise<string> {
  return apiFetchText(`${BASE}/rss.xml`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getLlmsTxt(): Promise<string> {
  return apiFetchText(`${BASE}/llms.txt`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getLlmsFullTxt(): Promise<string> {
  return apiFetchText(`${BASE}/llms-full.txt`, {
    revalidate: REVALIDATE.site,
  });
}
