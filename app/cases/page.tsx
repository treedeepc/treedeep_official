import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { SITE_URL } from '@/lib/config';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { allCases, allCategories } from './data';
import { Pagination } from '@/components/shared/Pagination';

const ITEMS_PER_PAGE = 8;

export const metadata: Metadata = generatePageMetadata({
  title: '案例展示',
  description: '树深科技成功案例 — 覆盖AI建站、GEO优化、SEO、外贸推广、软件开发、物联网、AI培训等领域的真实项目成果与客户价值。',
  keywords: ['成功案例', '项目案例', 'AI建站案例', 'SEO案例', '外贸推广案例', '软件开发案例', '物联网案例'],
  path: '/cases',
});

function getFilteredCases(category?: string) {
  if (!category || category === '全部') return allCases;
  return allCases.filter((c) => c.category === category);
}

function getTotalPages(count: number) {
  return Math.max(1, Math.ceil(count / ITEMS_PER_PAGE));
}

export default function CasesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  // We need to handle this synchronously for static generation
  // In Next.js 15+, searchParams is a Promise
  const resolvedParams = (searchParams as unknown as { category?: string; page?: string }) || {};
  const currentCategory = resolvedParams.category || '全部';
  const currentPage = Math.max(1, parseInt(resolvedParams.page || '1', 10));

  const filteredCases = getFilteredCases(currentCategory);
  const totalPages = getTotalPages(filteredCases.length);
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedCases = filteredCases.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const featuredCase = allCases.find((c) => c.featured);
  const nonFeaturedCases = paginatedCases.filter((c) => !c.featured || currentCategory !== '全部');

  const buildUrl = (category: string, page: number) => {
    const params = new URLSearchParams();
    if (category !== '全部') params.set('category', category);
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    return `/cases${qs ? `?${qs}` : ''}`;
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '案例展示', url: `${SITE_URL}/cases` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title="案例展示"
        description="精选项目案例，展示我们在AI技术、数字营销、软件开发等领域的专业能力。"
        breadcrumbItems={[{ label: '案例展示' }]}
      />

      {/* Featured Case */}
      {currentCategory === '全部' && featuredCase && (
        <section className="bg-surface py-12 sm:py-16">
          <Container>
            <Link
              href={`/cases/${featuredCase.slug}`}
              className="group relative block overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 shadow-xl transition-all hover:shadow-2xl"
            >
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/[0.06]" />
                <div className="absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-white/[0.04]" />
              </div>
              <div className="relative flex flex-col lg:flex-row">
                {/* Content */}
                <div className="flex-1 p-8 sm:p-12 lg:p-16">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" />
                    精选案例
                  </div>
                  <span className="ml-2 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                    {featuredCase.category}
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                    {featuredCase.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-teal-100">
                    {featuredCase.summary}
                  </p>
                  <div className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-teal-700 shadow-sm transition-all group-hover:gap-3 group-hover:bg-teal-50 dark:hover:bg-teal-900/20">
                    查看案例详情
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
                {/* Metric Panel */}
                <div className="flex items-center justify-center border-t border-white/10 bg-white/[0.06] px-8 py-10 backdrop-blur-sm lg:border-t-0 lg:border-l lg:px-12 lg:py-16">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3">
                      <TrendingUp className="h-5 w-5 text-teal-200" />
                      <span className="text-3xl font-bold text-white sm:text-4xl">
                        {featuredCase.metrics.split('/')[0].trim().replace(/[^\d%+]+$/, '')}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-medium text-teal-200">
                      {featuredCase.metrics.includes('/')
                        ? featuredCase.metrics
                        : featuredCase.metrics.replace(/^[\d%+]+/, '').trim() || '核心成果'}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* Filter + Grid */}
      <section className="py-12 sm:py-16">
        <Container>
          {/* Category Filter */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {['全部', ...allCategories].map((cat) => {
              const isActive = cat === currentCategory;
              return (
                <Link
                  key={cat}
                  href={buildUrl(cat, 1)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-md shadow-primary/25'
                      : 'border border-border bg-background text-foreground hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="mb-6 text-sm text-muted">
            共 {filteredCases.length} 个案例
            {currentCategory !== '全部' && (
              <span>
                {' '}— 筛选: {currentCategory}
                <Link href="/cases" className="ml-2 text-primary hover:underline">
                  清除筛选
                </Link>
              </span>
            )}
          </div>

          {/* Cases Grid */}
          {nonFeaturedCases.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
              {nonFeaturedCases.map((caseItem) => (
                <CaseCard key={caseItem.slug} caseItem={caseItem} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-lg text-muted">该分类暂无案例</p>
              <Link href="/cases" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
                查看全部案例
              </Link>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              basePath="/cases"
              buildUrl={(page) => buildUrl(currentCategory, page)}
            />
          )}
        </Container>
      </section>
    </>
  );
}

function CaseCard({ caseItem }: { caseItem: (typeof allCases)[number] }) {
  return (
    <Link
      href={`/cases/${caseItem.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
    >
      {/* Cover with background image + gradient overlay + decorative shapes */}
      <div className={`relative aspect-[16/8] overflow-hidden`}>
        {/* Background image — zooms and clears on hover */}
        <img
          src={`https://pic.ltywl.top/mn/api.php?${caseItem.slug}`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-500 group-active:scale-110 group-active:opacity-80 group-hover:scale-110 group-hover:opacity-80"
          loading="lazy"
        />
        {/* Gradient tint — fades on hover to reveal image */}
        <div className={`absolute inset-0 bg-gradient-to-br ${caseItem.gradient} opacity-70 transition-opacity duration-500 group-active:opacity-40 group-hover:opacity-40`} />
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.08]" />
        <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-white/[0.06]" />
        {/* Title text */}
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white/90 drop-shadow-sm">
          {caseItem.title.slice(0, 4)}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {caseItem.category}
          </span>
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
          {caseItem.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {caseItem.summary}
        </p>

        {/* Metric Badge */}
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-surface px-3 py-2">
          <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
          <span className="text-sm font-semibold text-foreground">{caseItem.metrics}</span>
        </div>

        {/* Link */}
        <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all group-hover:gap-2.5">
          查看案例
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </Link>
  );
}
