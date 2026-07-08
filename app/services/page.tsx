import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY, SITE_URL } from '@/lib/config';
import {
  Bot,
  Globe,
  Send,
  Sparkles,
  Search,
  Code,
  Cpu,
  Wifi,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: '服务项目',
  description: `${COMPANY.shortName}提供AI培训、AI建站、外贸推广、GEO/SEO优化、软件开发、硬件开发、物联网等全方位技术服务。`,
  keywords: ['AI服务', 'AI建站', '外贸推广', 'GEO优化', 'SEO优化', '软件开发'],
  path: '/services',
});

const services = [
  {
    id: 'ai-teaching',
    icon: Bot,
    title: 'AI培训',
    description: '聚焦Codex、Claude Code、OpenClaw等主流AI工具的实战教学，以及企业级AI Agent的定制开发与落地，帮助团队快速掌握AI生产力工具。',
    features: ['Codex教学', 'Claude Code', 'AI Agent开发', '企业定制内训'],
    category: 'ai' as const,
    featured: true,
  },
  {
    id: 'ai-website',
    icon: Globe,
    title: '站点建设 & 运营',
    description: '利用AI技术快速生成专业网站，智能排版、自动配色、内容优化一体化。大幅降低建站成本和周期，同时确保SEO友好性。',
    features: ['AI智能设计', 'SEO预优化', '多语言支持', 'CMS内容管理'],
    category: 'ai' as const,
    featured: true,
  },
  {
    id: 'trade-promotion',
    icon: Send,
    title: '外贸推广',
    description: '全方位海外营销推广方案，涵盖Google Ads、Facebook广告、LinkedIn营销、海外社媒运营等，帮助外贸企业精准获客。',
    features: ['Google Ads投放', '社媒营销', 'EDM邮件营销', 'B2B平台运营'],
    category: 'traffic' as const,
    featured: false,
  },
  {
    id: 'geo',
    icon: Sparkles,
    title: 'GEO生成式优化',
    description: '面向ChatGPT、Perplexity、Google AI Overview等AI搜索引擎的内容优化策略。让品牌在AI生成回答中获得优先推荐，抢占新一代搜索流量入口。',
    features: ['AI引用优化', '结构化内容策略', '品牌知识图谱', 'AI可见性监控'],
    category: 'ai' as const,
    featured: true,
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO搜索引擎优化',
    description: '基于数据驱动的专业SEO优化服务，包括关键词研究、站内优化、外链建设、技术SEO等，提升网站在百度、Google等搜索引擎的自然排名。',
    features: ['关键词策略', '站内技术优化', '内容SEO', '外链建设'],
    category: 'traffic' as const,
    featured: false,
  },
  {
    id: 'software-dev',
    icon: Code,
    title: '软件定制开发',
    description: '提供App开发、微信小程序开发、企业业务系统定制开发等全栈技术服务。采用敏捷开发模式，确保项目按时高质量交付。',
    features: ['App开发', '小程序开发', '业务系统', 'API开发'],
    category: 'dev' as const,
    featured: false,
  },
  {
    id: 'hardware-dev',
    icon: Cpu,
    title: '硬件开发',
    description: '嵌入式系统开发、PCB设计、固件编程等硬件开发服务。从原型设计到量产支持，提供完整的硬件产品开发链路。',
    features: ['嵌入式开发', 'PCB设计', '固件编程', '量产支持'],
    category: 'dev' as const,
    featured: false,
  },
  {
    id: 'iot',
    icon: Wifi,
    title: '物联网解决方案',
    description: 'IoT设备接入、数据采集、远程控制、智能分析等物联网全链路解决方案。支持MQTT、CoAP等主流物联网协议。',
    features: ['设备接入', '数据采集', '远程控制', '智能分析'],
    category: 'dev' as const,
    featured: false,
  },
];

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '服务项目', url: `${SITE_URL}/services` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title="全方位技术服务"
        description="从AI技术应用到数字化营销，从软件开发到物联网，我们提供覆盖企业数字化转型全链路的技术服务。"
        breadcrumbItems={[{ label: '服务项目' }]}
      />

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className={`group relative rounded-2xl border bg-background p-8 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-1 hover:shadow-lg ${
                  service.featured
                    ? 'border-primary/30 ring-1 ring-primary/10'
                    : 'border-border'
                }`}
              >
                {service.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
                    热门
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-surface px-3 py-1 text-xs text-muted"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      了解更多
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
