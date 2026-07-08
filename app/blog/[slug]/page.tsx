import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generatePageMetadata, generateBreadcrumbSchema, generateArticleSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { PrevNextNav } from '@/components/shared/PrevNextNav';
import { RelatedItems } from '@/components/shared/RelatedItems';
import { SITE_URL, COMPANY } from '@/lib/config';
import { Calendar, Eye, User, ArrowLeft, Share2, MessageSquare } from 'lucide-react';

/* ---------- Blog Posts Data ---------- */

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'GEO优化完全指南：如何让AI搜索引擎推荐你的品牌',
    slug: 'geo-optimization-guide',
    summary: '随着ChatGPT、Perplexity等AI搜索引擎的兴起，GEO（Generative Engine Optimization）成为品牌营销的新战场。本文从原理到实操，详解GEO优化的核心策略与落地方法。',
    category: 'GEO优化',
  },
  {
    id: 2,
    title: '外贸企业如何利用AI建站提升海外获客效率',
    slug: 'ai-website-for-trade',
    summary: 'AI建站技术正在改变外贸企业的数字化营销方式。从智能设计到SEO预优化，详解AI建站如何帮助外贸企业提升海外获客效率。',
    category: '外贸推广',
  },
  {
    id: 3,
    title: '2026年SEO趋势：AI时代的搜索引擎优化策略',
    slug: 'seo-trends-2026',
    summary: 'AI正在深刻改变搜索引擎的工作方式。本文分析2026年SEO领域的关键趋势，帮助您制定适应AI时代的SEO策略。',
    category: 'SEO优化',
  },
  {
    id: 4,
    title: 'Claude Code 实战：用AI Agent自动化你的开发工作流',
    slug: 'claude-code-workflow',
    summary: '深度实战教程，手把手教你用Claude Code构建自动化开发工作流，从代码生成到测试部署，全面提升研发效率。',
    category: 'AI工具',
  },
  {
    id: 5,
    title: '微信小程序开发最佳实践：性能优化与用户体验',
    slug: 'wechat-miniprogram-best-practices',
    summary: '从启动性能优化到交互体验提升，分享微信小程序开发中的最佳实践和踩坑经验。',
    category: '开发实战',
  },
  {
    id: 6,
    title: '物联网入门：MQTT协议详解与IoT实战',
    slug: 'iot-mqtt-guide',
    summary: 'MQTT是物联网领域最常用的消息协议之一。本文从原理到实战，详细介绍MQTT协议及其在IoT项目中的应用。',
    category: '物联网',
  },
  {
    id: 7,
    title: 'Google Ads投放策略：外贸企业如何降低CPC提升转化',
    slug: 'google-ads-strategy',
    summary: '基于实战经验总结的Google Ads投放策略，涵盖关键词匹配、出价策略、广告文案优化等核心环节。',
    category: '外贸推广',
  },
  {
    id: 8,
    title: 'Codex 实战教程：AI辅助编码从入门到精通',
    slug: 'codex-tutorial',
    summary: 'OpenAI Codex系列教程，从基础代码生成到复杂项目辅助，掌握AI编程工具的核心用法与进阶技巧。',
    category: 'AI工具',
  },
  {
    id: 9,
    title: '结构化数据与Schema标记：提升网站SEO表现的关键',
    slug: 'structured-data-seo',
    summary: '详解JSON-LD结构化数据的实现方法，以及如何通过Schema标记提升网站在搜索引擎中的展示效果和点击率。',
    category: 'SEO优化',
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // Placeholder - will use CMS getContentBySlug later
  return generatePageMetadata({
    title: '博客文章',
    description: '树深科技博客文章',
    path: `/blog/${slug}`,
    type: 'article',
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  // Placeholder data - will be replaced with CMS API call
  const post = {
    title: 'GEO优化完全指南：如何让AI搜索引擎推荐你的品牌',
    slug,
    summary: '随着ChatGPT、Perplexity等AI搜索引擎的兴起，GEO成为品牌营销的新战场。',
    content: '<p>GEO（Generative Engine Optimization）是面向AI搜索引擎的新一代优化策略...</p>',
    category: 'GEO优化',
    author: COMPANY.shortName,
    date: '2026-07-05',
    views: 1280,
  };

  if (!post) notFound();

  // Find current post index for prev/next navigation
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  // Find related posts (same category, exclude current, take 3)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '博客资讯', url: `${SITE_URL}/blog` },
    { name: post.title, url: `${SITE_URL}/blog/${slug}` },
  ]);

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.summary,
    url: `${SITE_URL}/blog/${slug}`,
    publishedAt: post.date,
    author: post.author,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="py-8">
        <Container size="narrow">
          <Breadcrumb items={[{ label: '博客资讯', href: '/blog' }, { label: post.title }]} />

          <article className="mt-8">
            {/* Header */}
            <header>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {post.category}
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {post.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="h-4 w-4" />
                  {post.views} 阅读
                </span>
              </div>
            </header>

            {/* Content */}
            <div className="mt-10 prose-content" dangerouslySetInnerHTML={{ __html: post.content }} />

            {/* Share & Actions */}
            <div className="mt-10 flex items-center justify-between border-t border-border py-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
                返回博客列表
              </Link>
              <button className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary">
                <Share2 className="h-4 w-4" />
                分享文章
              </button>
            </div>

            {/* Prev / Next Navigation */}
            <PrevNextNav
              prev={prevPost ? { title: prevPost.title, slug: prevPost.slug, href: `/blog/${prevPost.slug}` } : null}
              next={nextPost ? { title: nextPost.title, slug: nextPost.slug, href: `/blog/${nextPost.slug}` } : null}
              basePath="/blog"
            />

            {/* Related Posts */}
            <RelatedItems
              items={relatedPosts.map((p) => ({
                title: p.title,
                slug: p.slug,
                summary: p.summary,
                category: p.category,
                href: `/blog/${p.slug}`,
              }))}
            />

            {/* Comments Section */}
            <section className="mt-12 rounded-xl border border-border p-4 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <MessageSquare className="h-5 w-5" />
                评论
              </h2>
              <p className="mt-4 text-center text-sm text-muted">
                暂无评论，欢迎发表您的看法
              </p>
              <form className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="您的名称 *"
                    className="rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                  <input
                    type="email"
                    placeholder="邮箱（选填）"
                    className="rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <textarea
                  placeholder="写下您的评论... *"
                  rows={4}
                  className="w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
                >
                  提交评论
                </button>
              </form>
            </section>
          </article>
        </Container>
      </section>
    </>
  );
}
