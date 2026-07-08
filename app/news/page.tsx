import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { Pagination } from '@/components/shared/Pagination';
import { SITE_URL, COMPANY } from '@/lib/config';
import { Calendar, Newspaper, ArrowRight, Archive } from 'lucide-react';
import { allNews, categoryColors } from './data';

export const metadata: Metadata = generatePageMetadata({
  title: '新闻动态',
  description: `${COMPANY.shortName}最新资讯、公司动态、服务成果与行业洞察。`,
  keywords: ['公司动态', '新闻资讯', 'AI行业动态', '企业新闻'],
  path: '/news',
});

const HISTORY_PAGE_SIZE = 6;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function NewsPage({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page || '1', 10));

  const featured = allNews.slice(0, 2);
  const recent = allNews.slice(2, 4);
  const historyItems = allNews.slice(4);
  const totalPages = Math.ceil(historyItems.length / HISTORY_PAGE_SIZE);
  const paginatedHistory = historyItems.slice(
    (currentPage - 1) * HISTORY_PAGE_SIZE,
    currentPage * HISTORY_PAGE_SIZE,
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '新闻动态', url: `${SITE_URL}/news` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title="新闻动态"
        description={`了解${COMPANY.shortName}最新资讯、服务成果与行业洞察。`}
        breadcrumbItems={[{ label: '新闻动态' }]}
      >
        <Link
          href="#history"
          className="hidden sm:inline-flex items-center gap-2 mt-4 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          <Archive className="h-4 w-4" />
          更多新闻
        </Link>
      </PageHero>

      {/* Latest News */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="flex items-center gap-3 mb-8">
            <div className="h-5 w-1 rounded-full bg-primary" />
            <h2 className="text-lg font-bold text-foreground">最新动态</h2>
          </div>

          {/* Featured: 2 large cards */}
          <div className="grid gap-6 md:grid-cols-2 mb-6">
            {featured.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-border bg-background transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[16/8] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={`https://pic.ltywl.top/mn/api.php?news${item.id}`}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[item.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Recent: compact list */}
          <div className="space-y-3">
            {recent.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group flex gap-5 rounded-xl border border-border bg-background p-5 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-900/20 text-teal-700">
                  <Newspaper className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${categoryColors[item.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-muted line-clamp-1">{item.summary}</p>
                </div>
                <div className="hidden sm:flex items-center">
                  <ArrowRight className="h-4 w-4 text-muted group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* History News */}
      <section id="history" className="bg-surface py-12 sm:py-16 scroll-mt-20">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="h-5 w-1 rounded-full bg-muted" />
              <h2 className="text-lg font-bold text-foreground">更多新闻</h2>
              <span className="text-xs text-muted">共 {historyItems.length} 条</span>
            </div>
            {currentPage > 1 && (
              <Link href="/news" className="text-xs text-primary hover:text-primary-dark transition-colors">
                回到最新
              </Link>
            )}
          </div>

          <div className="space-y-3">
            {paginatedHistory.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-lg border border-border bg-background px-5 py-4 transition-all hover:shadow-sm"
              >
                <div className="flex items-center gap-2 sm:contents">
                <span className="flex items-center gap-1 shrink-0 text-xs text-muted sm:w-24">
                  <Calendar className="h-3 w-3" />
                  {item.date}
                </span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${categoryColors[item.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                  {item.category}
                </span>
                </div>
                <h4 className="flex-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1 sm:truncate">
                  {item.title}
                </h4>
                <ArrowRight className="hidden sm:block h-3.5 w-3.5 shrink-0 text-muted opacity-0 group-active:opacity-100 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath="/news"
              hash="#history"
            />
          )}
        </Container>
      </section>
    </>
  );
}
