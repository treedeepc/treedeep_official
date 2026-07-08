import Link from 'next/link';
import { Section } from '@/components/layout/Section';
import { Calendar, ArrowRight, Newspaper } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: '树深科技携手多家企业启动AI Agent落地计划',
    summary: '近日，树深科技与多家制造业、电商企业达成合作，正式启动企业级AI Agent定制开发项目，助力客户实现业务流程智能化。',
    date: '2026-07-08',
    category: '公司动态',
    slug: 'ai-agent-landing-plan',
  },
  {
    id: 2,
    title: 'GEO优化服务上线半年，客户AI搜索曝光平均提升280%',
    summary: '自年初推出GEO生成式引擎优化服务以来，已有30+企业客户获得显著品牌曝光提升。',
    date: '2026-07-03',
    category: '服务成果',
    slug: 'geo-service-half-year-results',
  },
  {
    id: 3,
    title: '2026下半年AI工具培训课程开放报名',
    summary: '新一期AI培训课程涵盖Codex、Claude Code、OpenClaw等主流工具，面向企业团队和个人开发者开放报名。',
    date: '2026-06-28',
    category: '课程通知',
    slug: 'ai-training-2026h2',
  },
  {
    id: 4,
    title: '树深科技获评深圳市高新技术企业',
    summary: '凭借在AI技术应用和数字化服务领域的持续创新，树深科技正式获得深圳市高新技术企业认定。',
    date: '2026-06-20',
    category: '公司荣誉',
    slug: 'high-tech-enterprise',
  },
];

const categoryColors: Record<string, string> = {
  '公司动态': 'bg-blue-100 text-blue-700',
  '服务成果': 'bg-emerald-100 text-emerald-700',
  '课程通知': 'bg-amber-100 text-amber-700',
  '公司荣誉': 'bg-purple-100 text-purple-700',
};

export function NewsSection() {
  const featured = newsItems[0];
  const rest = newsItems.slice(1);

  return (
    <Section
      title="新闻动态"
      description="了解树深科技最新资讯、服务成果与行业洞察"
    >
      <div className="grid gap-6 lg:grid-cols-5 lg:items-stretch">
        {/* Left: featured card (2/5) with image */}
        <Link
          href={`/news/${featured.slug}`}
          className="group lg:col-span-2 overflow-hidden rounded-2xl border border-border bg-background transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              src={`https://pic.ltywl.top/mn/api.php?news${featured.id}`}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${categoryColors[featured.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                {featured.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted">
                <Calendar className="h-3 w-3" />
                {featured.date}
              </span>
            </div>
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {featured.title}
            </h3>
            <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">
              {featured.summary}
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
              阅读详情
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Right: 3 items stacked (3/5), height matches left */}
        <div className="lg:col-span-3 grid grid-rows-3 gap-4 h-full">
          {rest.map((item, i) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              className={`group flex gap-4 rounded-xl border border-border bg-background p-5 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md ${i === 2 ? 'hidden sm:flex' : ''}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-900/20 text-teal-700">
                <Newspaper className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColors[item.category] || 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Calendar className="h-3 w-3" />
                    {item.date}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm text-muted line-clamp-2">{item.summary}</p>
              </div>
              <div className="hidden sm:flex items-center">
                <ArrowRight className="h-4 w-4 text-muted group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* View all link */}
      <div className="mt-8 text-center">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-primary hover:border-primary/30"
        >
          查看全部动态
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
