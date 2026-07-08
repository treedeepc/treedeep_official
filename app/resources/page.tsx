import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { SITE_URL, COMPANY } from '@/lib/config';
import {
  FileText,
  Video,
  BookOpen,
  Search,
  Sparkles,
  Globe,
  Code,
  Tag,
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
  tags: string[];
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

const allTags = [
  'AI工具', 'GEO', 'SEO', '外贸', 'Claude Code', 'Codex',
  'Google Ads', '小程序', '白皮书', '检查清单', '入门指南',
];

const resources: Resource[] = [
  {
    id: 1,
    title: 'GEO优化实战白皮书',
    description: '详解GEO（生成式引擎优化）的核心原理、优化策略和实操案例，帮助品牌在AI搜索中获得优先推荐。',
    group: 'marketing',
    tags: ['GEO', '白皮书', 'AI工具'],
    type: 'pdf',
    icon: FileText,
    downloadUrl: '#',
  },
  {
    id: 2,
    title: 'Claude Code 从入门到精通',
    description: 'Claude Code完整使用教程，涵盖基础操作、高级用法、项目集成和自动化工作流搭建。',
    group: 'ai',
    tags: ['AI工具', 'Claude Code', '入门指南'],
    type: 'pdf',
    icon: BookOpen,
    downloadUrl: '#',
  },
  {
    id: 3,
    title: '2026年SEO优化检查清单',
    description: '涵盖技术SEO、站内优化、内容策略、外链建设的完整检查清单，可直接用于项目审计。',
    group: 'marketing',
    tags: ['SEO', '检查清单'],
    type: 'pdf',
    icon: Search,
    downloadUrl: '#',
  },
  {
    id: 4,
    title: 'Codex 实战教程视频',
    description: 'OpenAI Codex系列教学视频，从代码生成到复杂项目辅助，掌握AI编程工具的核心用法。',
    group: 'ai',
    tags: ['AI工具', 'Codex', '入门指南'],
    type: 'video',
    icon: Video,
    downloadUrl: '#',
  },
  {
    id: 5,
    title: '外贸推广方案模板',
    description: 'Google Ads投放策略、社媒营销计划、EDM邮件模板等外贸推广全套方案模板。',
    group: 'template',
    tags: ['外贸', 'Google Ads', '白皮书'],
    type: 'doc',
    icon: Globe,
    downloadUrl: '#',
  },
  {
    id: 6,
    title: 'AI Agent开发指南',
    description: '企业级AI Agent从需求分析、架构设计到部署上线的完整开发指南，附代码示例。',
    group: 'ai',
    tags: ['AI工具', 'Claude Code'],
    type: 'pdf',
    icon: Sparkles,
    downloadUrl: '#',
  },
  {
    id: 7,
    title: '微信小程序开发规范',
    description: '微信小程序开发最佳实践，包含性能优化、组件设计、API使用规范等内容。',
    group: 'dev',
    tags: ['小程序', '检查清单'],
    type: 'pdf',
    icon: Code,
    downloadUrl: '#',
  },
  {
    id: 8,
    title: 'GEO内容优化模板',
    description: '面向AI搜索引擎的内容结构化模板，帮助快速创建AI友好的高质量内容。',
    group: 'template',
    tags: ['GEO', '模板方案'],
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
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-muted shrink-0" />
              {allTags.slice(0, 6).map((tag) => (
                <span
                  key={tag}
                  className="cursor-pointer rounded-full border border-border px-2.5 py-0.5 text-xs text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  {tag}
                </span>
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
                className="group flex flex-col rounded-xl border border-border bg-background transition-all hover:-translate-y-0.5 hover:shadow-md"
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

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {res.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-surface px-1.5 py-0.5 text-[10px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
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
        </Container>
      </section>
    </>
  );
}
