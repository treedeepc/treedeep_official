import type { Metadata } from 'next';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY, SITE_URL } from '@/lib/config';
import { Target, Eye, Heart, Users, Award, Zap } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: '关于我们',
  description: '了解深圳市树深计算机系统有限公司，一家专注于AI技术与数字化转型的科技公司。',
  keywords: ['关于树深科技', '深圳科技公司', 'AI技术公司', '数字化转型'],
  path: '/about',
});

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '关于我们', url: `${SITE_URL}/about` },
  ]);

  const values = [
    { icon: Zap, title: '技术创新', desc: '紧跟AI前沿技术，将最新成果转化为客户价值' },
    { icon: Heart, title: '客户至上', desc: '以客户需求为中心，提供超出期望的解决方案' },
    { icon: Users, title: '团队协作', desc: '跨领域专业团队，高效协作交付高质量项目' },
    { icon: Award, title: '品质卓越', desc: '严格的质量标准，确保每一个项目精益求精' },
  ];

  const milestones = [
    { year: '2026', title: '持续发展', desc: '持续深耕AI+营销领域，服务客户突破200家' },
    { year: '2025', title: '规模发展', desc: '团队扩展至50+人，服务客户突破200家' },
    { year: '2024', title: 'GEO布局', desc: '率先在国内推出GEO生成式引擎优化服务' },
    { year: '2023', title: '技术突破', desc: '推出AI智能建站平台，服务客户超100家' },
    { year: '2022', title: '业务拓展', desc: 'AI工具教学与外贸推广业务快速增长' },
    { year: '2021', title: '公司成立', desc: '深圳市树深计算机系统有限公司正式成立' },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <PageHero
        title={`关于${COMPANY.shortName}`}
        description={`${COMPANY.name}是一家专注于AI技术应用与数字化转型的科技企业，致力于为客户提供AI培训、智能建站、外贸推广、GEO/SEO优化等全方位技术服务。`}
        breadcrumbItems={[{ label: '关于我们' }]}
      />

      {/* Company Intro */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                用AI技术，驱动商业增长
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                自{COMPANY.founded}年成立以来，我们始终坚持以AI技术为核心驱动力，
                帮助企业在数字化浪潮中抢占先机。我们的团队由资深AI工程师、营销专家、
                全栈开发者组成，能够为客户提供从策略咨询到技术落地的全链路服务。
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                无论是AI教育培训、智能网站建设，还是外贸推广、搜索引擎优化，
                我们都能提供专业、高效、可量化的解决方案。
              </p>
            </div>
            <div className="relative h-60 sm:h-80 rounded-2xl bg-gradient-to-br from-teal-50 dark:from-teal-950 to-cyan-50 dark:to-cyan-950 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary">{COMPANY.founded}</div>
                <div className="mt-2 text-lg text-muted">创立于深圳</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-background p-5 sm:p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-foreground">我们的使命</h3>
              <p className="mt-3 text-muted">
                让AI技术触手可及，帮助每一家企业实现数字化转型，在智能时代保持竞争优势。
              </p>
            </div>
            <div className="rounded-2xl bg-background p-5 sm:p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-foreground">我们的愿景</h3>
              <p className="mt-3 text-muted">
                成为专业的AI技术应用服务商，让AI赋能每一个商业场景。
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            核心价值观
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted">{value.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="bg-surface py-16 sm:py-20">
        <Container size="narrow">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            发展历程
          </h2>
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-1/2" />
            {milestones.map((item, index) => (
              <div
                key={item.year}
                className={`relative mb-8 flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 top-1 h-3 w-3 rounded-full bg-primary md:left-1/2 md:-ml-1.5" />
                <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
                  <span className="text-sm font-bold text-primary">{item.year}</span>
                  <h3 className="mt-1 font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
