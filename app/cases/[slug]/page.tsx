import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { COMPANY, SITE_URL } from '@/lib/config';
import {
  ArrowRight,
  ArrowLeft,
  Calendar,
  Layers,
  Target,
  CheckCircle,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { PrevNextNav } from '@/components/shared/PrevNextNav';
import { allCases, caseDetails } from '../data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(caseDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseData = caseDetails[slug];
  if (!caseData) return {};

  return generatePageMetadata({
    title: caseData.title,
    description: caseData.summary,
    keywords: [caseData.category, '成功案例', caseData.serviceType, '树深科技案例'],
    path: `/cases/${slug}`,
    type: 'article',
  });
}

export default async function CaseDetailPage({ params }: Props) {
  const { slug } = await params;
  const caseData = caseDetails[slug];

  if (!caseData) {
    notFound();
  }

  const relatedCases = caseData.relatedSlugs
    .map((s) => allCases.find((c) => c.slug === s))
    .filter(Boolean) as typeof allCases;

  // Find current case index for prev/next navigation
  const currentIndex = allCases.findIndex((c) => c.slug === slug);
  const prevCase = currentIndex > 0 ? allCases[currentIndex - 1] : null;
  const nextCase = currentIndex < allCases.length - 1 ? allCases[currentIndex + 1] : null;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '案例展示', url: `${SITE_URL}/cases` },
    { name: caseData.title, url: `${SITE_URL}/cases/${slug}` },
  ]);

  const caseSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: caseData.title,
    description: caseData.summary,
    url: `${SITE_URL}/cases/${slug}`,
    provider: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: SITE_URL,
    },
    datePublished: '2025-01-01',
    inLanguage: 'zh-CN',
    about: {
      '@type': 'Service',
      name: caseData.serviceType,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 to-teal-900 py-12 sm:py-16 lg:py-20 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/[0.03]" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/[0.04]" />
        </div>
        <Container className="relative">
          <Breadcrumb
            variant="light"
            items={[
              { label: '案例展示', href: '/cases' },
              { label: caseData.title },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-teal-100 backdrop-blur-sm">
              {caseData.category}
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {caseData.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-teal-100">
              {caseData.summary}
            </p>
          </div>
        </Container>
      </section>

      {/* Key Metrics Bar */}
      <section className="border-b border-border bg-background">
        <Container>
          <div className="grid grid-cols-1 divide-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <MetricBarItem
              icon={<Calendar className="h-5 w-5 text-primary" />}
              label="项目周期"
              value={caseData.projectPeriod}
            />
            <MetricBarItem
              icon={<Target className="h-5 w-5 text-primary" />}
              label="核心成果"
              value={caseData.coreResults}
            />
            <MetricBarItem
              icon={<Layers className="h-5 w-5 text-primary" />}
              label="服务类型"
              value={caseData.serviceType}
            />
          </div>
        </Container>
      </section>

      {/* Client Background / Challenge */}
      <section className="py-16 sm:py-20">
        <Container size="narrow">
          <SectionHeader
            icon={<Target className="h-6 w-6 text-primary" />}
            label="项目背景"
            title="客户挑战"
          />
          <div className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {caseData.challenge}
            </p>
          </div>
        </Container>
      </section>

      {/* Our Solution */}
      <section className="bg-background py-16 sm:py-20">
        <Container size="narrow">
          <SectionHeader
            icon={<Sparkles className="h-6 w-6 text-primary" />}
            label="解决方案"
            title="我们的方案"
          />
          <div className="mt-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {caseData.solution}
            </p>
            <div className="mt-8 space-y-4">
              {caseData.solutionHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-all hover:border-primary/20 hover:shadow-sm"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground sm:text-base">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Results & Achievements */}
      <section className="py-16 sm:py-20">
        <Container size="narrow">
          <SectionHeader
            icon={<TrendingUp className="h-6 w-6 text-primary" />}
            label="项目成果"
            title="成果与价值"
          />
          <div className="mt-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {caseData.resultsDescription}
            </p>

            {/* Result Metrics Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {caseData.resultMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-background p-5 text-center shadow-sm transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md sm:p-6"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity group-active:opacity-100 group-hover:opacity-100" />
                  <p className="text-2xl font-bold text-primary sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {caseData.extra && (
              <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-foreground">
                    {caseData.extra}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Prev / Next Navigation */}
      <section className="border-t border-border bg-surface py-10 sm:py-12">
        <Container size="narrow">
          <PrevNextNav
            prev={prevCase ? { title: prevCase.title, slug: prevCase.slug, href: `/cases/${prevCase.slug}` } : null}
            next={nextCase ? { title: nextCase.title, slug: nextCase.slug, href: `/cases/${nextCase.slug}` } : null}
            basePath="/cases"
          />
        </Container>
      </section>

      {/* Related Cases */}
      {relatedCases.length > 0 && (
        <section className="border-t border-border bg-surface py-16 sm:py-20">
          <Container>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              相关案例
            </h2>
            <p className="mt-3 text-muted">
              更多同领域的成功实践
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {relatedCases.map((related) => (
                <Link
                  key={related.slug}
                  href={`/cases/${related.slug}`}
                  className="group flex items-start gap-5 rounded-2xl border border-border bg-background p-5 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg sm:p-6"
                >
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${related.gradient}`}>
                    <span className="text-lg font-bold text-white/90">
                      {related.title.slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {related.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-foreground transition-colors group-hover:text-primary">
                      {related.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {related.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 to-teal-800 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/[0.05]" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/[0.04]" />
        </div>
        <Container size="narrow" className="relative text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            想要类似的成功？
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-teal-100">
            联系我们，获取免费的项目咨询和定制方案，让您的项目成为下一个成功案例。
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 font-semibold text-teal-700 shadow-lg transition-all hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:shadow-xl"
            >
              免费咨询
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-3.5 font-medium text-white transition-all hover:border-white/50 hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              返回案例列表
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function MetricBarItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 px-6 py-5">
      {icon}
      <div>
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}

function SectionHeader({
  icon,
  label,
  title,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
}) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
        {icon}
        {label}
      </div>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
