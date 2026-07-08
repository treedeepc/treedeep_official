import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { SITE_URL } from '@/lib/config';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;

  return generatePageMetadata({
    title: slug[slug.length - 1],
    path,
  });
}

export default async function CatchAllPage({ params }: Props) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;

  // TODO: Use CMS API to fetch content by slug
  // const content = await getSiteContentBySlug(slug.join('/'));
  // if (!content) notFound();

  // For now, show 404 for unimplemented routes
  notFound();
}
