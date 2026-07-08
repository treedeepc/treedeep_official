import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generatePageMetadata, generateBreadcrumbSchema, generateServiceSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY, SITE_URL } from '@/lib/config';
import { CheckCircle, ArrowRight } from 'lucide-react';

// Static service data (will be replaced by CMS SINGLE_PAGE later)
const servicesData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  features: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  keywords: string[];
}> = {
  'ai-teaching': {
    title: 'AI培训',
    description: '主流AI工具教学与企业AI Agent开发',
    longDescription: '我们专注于主流AI工具的教学与企业级AI Agent开发。课程涵盖Codex、Claude Code、OpenClaw等热门AI编程工具的实战操作，以及基于大语言模型的企业AI Agent设计与部署。无论是个人开发者还是企业团队，都能快速掌握AI工具链，提升研发效率。',
    features: [
      { title: 'Codex实战教学', desc: '掌握OpenAI Codex代码生成与自动化开发工作流' },
      { title: 'Claude Code精通', desc: '深度学习Claude Code的AI辅助编程与项目协作' },
      { title: 'OpenClaw应用', desc: 'OpenClaw平台实操，构建智能体工作流' },
      { title: '企业AI Agent开发', desc: '基于大模型的企业级Agent设计、开发与部署' },
      { title: 'AI工具链整合', desc: '将主流AI工具融入团队研发流程，提升效率' },
      { title: '企业定制内训', desc: '根据团队现状定制课程，针对性解决业务痛点' },
    ],
    process: [
      { step: '01', title: '需求评估', desc: '了解团队现状和AI工具使用水平' },
      { step: '02', title: '方案定制', desc: '制定针对性的工具教学和Agent开发方案' },
      { step: '03', title: '实战教学', desc: '手把手带练主流AI工具的核心功能' },
      { step: '04', title: 'Agent开发', desc: '企业级AI Agent从设计到落地' },
      { step: '05', title: '持续支持', desc: '工具更新跟进与长期技术支持' },
    ],
    keywords: ['AI工具教学', 'Claude Code', 'Codex', 'AI Agent开发', '企业AI培训'],
  },
  'ai-website': {
    title: '站点建设 & 运营',
    description: 'AI驱动的智能建站方案',
    longDescription: '利用最新AI技术，我们提供智能化的网站建设服务。从设计到上线，AI深度参与每一个环节——智能排版、自动配色、内容优化、SEO预配置，大幅缩短建站周期，降低开发成本，同时确保专业品质和搜索引擎友好性。',
    features: [
      { title: 'AI智能设计', desc: '基于行业和品牌特征自动生成设计方案' },
      { title: 'SEO预优化', desc: '建站之初就融入SEO最佳实践' },
      { title: '多语言支持', desc: '轻松创建多语言版本，助力国际化' },
      { title: 'CMS内容管理', desc: '强大的后台内容管理系统' },
      { title: '响应式设计', desc: '完美适配PC、平板、手机等各种设备' },
      { title: '高性能保障', desc: '优化的代码和架构，确保极速加载' },
    ],
    process: [
      { step: '01', title: '需求分析', desc: '深入了解业务需求和目标受众' },
      { step: '02', title: 'AI设计', desc: 'AI生成多套设计方案供选择' },
      { step: '03', title: '开发实现', desc: '专业团队开发和功能实现' },
      { step: '04', title: '测试上线', desc: '全面测试后部署上线' },
      { step: '05', title: '运维支持', desc: '持续的维护和技术支持' },
    ],
    keywords: ['AI建站', '智能建站', 'AI网站设计', '自动化建站', 'SEO建站'],
  },
  'geo': {
    title: 'GEO生成式优化',
    description: '面向AI搜索引擎的优化策略',
    longDescription: 'GEO（Generative Engine Optimization）是面向AI搜索引擎的新一代优化策略。随着ChatGPT、Perplexity、Google AI Overview等AI搜索工具的普及，传统的SEO已不能满足品牌曝光需求。我们的GEO服务帮助品牌内容在AI生成回答中获得优先引用和推荐。',
    features: [
      { title: 'AI引用优化', desc: '优化内容结构，提高被AI引用的概率' },
      { title: '结构化内容策略', desc: '创建AI友好的结构化内容' },
      { title: '品牌知识图谱', desc: '构建品牌在AI知识库中的完整形象' },
      { title: 'AI可见性监控', desc: '持续监控品牌在AI搜索中的表现' },
      { title: '权威性建设', desc: '提升品牌在AI系统中的权威度评分' },
      { title: '多平台覆盖', desc: '覆盖ChatGPT、Perplexity等主流AI平台' },
    ],
    process: [
      { step: '01', title: 'AI可见性审计', desc: '评估品牌在各AI平台的当前表现' },
      { step: '02', title: '策略制定', desc: '制定针对性的GEO优化策略' },
      { step: '03', title: '内容优化', desc: '按AI友好的方式重构和创建内容' },
      { step: '04', title: '权威性提升', desc: '多维度提升品牌AI权威性' },
      { step: '05', title: '持续监控', desc: '持续追踪优化效果并迭代' },
    ],
    keywords: ['GEO优化', '生成式引擎优化', 'AI搜索优化', 'ChatGPT优化', 'AI品牌曝光'],
  },
  'trade-promotion': {
    title: '外贸推广',
    description: '全方位海外营销推广',
    longDescription: '我们为外贸企业提供全方位的海外数字营销推广服务，覆盖Google Ads、Facebook/Instagram广告、LinkedIn营销、海外社媒运营等渠道，帮助企业精准定位海外目标客户，提升品牌国际影响力。',
    features: [
      { title: 'Google Ads投放', desc: '专业的Google广告投放与优化' },
      { title: '社媒营销', desc: 'Facebook、Instagram、LinkedIn等平台运营' },
      { title: 'EDM邮件营销', desc: '精准的海外邮件营销方案' },
      { title: 'B2B平台运营', desc: '阿里巴巴国际站等B2B平台代运营' },
    ],
    process: [
      { step: '01', title: '市场分析', desc: '目标市场和竞品深度分析' },
      { step: '02', title: '策略制定', desc: '制定多渠道推广策略' },
      { step: '03', title: '执行投放', desc: '各渠道广告投放和内容运营' },
      { step: '04', title: '数据优化', desc: '基于数据持续优化投放效果' },
    ],
    keywords: ['外贸推广', '海外营销', 'Google Ads', '外贸网站推广', '跨境电商营销'],
  },
  'seo': {
    title: 'SEO搜索引擎优化',
    description: '专业的SEO优化服务',
    longDescription: '基于数据驱动的专业SEO优化服务，包括关键词研究、站内优化、外链建设、技术SEO等全方位服务。我们帮助网站提升在百度、Google等搜索引擎的自然排名，获取持续稳定的免费流量。',
    features: [
      { title: '关键词策略', desc: '精准的关键词研究和布局策略' },
      { title: '站内技术优化', desc: '网站结构、速度、代码的全面优化' },
      { title: '内容SEO', desc: '高质量SEO内容的创作和优化' },
      { title: '外链建设', desc: '高质量外链获取和品牌提及建设' },
    ],
    process: [
      { step: '01', title: 'SEO审计', desc: '全面的网站SEO健康度诊断' },
      { step: '02', title: '策略规划', desc: '制定关键词和内容优化策略' },
      { step: '03', title: '执行优化', desc: '站内站外全方位优化执行' },
      { step: '04', title: '效果追踪', desc: '数据监控和持续效果优化' },
    ],
    keywords: ['SEO优化', '搜索引擎优化', '百度SEO', 'Google SEO', '网站排名优化'],
  },
  'software-dev': {
    title: '软件定制开发',
    description: 'App、小程序、业务系统定制开发',
    longDescription: '我们提供专业的软件定制开发服务，涵盖移动App开发、微信小程序开发、企业业务系统开发等。采用敏捷开发模式，确保项目按时高质量交付，满足企业多样化的数字化需求。',
    features: [
      { title: 'App开发', desc: 'iOS/Android原生和跨平台App开发' },
      { title: '小程序开发', desc: '微信、支付宝、抖音等平台小程序' },
      { title: '业务系统', desc: 'ERP、CRM、OA等企业管理系统' },
      { title: 'API开发', desc: 'RESTful/GraphQL API设计与开发' },
    ],
    process: [
      { step: '01', title: '需求分析', desc: '深入理解业务需求，输出需求文档' },
      { step: '02', title: '架构设计', desc: '技术选型和系统架构设计' },
      { step: '03', title: '敏捷开发', desc: '迭代式开发，定期交付可预览版本' },
      { step: '04', title: '测试交付', desc: '全面测试后正式交付上线' },
    ],
    keywords: ['软件开发', 'App开发', '小程序开发', '定制开发', '企业软件'],
  },
  'hardware-dev': {
    title: '硬件开发',
    description: '嵌入式系统与硬件产品开发',
    longDescription: '提供嵌入式系统开发、PCB设计、固件编程等硬件开发服务。从原型设计到量产支持，我们为IoT设备、智能硬件等产品提供完整的硬件开发链路。',
    features: [
      { title: '嵌入式开发', desc: 'STM32、ESP32等主流平台开发' },
      { title: 'PCB设计', desc: '原理图设计到PCB Layout一站式服务' },
      { title: '固件编程', desc: '底层驱动和应用层固件开发' },
      { title: '量产支持', desc: '从原型到量产的全流程技术支持' },
    ],
    process: [
      { step: '01', title: '方案设计', desc: '硬件方案选型和可行性评估' },
      { step: '02', title: '原型开发', desc: '硬件原型设计和功能验证' },
      { step: '03', title: '产品化', desc: 'PCB优化、外壳设计、批量准备' },
      { step: '04', title: '量产支持', desc: '生产测试和质量管控支持' },
    ],
    keywords: ['硬件开发', '嵌入式开发', 'PCB设计', '固件开发', '智能硬件'],
  },
  'iot': {
    title: '物联网解决方案',
    description: 'IoT全链路解决方案',
    longDescription: '提供物联网设备接入、数据采集、远程控制、智能分析等全链路解决方案。支持MQTT、CoAP等主流物联网协议，帮助企业构建智能化的物联网系统。',
    features: [
      { title: '设备接入', desc: '支持多种协议的设备接入方案' },
      { title: '数据采集', desc: '高效可靠的传感器数据采集系统' },
      { title: '远程控制', desc: '安全的设备远程控制和管理' },
      { title: '智能分析', desc: '基于AI的数据分析和预测' },
    ],
    process: [
      { step: '01', title: '需求评估', desc: 'IoT场景需求分析和方案设计' },
      { step: '02', title: '系统搭建', desc: 'IoT平台和设备端系统搭建' },
      { step: '03', title: '联调测试', desc: '设备联调和系统集成测试' },
      { step: '04', title: '部署运维', desc: '系统部署和持续运维支持' },
    ],
    keywords: ['物联网', 'IoT解决方案', '智能设备', 'MQTT', '物联网平台'],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) return {};

  return generatePageMetadata({
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    path: `/services/${slug}`,
    type: 'website',
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '服务项目', url: `${SITE_URL}/services` },
    { name: service.title, url: `${SITE_URL}/services/${slug}` },
  ]);

  const serviceSchema = generateServiceSchema({
    name: service.title,
    description: service.description,
    url: `${SITE_URL}/services/${slug}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <PageHero
        title={service.title}
        description={service.description}
        breadcrumbItems={[{ label: '服务项目', href: '/services' }, { label: service.title }]}
      />

      {/* Description */}
      <section className="py-16 sm:py-20">
        <Container size="narrow">
          <p className="text-lg leading-relaxed text-muted">
            {service.longDescription}
          </p>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            服务内容
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature) => (
              <div key={feature.title} className="rounded-xl bg-background p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            服务流程
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div key={item.step} className="relative rounded-xl border border-border p-6">
                <span className="text-3xl font-bold text-primary/15 sm:text-4xl">{item.step}</span>
                <h3 className="mt-2 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 py-16 text-white">
        <Container size="narrow" className="text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">需要{service.title}服务？</h2>
          <p className="mt-4 text-teal-100">
            联系我们获取免费咨询和定制方案
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 font-medium text-primary transition-colors hover:bg-teal-50 dark:hover:bg-teal-900/20"
          >
            立即咨询
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
