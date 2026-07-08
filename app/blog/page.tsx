import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { Pagination } from '@/components/shared/Pagination';
import { SITE_URL, COMPANY } from '@/lib/config';
import {
  Calendar,
  Clock,
  Eye,
  ArrowRight,
  TrendingUp,
  Tag,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: '技术博客',
  description: `${COMPANY.shortName}技术博客 — 深入分享AI工具实战、GEO/SEO优化、外贸推广、软件开发等领域的专业知识与实践经验。`,
  keywords: ['技术博客', 'AI工具教程', 'GEO优化', 'SEO实战', '外贸推广', '软件开发'],
  path: '/blog',
});

/* ---------- Data ---------- */

interface Post {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  views: number;
  coverImage: string;
  featured?: boolean;
}

// Deterministic random image for each post based on id
function getCoverImage(id: number): string {
  return `https://pic.ltywl.top/mn/api.php?blog${id}`;
}

const posts: Post[] = [
  {
    id: 1,
    title: 'GEO优化完全指南：如何让AI搜索引擎推荐你的品牌',
    slug: 'geo-optimization-guide',
    summary: '随着ChatGPT、Perplexity等AI搜索引擎的兴起，GEO（Generative Engine Optimization）成为品牌营销的新战场。本文从原理到实操，详解GEO优化的核心策略与落地方法。',
    category: 'GEO优化',
    tags: ['GEO', 'AI搜索', 'ChatGPT', '品牌优化'],
    date: '2026-07-05',
    readTime: '12 分钟',
    views: 1280,
    coverImage: getCoverImage(1),
    featured: true,
  },
  {
    id: 2,
    title: '外贸企业如何利用AI建站提升海外获客效率',
    slug: 'ai-website-for-trade',
    summary: 'AI建站技术正在改变外贸企业的数字化营销方式。从智能设计到SEO预优化，详解AI建站如何帮助外贸企业提升海外获客效率。',
    category: '外贸推广',
    tags: ['AI建站', '外贸', '海外营销', 'Google Ads'],
    date: '2026-07-01',
    readTime: '8 分钟',
    views: 960,
    coverImage: getCoverImage(2),
  },
  {
    id: 3,
    title: '2026年SEO趋势：AI时代的搜索引擎优化策略',
    slug: 'seo-trends-2026',
    summary: 'AI正在深刻改变搜索引擎的工作方式。本文分析2026年SEO领域的关键趋势，帮助您制定适应AI时代的SEO策略。',
    category: 'SEO优化',
    tags: ['SEO', '百度优化', 'Google', '搜索算法'],
    date: '2026-06-28',
    readTime: '10 分钟',
    views: 1540,
    coverImage: getCoverImage(3),
  },
  {
    id: 4,
    title: 'Claude Code 实战：用AI Agent自动化你的开发工作流',
    slug: 'claude-code-workflow',
    summary: '深度实战教程，手把手教你用Claude Code构建自动化开发工作流，从代码生成到测试部署，全面提升研发效率。',
    category: 'AI工具',
    tags: ['Claude Code', 'AI Agent', '开发效率', '自动化'],
    date: '2026-06-25',
    readTime: '15 分钟',
    views: 2100,
    coverImage: getCoverImage(4),
  },
  {
    id: 5,
    title: '微信小程序开发最佳实践：性能优化与用户体验',
    slug: 'wechat-miniprogram-best-practices',
    summary: '从启动性能优化到交互体验提升，分享微信小程序开发中的最佳实践和踩坑经验。',
    category: '开发实战',
    tags: ['小程序', '微信开发', '性能优化', '前端'],
    date: '2026-06-20',
    readTime: '11 分钟',
    views: 650,
    coverImage: getCoverImage(5),
  },
  {
    id: 6,
    title: '物联网入门：MQTT协议详解与IoT实战',
    slug: 'iot-mqtt-guide',
    summary: 'MQTT是物联网领域最常用的消息协议之一。本文从原理到实战，详细介绍MQTT协议及其在IoT项目中的应用。',
    category: '物联网',
    tags: ['IoT', 'MQTT', '嵌入式', '物联网平台'],
    date: '2026-06-15',
    readTime: '13 分钟',
    views: 520,
    coverImage: getCoverImage(6),
  },
  {
    id: 7,
    title: 'Google Ads投放策略：外贸企业如何降低CPC提升转化',
    slug: 'google-ads-strategy',
    summary: '基于实战经验总结的Google Ads投放策略，涵盖关键词匹配、出价策略、广告文案优化等核心环节。',
    category: '外贸推广',
    tags: ['Google Ads', '外贸', 'SEM', '转化优化'],
    date: '2026-06-10',
    readTime: '9 分钟',
    views: 870,
    coverImage: getCoverImage(7),
  },
  {
    id: 8,
    title: 'Codex 实战教程：AI辅助编码从入门到精通',
    slug: 'codex-tutorial',
    summary: 'OpenAI Codex系列教程，从基础代码生成到复杂项目辅助，掌握AI编程工具的核心用法与进阶技巧。',
    category: 'AI工具',
    tags: ['Codex', 'OpenAI', 'AI编程', '效率工具'],
    date: '2026-06-05',
    readTime: '14 分钟',
    views: 1850,
    coverImage: getCoverImage(8),
  },
  {
    id: 9,
    title: '结构化数据与Schema标记：提升网站SEO表现的关键',
    slug: 'structured-data-seo',
    summary: '详解JSON-LD结构化数据的实现方法，以及如何通过Schema标记提升网站在搜索引擎中的展示效果和点击率。',
    category: 'SEO优化',
    tags: ['SEO', 'Schema', 'JSON-LD', '结构化数据'],
    date: '2026-05-28',
    readTime: '10 分钟',
    views: 690,
    coverImage: getCoverImage(9),
  },
];

const categories = [
  { name: '全部', count: posts.length },
  { name: 'AI工具', count: 2 },
  { name: 'GEO优化', count: 1 },
  { name: 'SEO优化', count: 2 },
  { name: '外贸推广', count: 2 },
  { name: '开发实战', count: 1 },
  { name: '物联网', count: 1 },
];

const popularTags = [
  'GEO', 'SEO', 'Claude Code', 'Codex', 'AI Agent', 'Google Ads',
  '外贸', '小程序', 'IoT', 'MQTT', 'JSON-LD', 'AI搜索',
];

const popularPosts = posts
  .slice()
  .sort((a, b) => b.views - a.views)
  .slice(0, 5);

/* ---------- Page ---------- */

export default function BlogPage() {
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '技术博客', url: `${SITE_URL}/blog` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title="知识分享"
        description="深入AI工具实战、数字营销、软件开发等领域的专业文章与实践经验。"
        breadcrumbItems={[{ label: '技术博客' }]}
      >
        {/* Stats: post count and category count */}
        <div className="hidden sm:flex items-center gap-6 text-sm text-teal-200 mt-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{posts.length}</div>
            <div>篇文章</div>
          </div>
          <div className="h-8 w-px bg-teal-500" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{categories.length - 1}</div>
            <div>个分类</div>
          </div>
        </div>
      </PageHero>

      {/* Featured article */}
      {featured && (
        <section className="border-b border-border">
          <Container>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid gap-8 py-10 lg:grid-cols-5 lg:items-center"
            >
              <div className="lg:col-span-2">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={featured.coverImage}
                    alt={featured.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3 mb-3">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    精选
                  </span>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {featured.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {featured.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {featured.readTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-4 w-4" />
                    {featured.views.toLocaleString()} 阅读
                  </span>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  阅读全文
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* Main content area */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-4">
            {/* Posts list */}
            <div className="lg:col-span-3">
              <div className="grid gap-6 sm:grid-cols-2">
                {rest.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col rounded-xl border border-border bg-background transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md overflow-hidden"
                  >
                    <div className="aspect-[16/7] overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                      {/* Tags */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-surface px-1.5 py-0.5 text-[10px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="border-t border-border-light px-5 py-3 flex items-center justify-between text-xs text-muted">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {post.views.toLocaleString()}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <Pagination currentPage={1} totalPages={12} basePath="/blog" />
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Author card */}
              <div className="rounded-xl border border-border bg-background overflow-hidden">
                {/* Cover */}
                <div className="relative h-28 bg-gradient-to-br from-teal-600 via-teal-700 to-teal-900">
                  <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                    <div className="h-20 w-20 rounded-full bg-background border-4 border-white dark:border-slate-800 flex items-center justify-center shadow-lg transition-all duration-500 cursor-pointer hover:rotate-180 hover:shadow-[0_0_20px_rgba(8,108,106,0.5),0_0_40px_rgba(8,108,106,0.2)]">
                      <span className="text-3xl font-bold text-primary">T</span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="pt-12 pb-5 px-5 text-center">
                  <h3 className="text-base font-bold text-foreground">{COMPANY.shortName}</h3>
                  <p className="mt-3 text-xs text-muted leading-relaxed">
                    专注AI工具实战、GEO/SEO优化、外贸推广与软件开发的技术团队。
                  </p>

                  {/* Stats */}
                  <div className="mt-4 flex items-center justify-center gap-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{posts.length}</div>
                      <div className="text-[10px] text-muted">文章</div>
                    </div>
                    <div className="h-8 w-px bg-border" />
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{categories.length - 1}</div>
                      <div className="text-[10px] text-muted">分类</div>
                    </div>
                    <div className="h-8 w-px bg-border" />
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">5K+</div>
                      <div className="text-[10px] text-muted">读者</div>
                    </div>
                  </div>

                  {/* Social links */}
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {/* GitHub */}
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-900 hover:text-white dark:hover:bg-slate-600" aria-label="GitHub">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                    </a>
                    {/* WeChat */}
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors hover:bg-[#07C160] hover:text-white cursor-pointer" aria-label="微信">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05a6.428 6.428 0 0 1-.253-1.838c0-3.776 3.476-6.842 7.768-6.842.256 0 .507.017.755.04C16.763 4.638 13.08 2.188 8.691 2.188zm-2.87 4.82a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm5.74 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" /><path d="M23.76 14.946c0-3.336-3.24-6.052-7.24-6.052-3.998 0-7.238 2.716-7.238 6.052 0 3.337 3.24 6.053 7.239 6.053.854 0 1.674-.13 2.438-.356a.727.727 0 0 1 .602.082l1.53.896a.274.274 0 0 0 .142.046.243.243 0 0 0 .243-.243c0-.06-.023-.117-.039-.176l-.315-1.217a.487.487 0 0 1 .182-.557c1.515-1.115 2.46-2.748 2.46-4.53zM14.16 13.93a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.8 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" /></svg>
                    </span>
                    {/* Twitter/X */}
                    <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors hover:bg-black hover:text-white" aria-label="X">
                      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </a>
                    {/* RSS */}
                    <a href="/rss.xml" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors hover:bg-orange-500 hover:text-white" aria-label="RSS">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z" /></svg>
                    </a>
                    {/* Email */}
                    <a href={`mailto:${COMPANY.email}`} className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors hover:bg-primary hover:text-white" aria-label="Email">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="rounded-xl border border-border bg-background p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
                  <Tag className="h-4 w-4 text-primary" />
                  文章分类
                </h3>
                <ul className="space-y-1">
                  {categories.map((cat) => (
                    <li key={cat.name}>
                      <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-primary group">
                        <span className={cat.name === '全部' ? 'font-medium text-primary' : 'text-muted group-hover:text-primary'}>
                          {cat.name}
                        </span>
                        <span className="rounded-full bg-surface px-2 py-0.5 text-xs text-muted">
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popular posts */}
              <div className="rounded-xl border border-border bg-background p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  热门文章
                </h3>
                <ul className="space-y-3">
                  {popularPosts.map((post, i) => (
                    <li key={post.id}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group flex items-start gap-3"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-teal-50 dark:bg-teal-900/20 text-xs font-bold text-primary">
                          {i + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </p>
                          <span className="mt-0.5 text-xs text-muted">
                            {post.views.toLocaleString()} 阅读
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags cloud */}
              <div className="rounded-xl border border-border bg-background p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">热门标签</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <span
                      key={tag}
                      className="cursor-pointer rounded-full border border-border px-3 py-1 text-xs text-muted transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 p-5 text-white dark:from-teal-800 dark:to-teal-950">
                <h3 className="text-sm font-semibold">需要专业咨询？</h3>
                <p className="mt-2 text-xs text-teal-100 leading-relaxed">
                  我们的团队随时为您提供AI工具、SEO优化、外贸推广等方面的专业建议。
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-50 dark:hover:bg-teal-900/20"
                >
                  免费咨询
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
