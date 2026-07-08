import { Bot, Globe, Send, Sparkles, Search, Code, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Section } from '@/components/layout/Section';

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  featured: boolean;
}

const services: ServiceItem[] = [
  {
    icon: Bot,
    title: 'AI培训',
    description: '系统化AI课程，从入门到精通，为企业和个人提供专业AI技能培训',
    featured: true,
  },
  {
    icon: Globe,
    title: 'AI智能建站',
    description: 'AI驱动的智能建站方案，快速生成专业网站，降低建站成本',
    featured: true,
  },
  {
    icon: Send,
    title: '外贸推广',
    description: '全方位外贸推广方案，Google Ads、社交媒体营销，助力企业出海',
    featured: false,
  },
  {
    icon: Sparkles,
    title: 'GEO生成式优化',
    description: '面向AI搜索引擎的内容优化，让品牌在ChatGPT、Perplexity等平台获得推荐',
    featured: true,
  },
  {
    icon: Search,
    title: 'SEO搜索引擎优化',
    description: '专业的SEO优化服务，提升网站在百度、Google等搜索引擎的排名',
    featured: false,
  },
  {
    icon: Code,
    title: '软件定制开发',
    description: 'App、小程序、业务系统定制开发，提供全栈技术解决方案',
    featured: false,
  },
];

export function ServicesOverview() {
  return (
    <Section
      title="我们的核心服务"
      description="以AI技术为核心，为企业提供全方位的数字化解决方案"
      size="lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className={`group relative flex flex-col rounded-xl border bg-background p-6 transition-all duration-300 active:scale-[0.98] sm:active:scale-100 hover:-translate-y-1 hover:shadow-lg ${
                service.featured
                  ? 'border-teal-200 ring-1 ring-teal-100'
                  : 'border-border'
              }`}
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${
                  service.featured
                    ? 'bg-teal-700 text-white'
                    : 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400'
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
              >
                了解更多
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
