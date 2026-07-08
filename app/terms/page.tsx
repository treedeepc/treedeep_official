import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY } from '@/lib/config';

export const metadata: Metadata = generatePageMetadata({
  title: '服务条款',
  description: `${COMPANY.shortName}服务条款 — 使用我们网站和服务的条款与条件。`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="服务条款" description="使用本网站和服务前请仔细阅读" breadcrumbItems={[{ label: '服务条款' }]} />
      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <div className="prose-content">
            <p><strong>最后更新日期：2026年7月1日</strong></p>

            <h2>1. 接受条款</h2>
            <p>访问和使用{COMPANY.name}（以下简称"我们"）的网站和服务，即表示您同意受本服务条款的约束。如不同意，请勿使用我们的网站和服务。</p>

            <h2>2. 服务描述</h2>
            <p>我们提供以下技术服务：</p>
            <ul>
              <li>AI工具培训与企业AI Agent开发</li>
              <li>AI智能建站服务</li>
              <li>GEO生成式引擎优化</li>
              <li>SEO搜索引擎优化</li>
              <li>外贸推广与独立站推广</li>
              <li>软件定制开发（App、小程序、业务系统）</li>
              <li>硬件开发与物联网解决方案</li>
            </ul>

            <h2>3. 用户责任</h2>
            <p>使用我们的服务时，您同意：</p>
            <ul>
              <li>提供真实、准确的信息</li>
              <li>不将服务用于任何非法目的</li>
              <li>不干扰或破坏网站的正常运行</li>
              <li>尊重知识产权</li>
              <li>遵守适用的法律法规</li>
            </ul>

            <h2>4. 知识产权</h2>
            <p>网站上的所有内容，包括但不限于文本、图片、标志、软件和设计，均为我们或授权方的知识产权。未经书面许可，不得复制、修改或分发。</p>

            <h2>5. 服务费用与付款</h2>
            <p>具体服务费用以双方签署的合同为准。付款方式和条款在项目协议中详细说明。</p>

            <h2>6. 保密条款</h2>
            <p>双方在合作过程中获取的对方商业秘密和机密信息应严格保密，未经对方书面同意不得向第三方披露。</p>

            <h2>7. 服务保证与免责声明</h2>
            <p>我们承诺按照行业标准提供专业服务。但由于技术的特殊性，我们不对以下情况承担责任：</p>
            <ul>
              <li>因不可抗力导致的服务中断</li>
              <li>第三方平台政策变化导致的服务效果差异</li>
              <li>因用户自身操作导致的数据丢失或安全问题</li>
            </ul>

            <h2>8. 争议解决</h2>
            <p>因本条款引起的争议，双方应首先通过友好协商解决。协商不成的，提交深圳市有管辖权的人民法院裁决。</p>

            <h2>9. 条款修改</h2>
            <p>我们保留随时修改本服务条款的权利。修改后的条款将在网站上公布，继续使用服务即表示接受修改后的条款。</p>

            <h2>10. 联系方式</h2>
            <p>如对本服务条款有任何疑问，请联系我们：</p>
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
