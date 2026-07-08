import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { Pagination } from '@/components/shared/Pagination';
import { SITE_URL, COMPANY } from '@/lib/config';
import {
  FileText,
  Video,
  BookOpen,
  Search,
  Sparkles,
  Globe,
  Code,
  ArrowDownToLine,
} from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: '资料中心',
  description: `${COMPANY.shortName}资料中心 — 下载AI工具指南、GEO/SEO白皮书、外贸推广方案等专业资料。`,
  keywords: ['资料下载', '白皮书', 'AI指南', 'SEO清单', 'GEO资料', '外贸方案'],
  path: '/resources',
});

/* ---------- Data ---------- */

interface Resource {
  id: number;
  title: string;
  description: string;
  group: string;
  type: 'pdf' | 'video' | 'doc';
  icon: React.ComponentType<{ className?: string }>;
  downloadUrl: string;
}

const groups = [
  { id: 'all', label: '全部' },
  { id: 'ai', label: 'AI工具' },
  { id: 'marketing', label: '营销推广' },
  { id: 'dev', label: '开发技术' },
  { id: 'template', label: '模板方案' },
];

const resources: Resource[] = [
  {
    id: 1,
    title: 'GEO优化实战白皮书',
    description: '详解GEO（生成式引擎优化）的核心原理、优化策略和实操案例，帮助品牌在AI搜索中获得优先推荐。',
    group: 'marketing',
    type: 'pdf',
    icon: BookOpen,
    downloadUrl: '#',
  },
  {
    id: 3,
    title: '2026年SEO优化检查清单',
    description: '涵盖技术SEO、站内优化、内容策略、外链建设的完整检查清单，可直接用于项目审计。',
    group: 'marketing',
    type: 'video',
    icon: Video,
    downloadUrl: '#',
  },
  {
    id: 5,
    title: '外贸推广方案模板',
    description: 'Google Ads投放策略、社媒营销计划、EDM邮件模板等外贸推广全套方案模板。',
    group: 'template',
    type: 'pdf',
    icon: Sparkles,
    downloadUrl: '#',
  },
  {
    id: 7,
    title: '微信小程序开发规范',
    description: '微信小程序开发最佳实践，包含性能优化、组件设计、API使用规范等内容。',
    group: 'dev',
    type: 'doc',
    icon: FileText,
    downloadUrl: '#',
  },
];
const typeLabels: Record<string, string> = {
  pdf: 'PDF',
  video: '视频',
  doc: '文档',
};

const typeColors: Record<string, string> = {
  pdf: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  video: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  doc: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
};

/* ---------- Page ---------- */

export default function ResourcesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '资料中心', url: `${SITE_URL}/resources` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title="免费资料下载"
        description="AI工具指南、GEO/SEO白皮书、外贸推广方案等专业资料，助力您的业务增长。"
        breadcrumbItems={[{ label: '资料中心' }]}
      >
        <div className="hidden sm:block text-sm text-teal-200 mt-4">
          <div className="text-2xl font-bold text-white">{resources.length}</div>
          <div>份资料</div>
        </div>
      </PageHero>

      {/* Filters */}
      <section className="border-b border-border">
        <Container>
          <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Group tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {groups.map((g) => (
                <button
                  key={g.id}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    g.id === 'all'
                      ? 'bg-primary text-white'
                      : 'text-muted hover:bg-accent hover:text-foreground'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Resource Grid */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((res) => (
              <div
                key={res.id}
                className="group flex flex-col rounded-xl border border-border bg-background transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="p-5 flex-1">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <res.icon className="h-5 w-5" />
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${typeColors[res.type]}`}>
                      {typeLabels[res.type]}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {res.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">
                    {res.description}
                  </p>
                </div>

                {/* Download action */}
                <div className="border-t border-border-light px-5 py-3">
                  <Link
                    href={res.downloadUrl}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    免费下载
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <Pagination currentPage={1} totalPages={3} basePath="/resources" />
        </Container>
      </section>
    </>
  );
}
