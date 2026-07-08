export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  date: string;
  category: string;
}

export const allNews: NewsItem[] = [
  {
    id: 1,
    title: '树深科技携手多家企业启动AI Agent落地计划',
    slug: 'ai-agent-landing-plan',
    summary: '近日，树深科技与多家制造业、电商企业达成合作，正式启动企业级AI Agent定制开发项目，助力客户实现业务流程智能化。项目覆盖智能客服、自动化数据分析、AI辅助决策等核心场景。',
    content: `<p>近日，深圳市树深计算机系统有限公司与多家制造业、电商企业正式签署合作协议，全面启动企业级AI Agent定制开发项目。此次合作标志着树深科技在AI Agent领域的技术积累开始规模化落地。</p>
<h2>项目覆盖范围</h2>
<p>本次AI Agent落地计划覆盖三大核心场景：</p>
<ul>
<li><strong>智能客服Agent</strong>：基于大语言模型的智能客服系统，可自动处理80%以上的常见客户咨询，支持多语言和多渠道接入。</li>
<li><strong>数据分析Agent</strong>：自动化数据采集、清洗、分析和报告生成，帮助企业从海量数据中快速获取业务洞察。</li>
<li><strong>AI辅助决策Agent</strong>：结合行业知识库和实时数据，为企业管理层提供决策建议和风险预警。</li>
</ul>
<h2>技术方案</h2>
<p>树深科技将采用Claude Code、Codex等主流AI工具进行Agent开发，结合企业级部署架构，确保Agent的稳定性、安全性和可扩展性。项目采用敏捷开发模式，分阶段交付，首期预计3个月内完成。</p>
<h2>预期效果</h2>
<p>预计项目完成后，参与企业的客服效率将提升60%以上，数据分析周期缩短80%，决策响应速度提升50%。</p>`,
    date: '2026-07-08',
    category: '公司动态',
  },
  {
    id: 2,
    title: 'GEO优化服务上线半年，客户AI搜索曝光平均提升280%',
    slug: 'geo-service-half-year-results',
    summary: '自年初推出GEO生成式引擎优化服务以来，已有30+企业客户在ChatGPT、Perplexity等AI搜索平台获得显著品牌曝光提升，平均AI引用率增长280%。',
    content: `<p>树深科技自2026年初推出GEO（Generative Engine Optimization）生成式引擎优化服务以来，已累计服务30+企业客户，覆盖电商、SaaS、教育、制造等多个行业。</p>
<h2>核心成果</h2>
<ul>
<li>客户品牌在AI搜索中的平均曝光量提升<strong>280%</strong></li>
<li>AI搜索带来的自然流量平均增长<strong>150%</strong></li>
<li>AI引用率（品牌被AI回答引用的概率）从平均8%提升至<strong>32%</strong></li>
</ul>
<h2>GEO优化策略</h2>
<p>树深科技的GEO优化服务采用"内容结构化+权威性建设+多平台覆盖"的三维策略：</p>
<ul>
<li><strong>内容结构化</strong>：按照AI搜索引擎的偏好重新组织内容结构，使用FAQ、Schema标记等方式提升内容的AI可读性。</li>
<li><strong>权威性建设</strong>：通过高质量引用源、行业专家背书等方式提升品牌在AI知识库中的权威度。</li>
<li><strong>多平台覆盖</strong>：同时优化在ChatGPT、Perplexity、Google AI Overview、Claude等多个AI搜索平台的表现。</li>
</ul>`,
    date: '2026-07-03',
    category: '服务成果',
  },
  {
    id: 3,
    title: '2026下半年AI工具培训课程开放报名',
    slug: 'ai-training-2026h2',
    summary: '新一期AI培训课程涵盖Codex、Claude Code、OpenClaw等主流工具，面向企业团队和个人开发者开放报名。课程采用"工具实操+Agent开发"双轨模式。',
    content: `<p>树深科技2026年下半年AI工具培训课程现已全面开放报名。课程涵盖当前最热门的AI开发工具，帮助学员快速掌握AI驱动的开发工作流。</p>
<h2>课程设置</h2>
<ul>
<li><strong>Codex实战班</strong>：OpenAI Codex从入门到高级应用，涵盖代码生成、项目辅助、自动化测试等场景。</li>
<li><strong>Claude Code精通班</strong>：深度学习Claude Code的AI辅助编程、项目协作和自动化工作流搭建。</li>
<li><strong>OpenClaw应用班</strong>：OpenClaw平台实操，构建和管理企业级智能体工作流。</li>
<li><strong>企业AI Agent开发班</strong>：从需求分析到部署上线，完成企业级AI Agent的全流程开发。</li>
</ul>
<h2>报名方式</h2>
<p>企业团队可联系我们获取定制培训方案，个人开发者可通过官网在线报名。早鸟优惠截止至2026年8月15日。</p>`,
    date: '2026-06-28',
    category: '课程通知',
  },
  {
    id: 4,
    title: '树深科技获评深圳市高新技术企业',
    slug: 'high-tech-enterprise',
    summary: '凭借在AI技术应用和数字化服务领域的持续创新，树深科技正式获得深圳市高新技术企业认定。公司将继续加大AI技术研发投入，为客户提供更优质的技术服务。',
    content: `<p>经过严格的评审和公示程序，深圳市树深计算机系统有限公司正式获得深圳市高新技术企业认定。这是对树深科技在AI技术应用和数字化服务领域持续创新能力的高度认可。</p>
<h2>认定依据</h2>
<p>高新技术企业认定要求企业在核心自主知识产权、科技成果转化能力、研发组织管理水平、成长性指标等方面均达到国家标准。树深科技在以下方面表现突出：</p>
<ul>
<li>拥有多项AI相关的软件著作权和技术创新成果</li>
<li>研发投入占营收比例持续保持在15%以上</li>
<li>核心团队由资深AI工程师和行业专家组成</li>
<li>服务客户数和营收保持高速增长</li>
</ul>
<h2>未来规划</h2>
<p>获得高新技术企业认定后，树深科技将继续加大在AI Agent、GEO优化、智能建站等核心领域的研发投入，计划2026年下半年新增10+技术专利和软件著作权。</p>`,
    date: '2026-06-20',
    category: '公司荣誉',
  },
  {
    id: 5,
    title: '外贸推广业务Q2业绩同比增长150%',
    slug: 'trade-promotion-q2-growth',
    summary: '2026年第二季度，树深科技外贸推广业务实现强劲增长，Google Ads投放ROI平均提升40%，海外社媒营销客户数翻倍。',
    content: `<p>2026年第二季度，树深科技外贸推广业务交出亮眼成绩单，核心指标均实现大幅增长。</p>
<h2>核心数据</h2>
<ul>
<li>外贸推广业务营收同比增长<strong>150%</strong></li>
<li>Google Ads投放客户平均ROI提升<strong>40%</strong></li>
<li>海外社媒营销客户数翻倍，覆盖Facebook、Instagram、LinkedIn等主流平台</li>
<li>独立站推广服务客户数增长<strong>120%</strong></li>
</ul>`,
    date: '2026-06-15',
    category: '服务成果',
  },
  {
    id: 6,
    title: '树深科技参加2026深圳国际人工智能展览会',
    slug: 'shenzhen-ai-expo-2026',
    summary: '树深科技将亮相2026深圳国际人工智能展览会，现场展示AI Agent开发平台和GEO优化解决方案，展位号A12-06，欢迎莅临交流。',
    content: `<p>2026深圳国际人工智能展览会将于7月15-17日在深圳会展中心盛大举行。树深科技将携AI Agent开发平台和GEO优化解决方案亮相本次展会。</p>
<h2>展示内容</h2>
<ul>
<li><strong>AI Agent开发平台</strong>：现场演示企业级AI Agent的快速开发和部署流程</li>
<li><strong>GEO优化解决方案</strong>：展示品牌在AI搜索中的优化效果对比</li>
<li><strong>AI智能建站</strong>：体验AI驱动的智能建站流程</li>
</ul>
<p><strong>展位号：A12-06</strong>，欢迎新老客户莅临交流！</p>`,
    date: '2026-06-10',
    category: '公司动态',
  },
  {
    id: 7,
    title: '树深科技发布GEO优化白皮书2.0',
    slug: 'geo-whitepaper-2',
    summary: '全面更新的GEO优化白皮书2.0正式发布，新增Google AI Overview优化策略、多平台AI搜索监控方案，以及10+行业优化案例。',
    content: `<p>树深科技正式发布《GEO生成式引擎优化白皮书2.0》，这是继1.0版本后的重大更新。</p>
<h2>2.0版本新增内容</h2>
<ul>
<li>Google AI Overview优化专项策略</li>
<li>ChatGPT、Perplexity、Claude等多平台AI搜索监控方案</li>
<li>10+行业（电商、SaaS、教育、制造等）优化案例</li>
<li>AI搜索可见性评估指标体系</li>
</ul>`,
    date: '2026-06-01',
    category: '产品发布',
  },
  {
    id: 8,
    title: '与某头部跨境电商达成年度战略合作',
    slug: 'cross-border-ecommerce-partnership',
    summary: '树深科技与某头部跨境电商平台签署年度战略合作协议，将为其提供AI建站、GEO优化、独立站推广等全方位数字化服务。',
    content: `<p>树深科技与某头部跨境电商平台正式签署2026-2027年度战略合作协议。根据协议，树深科技将为该平台及其入驻商家提供全方位的数字化服务。</p>`,
    date: '2026-05-25',
    category: '公司动态',
  },
  {
    id: 9,
    title: '企业AI Agent开发培训课程获市场好评',
    slug: 'ai-agent-training-feedback',
    summary: '首期企业AI Agent开发培训课程圆满结束，学员满意度达98%。多家参训企业已开始将AI Agent应用于客服、数据分析等业务场景。',
    content: `<p>树深科技首期企业AI Agent开发培训课程于近日圆满结束。课程历时4周，共有来自12家企业的30+名技术骨干参加。</p>`,
    date: '2026-05-18',
    category: '课程通知',
  },
  {
    id: 10,
    title: '树深科技入选深圳市数字化转型服务商名录',
    slug: 'digital-transformation-provider',
    summary: '经深圳市工信局审核，树深科技正式入选深圳市中小企业数字化转型服务商名录，可为企业提供政府补贴范围内的数字化服务。',
    content: `<p>经深圳市工业和信息化局严格审核，树深科技正式入选深圳市中小企业数字化转型服务商名录。</p>`,
    date: '2026-05-10',
    category: '公司荣誉',
  },
  {
    id: 11,
    title: 'SEO优化服务升级：新增AI内容质量评估',
    slug: 'seo-service-upgrade-ai-content',
    summary: '树深科技SEO优化服务全面升级，新增AI驱动的内容质量评估系统，可自动检测内容的E-E-A-T评分并提供优化建议。',
    content: `<p>树深科技宣布SEO优化服务全面升级，核心亮点是新增AI驱动的内容质量评估系统。</p>`,
    date: '2026-05-02',
    category: '产品发布',
  },
  {
    id: 12,
    title: '树深科技2025年度技术报告发布',
    slug: 'annual-tech-report-2025',
    summary: '回顾2025年，树深科技在AI工具培训、GEO优化、外贸推广等领域取得显著成绩，服务客户突破200家，项目交付成功率达98%。',
    content: `<p>树深科技正式发布2025年度技术报告，全面回顾公司在过去一年的技术创新和业务发展成果。</p>`,
    date: '2026-04-20',
    category: '公司动态',
  },
  {
    id: 13,
    title: '树深科技乔迁新址，办公面积扩大三倍',
    slug: 'office-relocation',
    summary: '因业务快速发展，树深科技正式迁入南山科技园新办公区，办公面积扩大三倍，新增AI实验室和培训教室。',
    content: `<p>因业务快速发展和团队规模扩大，树深科技正式迁入深圳市南山区科技园新办公区。</p>`,
    date: '2026-04-10',
    category: '公司动态',
  },
  {
    id: 14,
    title: '独立站推广服务助力五金企业出海',
    slug: 'hardware-company-case',
    summary: '树深科技为某五金制造企业提供独立站推广服务，6个月内实现Google自然流量增长300%，询盘量提升200%。',
    content: `<p>树深科技为某五金制造企业提供独立站推广全案服务，取得显著成效。</p>`,
    date: '2026-04-01',
    category: '服务成果',
  },
  {
    id: 15,
    title: '树深科技与多所高校签署AI人才培养合作',
    slug: 'university-ai-talent-cooperation',
    summary: '树深科技与深圳大学、南方科技大学等高校签署AI人才培养合作协议，将为在校学生提供AI工具实训和实习机会。',
    content: `<p>树深科技先后与深圳大学、南方科技大学、深圳职业技术大学签署AI人才培养合作协议。</p>`,
    date: '2026-03-20',
    category: '公司动态',
  },
];

export const categoryColors: Record<string, string> = {
  '公司动态': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  '服务成果': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  '课程通知': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  '公司荣誉': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  '产品发布': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
};
