import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Section } from '@/components/layout/Section';

interface BlogPost {
  id: number;
  title: string;
  summary: string;
  category: string;
  date: string;
  gradient: string;
  slug: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'GEO优化完全指南：如何让AI搜索引擎推荐你的品牌',
    summary:
      '深入了解GEO（生成式引擎优化）的核心原理和实操策略，让你的品牌在AI驱动的搜索时代脱颖而出。',
    category: 'AI技术',
    date: '2026-07-05',
    gradient: 'from-teal-600 to-teal-800',
    slug: 'geo-optimization-guide',
  },
  {
    id: 2,
    title: '外贸企业如何利用AI建站提升海外获客效率',
    summary:
      '探讨AI智能建站如何帮助外贸企业快速搭建多语言网站，降低建站成本的同时提升海外客户的转化率。',
    category: '外贸推广',
    date: '2026-07-01',
    gradient: 'from-emerald-600 to-teal-700',
    slug: 'ai-website-for-trade',
  },
  {
    id: 3,
    title: '2026年SEO趋势：AI时代的搜索引擎优化策略',
    summary:
      'AI正在重塑搜索引擎格局，本文分析2026年SEO最新趋势，助你在AI时代保持搜索排名优势。',
    category: 'SEO优化',
    date: '2026-06-28',
    gradient: 'from-cyan-600 to-teal-700',
    slug: 'seo-trends-2026',
  },
];

export function BlogPreview() {
  return (
    <Section
      title="最新资讯"
      description="行业洞察与技术趋势，助您把握数字化转型前沿"
      size="lg"
    >
      <div className="mb-8 text-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
        >
          查看全部文章
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-300 active:scale-[0.98] sm:active:scale-100 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Cover: background image + gradient overlay */}
            <div className={`relative h-44 bg-gradient-to-br ${post.gradient} overflow-hidden`}>
              <img
                src={`https://pic.ltywl.top/mn/api.php?blog${post.id}`}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-500 group-active:scale-110 group-active:opacity-80 group-hover:scale-110 group-hover:opacity-80"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-70 transition-opacity duration-500 group-active:opacity-40 group-hover:opacity-40`} />
              <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white/50">
                {post.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="inline-block rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">
                  {post.category}
                </span>
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
                {post.summary}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                阅读全文
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
