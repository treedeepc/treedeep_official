import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY } from '@/lib/config';

export const metadata: Metadata = generatePageMetadata({
  title: '隐私政策',
  description: `${COMPANY.shortName}隐私政策 — 我们如何收集、使用和保护您的个人信息。`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="隐私政策" description="我们重视您的隐私权" breadcrumbItems={[{ label: '隐私政策' }]} />
      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <div className="prose-content">
            <p><strong>最后更新日期：2026年7月1日</strong></p>

            <h2>1. 信息收集</h2>
            <p>当您使用我们的网站和服务时，我们可能会收集以下信息：</p>
            <ul>
              <li><strong>个人身份信息：</strong>姓名、邮箱地址、电话号码、公司名称等，当您通过联系表单、注册或订阅时主动提供。</li>
              <li><strong>使用数据：</strong>IP地址、浏览器类型、访问页面、停留时间、来源网站等自动收集的技术信息。</li>
              <li><strong>Cookie和追踪技术：</strong>我们使用Cookie和类似技术来改善用户体验和网站性能。</li>
            </ul>

            <h2>2. 信息使用</h2>
            <p>我们收集的信息将用于：</p>
            <ul>
              <li>提供、维护和改进我们的服务</li>
              <li>回复您的咨询和请求</li>
              <li>发送服务更新、技术通知和营销信息（经您同意）</li>
              <li>分析网站使用情况以优化用户体验</li>
              <li>防范欺诈和安全威胁</li>
            </ul>

            <h2>3. 信息保护</h2>
            <p>我们采用行业标准的安全措施来保护您的个人信息，包括数据加密、访问控制和安全存储。但请注意，没有任何互联网传输或电子存储方法是100%安全的。</p>

            <h2>4. 信息共享</h2>
            <p>我们不会出售您的个人信息。在以下情况下，我们可能会共享您的信息：</p>
            <ul>
              <li>经您明确同意</li>
              <li>与受信任的服务提供商合作（如托管、分析服务）</li>
              <li>法律法规要求</li>
              <li>保护我们的权利和安全</li>
            </ul>

            <h2>5. 您的权利</h2>
            <p>您有权：</p>
            <ul>
              <li>访问、更正或删除您的个人信息</li>
              <li>撤回同意</li>
              <li>选择退出营销通信</li>
              <li>请求数据导出</li>
            </ul>

            <h2>6. Cookie政策</h2>
            <p>我们使用以下类型的Cookie：</p>
            <ul>
              <li><strong>必要Cookie：</strong>网站正常运行所必需</li>
              <li><strong>分析Cookie：</strong>帮助我们了解网站使用情况</li>
              <li><strong>功能Cookie：</strong>记住您的偏好设置</li>
            </ul>

            <h2>7. 联系我们</h2>
            <p>如对本隐私政策有任何疑问，请联系我们：</p>
            <ul>
              <li>邮箱：{COMPANY.email}</li>
              <li>电话：{COMPANY.phone}</li>
              <li>地址：{COMPANY.address}</li>
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
