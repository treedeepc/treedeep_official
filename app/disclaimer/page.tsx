import type { Metadata } from 'next';
import { generatePageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/layout/PageHero';
import { COMPANY } from '@/lib/config';

export const metadata: Metadata = generatePageMetadata({
  title: '免责声明',
  description: `${COMPANY.shortName}免责声明 — 关于网站内容和服务的免责说明。`,
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero title="免责声明" description="关于网站内容和服务的重要说明" breadcrumbItems={[{ label: '免责声明' }]} />
      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <div className="prose-content">
            <p><strong>最后更新日期：2026年7月1日</strong></p>

            <h2>1. 信息准确性</h2>
            <p>{COMPANY.name}力求确保本网站信息的准确性和时效性，但不对信息的完整性、准确性、可靠性或可用性作任何明示或暗示的保证。网站内容仅供参考，不构成专业建议。</p>

            <h2>2. 第三方链接</h2>
            <p>本网站可能包含指向第三方网站的链接。这些链接仅为方便用户而提供，我们不对第三方网站的内容、隐私政策或做法负责。访问第三方网站的风险由用户自行承担。</p>

            <h2>3. 服务效果声明</h2>
            <p>关于我们的服务效果，特此声明：</p>
            <ul>
              <li><strong>SEO/GEO优化：</strong>搜索引擎排名受多种因素影响，我们不保证特定排名位置或排名持续时间。</li>
              <li><strong>外贸推广：</strong>推广效果受市场环境、产品竞争力、目标市场等多重因素影响。</li>
              <li><strong>AI工具培训：</strong>培训效果因个人基础和实践投入而异。</li>
              <li><strong>软件开发：</strong>项目交付时间和功能实现以双方签署的项目协议为准。</li>
            </ul>

            <h2>4. 技术风险</h2>
            <p>使用互联网服务存在一定固有风险，包括但不限于：</p>
            <ul>
              <li>网络连接中断或不稳定</li>
              <li>第三方服务提供商的故障</li>
              <li>不可预见的技术问题</li>
              <li>网络安全威胁</li>
            </ul>

            <h2>5. 案例展示</h2>
            <p>网站上展示的案例和客户成果仅为示例，不代表所有客户都能获得相同或类似的结果。过往业绩不预示未来表现。</p>

            <h2>6. 内容版权</h2>
            <p>网站上的原创内容（包括文章、图片、设计等）受版权保护。如需转载，请联系我们获取书面授权。</p>

            <h2>7. AI生成内容</h2>
            <p>部分内容可能使用AI工具辅助生成。我们已尽力确保内容的准确性，但仍建议用户对关键信息进行独立验证。</p>

            <h2>8. 责任限制</h2>
            <p>在法律允许的最大范围内，{COMPANY.name}不对因使用或无法使用本网站或服务而产生的任何直接、间接、偶然、特殊或后果性损害承担责任。</p>

            <h2>9. 广告宣传声明</h2>
            <p><strong>本站所有内容均为广告宣传性质，仅供站内浏览参考，不构成任何形式的要约或承诺。</strong></p>
            <p>具体声明如下：</p>
            <ul>
              <li>本网站展示的服务内容、案例成果、客户评价等信息，均为广告宣传用途，仅供浏览参考。</li>
              <li>所有服务的具体内容、标准、费用及交付条件，以双方签署的正式书面合同为准。</li>
              <li>网站上的任何文字、图片、数据或描述均不构成法律意义上的合同要约或承诺，不具有法律约束力。</li>
              <li>服务效果因项目具体情况、市场环境、客户配合等因素存在差异，网站展示的成果不代表对客户的承诺。</li>
              <li>如有任何疑问或需要获取准确的服务信息，请直接联系我司业务人员，以书面合同为最终依据。</li>
            </ul>

            <h2>10. 联系我们</h2>
            <p>如对本免责声明有任何疑问，请联系我们：</p>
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
