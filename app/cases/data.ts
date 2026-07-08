export interface CaseData {
  slug: string;
  title: string;
  summary: string;
  category: string;
  gradient: string;
  featured?: boolean;
  metrics: string;
}

export interface CaseDetailData extends CaseData {
  projectPeriod: string;
  coreResults: string;
  serviceType: string;
  challenge: string;
  solution: string;
  solutionHighlights: string[];
  resultsDescription: string;
  resultMetrics: { value: string; label: string }[];
  relatedSlugs: string[];
  extra?: string;
}

export const allCategories = [
  'AI建站', 'GEO优化', 'SEO', '外贸推广', '软件开发', '物联网', 'AI培训',
];

export const allCases: CaseData[] = [
  {
    slug: 'ecommerce-geo-ai',
    title: '跨境电商品牌AI搜索引擎全案优化',
    summary: '通过AI智能建站和GEO优化，帮助跨境电商品牌在3个月内实现AI搜索引擎品牌曝光增长300%，全面覆盖ChatGPT、Perplexity等主流AI平台。',
    category: 'GEO优化',
    gradient: 'from-teal-500 via-teal-600 to-emerald-700',
    featured: true,
    metrics: 'AI搜索曝光增长300%',
  },
  {
    slug: 'manufacturer-trade-promotion',
    title: '制造企业海外推广全渠道获客',
    summary: 'Google Ads+社媒营销+EDM组合策略，6个月获取海外询盘2000+条，询盘转化率提升150%，打造可持续的海外获客体系。',
    category: '外贸推广',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    metrics: '询盘转化率提升150%',
  },
  {
    slug: 'tech-company-ai-agent',
    title: '科技企业AI工具与智能客服Agent落地',
    summary: '为200+员工提供AI工具实战培训，同时开发基于大语言模型的智能客服Agent，客服人工处理量减少70%。',
    category: 'AI培训',
    gradient: 'from-orange-500 via-amber-500 to-red-500',
    metrics: '人工处理量减少70%',
  },
  {
    slug: 'tech-firm-seo-overhaul',
    title: '科技公司SEO全面优化与排名提升',
    summary: '技术SEO+内容SEO综合优化方案，核心关键词百度排名从第5页跃升至首页前3位，自然搜索流量增长200%。',
    category: 'SEO',
    gradient: 'from-purple-500 via-violet-500 to-pink-500',
    metrics: '自然流量增长200%',
  },
  {
    slug: 'retail-miniprogram-erp',
    title: '零售品牌小程序+全渠道业务系统',
    summary: '定制开发微信小程序和后台管理系统，打通线上线下库存、订单和会员体系，月活用户突破5万+。',
    category: '软件开发',
    gradient: 'from-cyan-500 via-teal-500 to-emerald-600',
    metrics: '月活用户5万+',
  },
  {
    slug: 'agriculture-iot-smart-farm',
    title: '农业企业IoT智慧农业监测系统',
    summary: '基于STM32和ESP32的物联网监测系统，部署200+传感器节点覆盖500亩试验田，节水35%，产量提升20%。',
    category: '物联网',
    gradient: 'from-green-500 via-emerald-500 to-teal-600',
    metrics: '节水35% / 产量+20%',
  },
  {
    slug: 'fintech-ai-training',
    title: '金融企业全员AI工具赋能培训',
    summary: '为期3天的企业内训，覆盖Claude、Copilot等主流AI工具，从基础操作到高级应用，200名员工全员掌握AI工具链。',
    category: 'AI培训',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    metrics: '文档效率提升40%',
  },
  {
    slug: 'crossborder-ai-website',
    title: '跨境电商AI建站30天快速上线',
    summary: '利用AI生成式建站平台，从设计到上线仅30天，集成SEO预优化、多语言和跨境支付，询盘转化率提升35%。',
    category: 'AI建站',
    gradient: 'from-sky-500 via-blue-500 to-indigo-600',
    metrics: '30天上线 / 转化+35%',
  },
  {
    slug: 'logistics-seo-tracking',
    title: '物流企业订单追踪系统+SEO优化',
    summary: '开发实时物流追踪系统的同时进行技术SEO优化，页面加载时间从4.2秒降至1.8秒，百度收录量增长200%。',
    category: 'SEO',
    gradient: 'from-slate-500 via-gray-600 to-zinc-700',
    metrics: '收录量增长200%',
  },
  {
    slug: 'education-seo-content',
    title: '教育机构SEO全案与内容营销',
    summary: '技术SEO+200篇高质量SEO长文+外链建设，3个月内核心关键词进入百度首页前3位，自然流量增长250%。',
    category: 'SEO',
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-600',
    metrics: '自然流量增长250%',
  },
  {
    slug: 'enterprise-erp-system',
    title: '制造企业ERP+CRM+MES一体化系统',
    summary: '集ERP、CRM、MES于一体的数字化管理系统，打通采购、生产、销售全流程，生产效率提升25%，订单交付周期缩短40%。',
    category: '软件开发',
    gradient: 'from-violet-500 via-purple-600 to-indigo-700',
    metrics: '生产效率提升25%',
  },
  {
    slug: 'trade-seo-geo-combo',
    title: '外贸企业GEO+SEO双引擎推广',
    summary: 'GEO与SEO组合策略，6个月内覆盖主流AI平台85%，传统搜索引擎排名显著提升，海外询盘增长180%。',
    category: '外贸推广',
    gradient: 'from-teal-500 via-cyan-600 to-blue-700',
    metrics: '海外询盘增长180%',
  },
];

export const caseDetails: Record<string, CaseDetailData> = {
  'ecommerce-geo-ai': {
    ...allCases[0],
    projectPeriod: '2个月',
    coreResults: 'AI搜索曝光增长300%',
    serviceType: 'AI建站 + GEO优化',
    challenge: '该跨境电商品牌在传统搜索引擎有一定基础，但随着ChatGPT、Perplexity等AI搜索引擎的崛起，品牌在AI搜索结果中几乎没有曝光。传统SEO策略无法覆盖AI搜索引擎，品牌面临在新兴流量入口中被边缘化的风险。客户需要一套覆盖传统搜索和AI搜索的全渠道优化方案。',
    solution: '我们为客户提供AI建站+GEO优化的组合方案。首先利用AI建站平台快速搭建品牌官网，确保网站技术架构符合搜索引擎和AI爬虫的最佳实践。然后通过GEO优化策略，系统性地提升品牌内容在AI搜索引擎中的可见性和被引用概率。',
    solutionHighlights: [
      'AI智能建站，网站30天内完成设计、开发和上线',
      '结构化数据标记，让AI搜索引擎更好地理解和引用品牌信息',
      '品牌知识图谱构建，在主流AI平台建立完整的品牌形象',
      '权威内容矩阵建设，提升品牌在AI系统中的可信度评分',
      '多平台覆盖优化，针对性优化ChatGPT、Perplexity、Google AI Overview等平台',
    ],
    resultsDescription: '经过2个月的系统优化，品牌在AI搜索引擎中的可见性实现了质的飞跃。ChatGPT和Perplexity等主流AI平台在回答相关问题时，开始频繁引用和推荐该品牌，AI搜索成为新的高质量流量入口。',
    resultMetrics: [
      { value: '300%', label: 'AI搜索曝光增长' },
      { value: '85%', label: 'AI平台覆盖率' },
      { value: '120+', label: 'AI引用来源数' },
      { value: '50%', label: 'AI来源询盘占比' },
    ],
    relatedSlugs: ['crossborder-ai-website', 'trade-seo-geo-combo'],
  },

  'manufacturer-trade-promotion': {
    ...allCases[1],
    projectPeriod: '6个月',
    coreResults: '询盘转化率提升150%',
    serviceType: '外贸推广',
    challenge: '该制造企业拥有优质的产品和生产能力，但海外市场拓展一直依赖传统展会和B2B平台，获客渠道单一，成本逐年攀升。企业希望通过数字化营销手段建立自主的海外获客体系，降低对单一渠道的依赖，实现可持续的海外业务增长。',
    solution: '我们制定了Google Ads精准投放+社交媒体营销+EDM邮件营销的多渠道组合策略。通过Google Ads精准定位目标市场的采购决策者，利用LinkedIn和Facebook建立品牌专业形象，配合精准的EDM营销培育潜在客户，形成完整的海外营销漏斗。',
    solutionHighlights: [
      'Google Ads精准投放，按产品线和地区细分广告组，优化ROI',
      'LinkedIn企业页面运营，建立行业专业形象，触达B2B决策者',
      'Facebook/Instagram品牌展示，增强品牌视觉认知',
      'EDM自动化营销，基于用户行为的精准邮件跟进',
      '数据分析仪表盘，实时监控各渠道投放效果',
    ],
    resultsDescription: '经过6个月的持续运营和优化，企业建立了稳定的海外数字营销体系，实现了从被动等待询盘到主动获取客户的转变。各渠道协同效应明显，整体获客成本比传统渠道降低了40%。',
    resultMetrics: [
      { value: '2000+', label: '海外询盘总数' },
      { value: '150%', label: '转化率提升' },
      { value: '40%', label: '获客成本降低' },
      { value: '35', label: '覆盖目标国家数' },
    ],
    relatedSlugs: ['trade-seo-geo-combo', 'ecommerce-geo-ai'],
  },

  'tech-company-ai-agent': {
    ...allCases[2],
    projectPeriod: '4个月',
    coreResults: '客服人工处理量减少70%',
    serviceType: 'AI培训 + 软件开发',
    challenge: '该科技企业意识到AI工具的巨大潜力，但内部团队对AI工具的使用停留在基础阶段，无法充分发挥AI的赋能作用。同时，客服部门面临人力成本高、响应速度慢的问题，急需智能化解决方案。企业需要一套从工具培训到Agent落地的完整AI转型方案。',
    solution: '我们采用"培训+落地"的双轨模式。首先为企业200+员工提供系统化的AI工具培训，覆盖Claude Code、Codex等主流开发工具。然后基于培训成果，指导团队开发了基于大语言模型的智能客服Agent，集成企业知识库，实现7x24小时自动客服。',
    solutionHighlights: [
      '系统化AI工具培训，从基础操作到高级应用，覆盖200+员工',
      'Claude Code、Codex等主流AI编程工具实战教学',
      '企业AI Agent架构设计与开发指导',
      '知识库集成与RAG（检索增强生成）方案实施',
      'Agent持续优化机制建立，确保服务质量不断提升',
    ],
    resultsDescription: '培训和Agent落地项目取得了显著成效。员工AI工具使用率从项目前的20%提升到95%，开发效率平均提升35%。智能客服Agent上线后，大幅降低了人工客服的工作量，同时客户满意度不降反升。',
    resultMetrics: [
      { value: '70%', label: '人工处理量减少' },
      { value: '95%', label: 'AI工具采用率' },
      { value: '5x', label: '客服处理能力' },
      { value: '35%', label: '开发效率提升' },
    ],
    relatedSlugs: ['fintech-ai-training', 'enterprise-erp-system'],
  },

  'tech-firm-seo-overhaul': {
    ...allCases[3],
    projectPeriod: '3个月',
    coreResults: '核心关键词进入百度首页前3',
    serviceType: 'SEO优化',
    challenge: '该科技公司虽然拥有优质的技术产品和服务，但在搜索引擎上的表现远不及竞争对手。核心产品关键词在百度搜索结果中排名第5页之后，几乎没有来自搜索的自然流量。技术SEO存在大量问题，包括页面加载速度慢、URL结构混乱、缺少结构化数据等。',
    solution: '我们制定了技术SEO修复+内容SEO建设的双管齐下策略。首先解决网站的技术问题，包括页面速度优化、URL规范化、XML站点地图提交、结构化数据标记等。然后围绕高价值关键词创建深度技术内容，同时通过行业媒体和论坛进行外链建设。',
    solutionHighlights: [
      '全面技术SEO审计，修复50+项技术问题',
      '页面加载速度优化，从4.5秒降至1.2秒',
      'URL结构规范化和内部链接优化',
      '围绕30个核心关键词创建深度技术内容',
      '行业权威外链建设和品牌提及优化',
    ],
    resultsDescription: '3个月的SEO优化取得了超出预期的效果。核心关键词排名大幅提升，自然搜索流量实现数倍增长，为企业带来了持续稳定的高质量流量和潜在客户。',
    resultMetrics: [
      { value: 'Top 3', label: '核心关键词排名' },
      { value: '200%', label: '自然流量增长' },
      { value: '1.2s', label: '页面加载时间' },
      { value: '150+', label: '新增索引页面' },
    ],
    relatedSlugs: ['education-seo-content', 'logistics-seo-tracking'],
  },

  'retail-miniprogram-erp': {
    ...allCases[4],
    projectPeriod: '4个月',
    coreResults: '月活用户5万+',
    serviceType: '软件开发',
    challenge: '该零售品牌在全国拥有200+门店，但线上线下系统割裂，库存、订单和会员数据无法互通。消费者在线上浏览的商品到门店无法查询，门店的促销活动线上也无法同步。这种割裂的体验严重影响了客户满意度和复购率，也制约了品牌的数字化转型进程。',
    solution: '我们为品牌定制开发了微信小程序+后台管理系统的全渠道解决方案。小程序作为消费者的统一入口，支持商品浏览、在线下单、门店自提、会员积分等功能。后台管理系统打通了线上线下库存、订单和会员数据，实现了真正的全渠道一体化运营。',
    solutionHighlights: [
      '微信小程序开发，支持商品展示、在线下单、会员中心等核心功能',
      '统一后台管理系统，打通200+门店的库存和订单数据',
      '会员体系一体化，线上线下积分通用',
      '门店自提和同城配送，灵活的履约方式',
      '数据大屏实时监控，全国门店经营数据一目了然',
    ],
    resultsDescription: '小程序上线后迅速获得用户认可，月活跃用户突破5万。全渠道一体化运营打通了线上线下壁垒，库存周转率显著提升，会员复购率增长30%。品牌数字化转型迈出了关键一步。',
    resultMetrics: [
      { value: '5万+', label: '月活用户' },
      { value: '65%', label: '用户留存率' },
      { value: '40%', label: '运营效率提升' },
      { value: '30%', label: '会员复购增长' },
    ],
    relatedSlugs: ['enterprise-erp-system', 'logistics-seo-tracking'],
  },

  'agriculture-iot-smart-farm': {
    ...allCases[5],
    projectPeriod: '3个月',
    coreResults: '节水35%，产量提升20%',
    serviceType: '硬件开发 + 物联网',
    challenge: '该农业企业主要依赖传统经验进行种植管理，灌溉靠人工判断，施肥凭经验估算，病虫害发现滞后。人工巡检效率低且覆盖不全，水肥资源浪费严重。企业希望引入物联网技术，实现精准农业管理，降低资源消耗，提高作物产量和品质。',
    solution: '我们为客户提供从硬件到软件的端到端物联网智慧农业方案。基于STM32和ESP32开发了环境监测硬件，部署土壤湿度、温度、光照等传感器。搭建云端数据平台，实现远程监控和智能灌溉控制。同时开发手机端APP，让管理者随时随地掌握田间状况。',
    solutionHighlights: [
      '基于STM32的高精度环境监测终端开发',
      'ESP32 WiFi模块实现传感器数据的可靠传输',
      '部署200+传感器节点，覆盖500亩试验田',
      '云端数据平台，实时监控和历史数据分析',
      '智能灌溉控制系统，基于土壤数据自动调节',
      '手机端远程监控和异常告警',
    ],
    resultsDescription: '物联网系统上线后，农业生产管理实现了从"经验驱动"到"数据驱动"的转变。精准的环境监测和智能灌溉控制带来了显著的节水和增产效果。该方案已作为示范项目推广至企业的其他种植基地。',
    resultMetrics: [
      { value: '35%', label: '节水率' },
      { value: '20%', label: '产量提升' },
      { value: '200+', label: '传感器节点' },
      { value: '500亩', label: '覆盖面积' },
    ],
    relatedSlugs: ['enterprise-erp-system', 'tech-company-ai-agent'],
  },

  'fintech-ai-training': {
    ...allCases[6],
    projectPeriod: '3天培训 + 2周辅导',
    coreResults: '文档输出效率提升40%',
    serviceType: 'AI培训',
    challenge: '该金融企业认识到AI技术对金融行业的深远影响，但内部团队对AI工具的了解和使用非常有限。大部分员工仍在使用传统方式完成文档撰写、数据分析和代码开发等工作，效率低下且质量参差不齐。企业急需系统化的AI培训，帮助全员快速掌握AI工具，提升整体工作效率。',
    solution: '我们为该企业设计了为期3天的集中培训+2周实战辅导的培训方案。培训内容从AI工具基础操作到高级应用技巧，覆盖Claude、GitHub Copilot、Cursor等主流工具。每天安排理论讲解+实战练习，确保学员当天学当天会。培训后提供2周在线辅导，解决实际工作中的应用问题。',
    solutionHighlights: [
      '3天集中培训，从入门到精通的系统化课程设计',
      '覆盖Claude、GitHub Copilot、Cursor等主流AI工具',
      '金融行业场景化教学，贴合实际工作需求',
      '每天理论+实战，确保学习效果即时转化',
      '2周在线辅导，解决实际应用中的问题',
      '培训效果评估报告，量化培训ROI',
    ],
    resultsDescription: '培训效果远超预期。95%的参训员工在培训结束一周内就能熟练使用AI工具辅助日常工作。文档撰写效率平均提升40%，代码开发效率提升35%，员工对AI工具的态度从观望转变为主动探索。',
    resultMetrics: [
      { value: '200', label: '参训员工数' },
      { value: '95%', label: '工具掌握率' },
      { value: '40%', label: '文档效率提升' },
      { value: '35%', label: '代码效率提升' },
    ],
    relatedSlugs: ['tech-company-ai-agent', 'ecommerce-geo-ai'],
  },

  'crossborder-ai-website': {
    ...allCases[7],
    projectPeriod: '30天',
    coreResults: '30天上线，转化率提升35%',
    serviceType: 'AI建站',
    challenge: '该跨境电商品牌需要快速搭建品牌独立站，但传统建站方式周期长、成本高。客户对网站的设计品质、SEO友好性和跨境支付集成有较高要求，同时希望能在最短时间内上线，抢占市场先机。',
    solution: '我们采用AI生成式建站平台，从品牌定位和目标市场出发，AI自动生成符合行业特征的设计方案。专业团队在此基础上进行精调和功能开发，集成SEO预优化、多语言支持、跨境支付和物流追踪系统，实现快速高质量交付。',
    solutionHighlights: [
      'AI生成式设计，基于品牌特征自动生成专业设计方案',
      'SEO预优化，建站之初就融入搜索引擎最佳实践',
      '多语言支持，覆盖英语、日语、西班牙语等目标市场语言',
      '跨境支付集成，支持PayPal、Stripe等多种支付方式',
      '物流追踪系统，实时展示包裹运输状态',
      'Google Analytics和Search Console预配置',
    ],
    resultsDescription: '从项目启动到网站正式上线仅用30天，比传统建站方式节省了60%的时间。网站上线首月即获得良好的搜索引擎收录和流量表现，询盘转化率比客户预期高出35%，品牌独立站成为海外营销的核心阵地。',
    resultMetrics: [
      { value: '30天', label: '项目周期' },
      { value: '80%', label: 'AI设计完成度' },
      { value: '45%', label: '加载速度提升' },
      { value: '35%', label: '转化率提升' },
    ],
    relatedSlugs: ['ecommerce-geo-ai', 'manufacturer-trade-promotion'],
  },

  'logistics-seo-tracking': {
    ...allCases[8],
    projectPeriod: '3个月',
    coreResults: '百度收录量增长200%',
    serviceType: 'SEO优化 + 软件开发',
    challenge: '该物流企业虽然业务量稳定，但官网在搜索引擎中几乎不可见。物流行业的核心关键词竞争激烈，网站技术架构不利于搜索引擎抓取。同时，客户频繁电话咨询物流状态，客服压力大。企业需要同时解决SEO曝光和客户服务效率两个问题。',
    solution: '我们同步推进订单追踪系统开发和SEO优化工作。追踪系统让客户可以自助查询物流状态，减轻客服压力。SEO优化则从技术架构、内容建设和页面速度三个维度全面提升网站的搜索引擎表现。',
    solutionHighlights: [
      '实时物流追踪系统开发，支持订单号和手机号查询',
      '自动化状态通知，关键节点自动推送消息给客户',
      '技术SEO全面优化，修复抓取问题和站点架构',
      '结构化数据标记，增强搜索结果展示效果',
      '页面速度优化，从4.2秒降至1.8秒',
      '移动端性能优化，确保移动搜索表现',
    ],
    resultsDescription: 'SEO优化和追踪系统的双重改善带来了显著效果。搜索引擎收录量大幅增长，自然流量稳步提升。追踪系统上线后，客服电话咨询量下降60%，客户满意度明显提升。',
    resultMetrics: [
      { value: '200%', label: '收录量增长' },
      { value: '1.8s', label: '页面加载时间' },
      { value: '95', label: '移动端性能分' },
      { value: '60%', label: '客服咨询下降' },
    ],
    relatedSlugs: ['tech-firm-seo-overhaul', 'retail-miniprogram-erp'],
  },

  'education-seo-content': {
    ...allCases[9],
    projectPeriod: '3个月',
    coreResults: '核心关键词进入百度首页前3',
    serviceType: 'SEO优化',
    challenge: '该教育机构提供优质的在线编程培训课程，但在搜索引擎中的可见度很低。"在线编程培训"、"Python课程"等核心关键词排名在百度第二页之后。网站内容以课程介绍为主，缺乏满足搜索用户需求的深度内容。技术SEO方面也存在诸多问题，影响搜索引擎的抓取和索引。',
    solution: '我们制定了技术SEO+内容SEO+外链建设的三位一体优化策略。技术层面解决网站架构和性能问题；内容层面围绕核心关键词创建200+篇高质量长文；外链层面通过行业合作和内容分发建立权威性。',
    solutionHighlights: [
      '技术SEO审计和修复，优化网站架构和性能',
      '关键词研究和内容规划，确定200+篇内容选题',
      '高质量SEO长文创作，平均篇幅3000字以上',
      '行业论坛和教育平台外链建设',
      '站内搜索体验优化，降低跳出率',
      '月度SEO报告和策略调整',
    ],
    resultsDescription: '3个月的SEO全案优化取得了显著成效。核心关键词稳定在百度首页前3位，自然搜索流量实现数倍增长。优质内容不仅带来了搜索流量，还提升了品牌在行业中的专业形象和权威性。',
    resultMetrics: [
      { value: 'Top 3', label: '核心关键词排名' },
      { value: '250%', label: '自然流量增长' },
      { value: '200+', label: 'SEO文章发布' },
      { value: '80%', label: '询盘转化提升' },
    ],
    relatedSlugs: ['tech-firm-seo-overhaul', 'logistics-seo-tracking'],
  },

  'enterprise-erp-system': {
    ...allCases[10],
    projectPeriod: '6个月',
    coreResults: '生产效率提升25%，交付周期缩短40%',
    serviceType: '软件开发',
    challenge: '该制造企业随着业务规模的扩大，原有的手工管理和分散的信息化系统已无法满足管理需求。采购、生产、销售、库存各环节数据不互通，形成信息孤岛。管理层无法实时掌握经营数据，决策滞后。订单交付周期长、库存积压严重，企业急需一体化的数字化管理系统。',
    solution: '我们为企业设计开发了集ERP、CRM、MES于一体的数字化管理系统。ERP模块覆盖采购、库存、财务等核心业务流程；CRM模块管理客户关系和销售漏斗；MES模块实现生产过程的数字化管理。系统支持PC和移动端访问，管理层可随时随地掌握经营状况。',
    solutionHighlights: [
      '一体化ERP系统，覆盖采购、库存、生产、销售、财务全流程',
      'CRM客户关系管理，从线索到成交的全流程跟踪',
      'MES制造执行系统，生产过程的数字化和可视化',
      '数据大屏实时展示关键经营指标',
      '移动端APP，管理层随时随地掌握经营数据',
      '与现有系统的数据迁移和对接',
    ],
    resultsDescription: '系统上线后，企业运营管理效率大幅提升。订单交付周期从15天缩短到9天，库存周转率提升30%，部门间沟通效率提升60%。管理层通过数据大屏可以实时掌握关键经营指标，决策更加科学高效。',
    resultMetrics: [
      { value: '25%', label: '生产效率提升' },
      { value: '40%', label: '交付周期缩短' },
      { value: '30%', label: '库存周转提升' },
      { value: '60%', label: '沟通效率提升' },
    ],
    relatedSlugs: ['retail-miniprogram-erp', 'agriculture-iot-smart-farm'],
  },

  'trade-seo-geo-combo': {
    ...allCases[11],
    projectPeriod: '6个月',
    coreResults: '海外询盘增长180%',
    serviceType: 'SEO优化 + GEO优化',
    challenge: '该外贸企业希望在海外市场建立更强的线上影响力。传统的B2B平台获客成本越来越高，企业希望通过SEO和GEO双引擎策略，同时在传统搜索引擎和AI搜索引擎中获得品牌曝光。客户需要一套覆盖两个搜索引擎生态的完整推广方案。',
    solution: '我们制定了GEO+SEO双引擎推广策略。SEO方面，针对Google搜索优化网站结构和内容，提升目标关键词排名。GEO方面，优化内容结构使其更容易被AI搜索引擎引用和推荐。两个策略协同推进，实现搜索流量的最大化覆盖。',
    solutionHighlights: [
      'Google SEO优化，针对目标市场关键词进行站内优化',
      '高质量英文内容矩阵建设，覆盖行业核心话题',
      'GEO优化，提升品牌在AI搜索中的可见性和引用率',
      '结构化数据标记，增强搜索结果和AI引用效果',
      '行业权威外链建设，提升网站整体权重',
      'AI平台品牌知识库优化，确保品牌信息准确完整',
    ],
    resultsDescription: '经过6个月的GEO+SEO双引擎优化，企业在两个搜索引擎生态中都取得了显著的曝光提升。海外询盘数量大幅增长，获客渠道更加多元化，降低了对单一B2B平台的依赖。',
    resultMetrics: [
      { value: '180%', label: '海外询盘增长' },
      { value: '85%', label: 'AI平台覆盖' },
      { value: '60%', label: 'Google流量增长' },
      { value: '45%', label: '获客成本降低' },
    ],
    relatedSlugs: ['ecommerce-geo-ai', 'manufacturer-trade-promotion'],
  },
};
