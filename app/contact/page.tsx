import type { Metadata } from 'next';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY, SITE_URL } from '@/lib/config';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export const metadata: Metadata = generatePageMetadata({
  title: '联系我们',
  description: `联系${COMPANY.shortName}，获取AI培训、建站推广、软件开发等服务的免费咨询。`,
  keywords: ['联系我们', '免费咨询', '联系方式'],
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: '首页', url: SITE_URL },
    { name: '联系我们', url: `${SITE_URL}/contact` },
  ]);

  const contactInfo = [
    { icon: Mail, label: '电子邮箱', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: Phone, label: '联系电话', value: COMPANY.phone, href: `tel:${COMPANY.phone}` },
    { icon: MapPin, label: '公司地址', value: COMPANY.address, href: null },
    { icon: Clock, label: '工作时间', value: '周一至周五 9:00-18:00', href: null },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        title="联系我们"
        description="无论您有任何需求或疑问，都欢迎与我们联系。我们将在24小时内回复您。"
        breadcrumbItems={[{ label: '联系我们' }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground">联系方式</h2>
              <div className="mt-6 space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-medium text-foreground hover:text-primary">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-surface p-6">
                <h3 className="font-semibold text-foreground">快速响应</h3>
                <p className="mt-2 text-sm text-muted">
                  我们通常在收到咨询后24小时内回复，紧急需求可直接拨打电话联系我们。
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border p-5 sm:p-8">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">在线咨询</h2>
                </div>
                <form className="mt-6 space-y-5" action="/api/contact" method="POST">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground">
                      您的名称 <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="mt-1.5 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="请输入您的名称"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact" className="block text-sm font-medium text-foreground">
                      联系方式
                    </label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      className="mt-1.5 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="手机号/邮箱/微信（方便我们联系您）"
                    />
                  </div>
                  <div>
                    <label htmlFor="content" className="block text-sm font-medium text-foreground">
                      咨询内容 <span className="text-error">*</span>
                    </label>
                    <textarea
                      id="content"
                      name="content"
                      required
                      rows={5}
                      className="mt-1.5 w-full rounded-lg border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="请描述您的需求，我们会尽快回复您..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
                  >
                    提交咨询
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
