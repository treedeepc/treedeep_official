import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { SITE_URL, COMPANY } from '@/lib/config';
import { PrevNextNav } from '@/components/shared/PrevNextNav';
import { RelatedItems } from '@/components/shared/RelatedItems';
import { allNews, categoryColors } from '@/app/news/data';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allNews.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const news = allNews.find((n) => n.slug === slug);
  if (!news) return {};
  return generatePageMetadata({
    title: news.title,
    description: news.summary,
    keywords: [news.category, '树深科技', '新闻动态'],
    path: `/news/${slug}`,
    type: 'article',
    publishedTime: news.date,
  });
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = allNews.findIndex((n) => n.slug === slug);
  const news = allNews[index];
  if (!news) notFound();

  const prev = index < allNews.length - 1 ? allNews[index + 1] : null;
  const next = index > 0 ? allNews[index - 1] : null;

  const related = allNews
    .filter((n) => n.id !== news.id && n.category === news.category)
    .slice(0, 3);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '新闻动态', url: `${SITE_URL}/news` },
    { name: news.title, url: `${SITE_URL}/news/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title={news.title}
        breadcrumbItems={[{ label: '新闻动态', href: '/news' }, { label: news.title }]}
      >
        <div className="mt-4 flex items-center gap-3 mb-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[news.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
            {news.category}
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-teal-200">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {COMPANY.shortName}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {news.date}
          </span>
        </div>
      </PageHero>

      {/* Content */}
      <section className="py-10 sm:py-14">
        <Container size="narrow">
          <article className="prose-content" dangerouslySetInnerHTML={{ __html: news.content }} />

          {/* Back link */}
          <div className="mt-10 pt-6 border-t border-border">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              返回新闻列表
            </Link>
          </div>

          {/* Prev / Next */}
          <div className="mt-8">
            <PrevNextNav
              prev={prev ? { title: prev.title, slug: prev.slug, href: `/news/${prev.slug}` } : null}
              next={next ? { title: next.title, slug: next.slug, href: `/news/${next.slug}` } : null}
              basePath="/news"
            />
          </div>

          {/* Related */}
          {related.length > 0 && (
            <RelatedItems
              items={related.map((n) => ({
                title: n.title,
                slug: n.slug,
                summary: n.summary,
                category: n.category,
                href: `/news/${n.slug}`,
              }))}
              title="相关资讯"
            />
          )}
        </Container>
      </section>
    </>
  );
}
