'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type Locale = 'zh' | 'en';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

// Translation dictionary
const translations: Record<Locale, Record<string, string>> = {
  zh: {
    // Navigation
    'nav.home': '首页',
    'nav.about': '关于我们',
    'nav.services': '服务',
    'nav.news': '新闻',
    'nav.blog': '博客',
    'nav.cases': '案例',
    'nav.contact': '联系我们',
    'nav.allServices': '全部服务',
    'nav.viewAll': '查看全部',
    'nav.freeConsult': '免费咨询',
    'nav.unsure': '不确定需要哪项服务？',

    // Services
    'service.aiTraining': 'AI培训',
    'service.aiTrainingDesc': '主流AI工具实操教学与企业AI Agent开发',
    'service.aiWebsite': 'AI智能建站',
    'service.aiWebsiteDesc': 'AI驱动建站，快速上线，SEO友好',
    'service.trade': '外贸推广',
    'service.tradeDesc': 'Google Ads、社媒营销，精准海外获客',
    'service.geo': 'GEO生成式优化',
    'service.geoDesc': '让品牌在AI搜索中获得优先推荐',
    'service.seo': 'SEO搜索引擎优化',
    'service.seoDesc': '百度/Google排名提升，持续免费流量',
    'service.software': '软件定制开发',
    'service.softwareDesc': 'App、小程序、业务系统全栈开发',
    'service.hardware': '硬件开发',
    'service.hardwareDesc': '嵌入式系统、PCB设计、固件编程',
    'service.iot': '物联网解决方案',
    'service.iotDesc': 'IoT设备接入、数据采集、远程控制',
    'service.hot': '热门',

    // Home
    'home.heroTitle': 'AI驱动，让技术赋能商业增长',
    'home.heroSub': '专注AI培训、智能建站、外贸推广、GEO/SEO优化，助力企业数字化转型',
    'home.ctaConsult': '免费咨询',
    'home.ctaServices': '了解服务',
    'home.whyUs': '为什么选择树深科技',
    'home.years': '年行业经验',
    'home.clients': '服务客户',
    'home.projects': '成功项目',
    'home.satisfaction': '客户满意度',

    // Common
    'common.readMore': '阅读全文',
    'common.viewAll': '查看全部',
    'common.submit': '提交',
    'common.loading': '加载中...',
    'common.backHome': '返回首页',
    'common.notFound': '页面未找到',
    'common.notFoundDesc': '抱歉，您访问的页面不存在或已被移动。',
    'common.error': '出错了',
    'common.errorDesc': '页面加载时发生错误，请稍后重试。',
    'common.reload': '重新加载',
    'common.breadcrumbHome': '首页',

    // Footer
    'footer.desc': '专注于人工智能技术与数字化解决方案，为企业提供AI培训、智能建站、外贸推广、GEO/SEO优化、软件及硬件开发等一站式服务。',
    'footer.services': '服务项目',
    'footer.quickLinks': '快速链接',
    'footer.contactUs': '联系方式',
    'footer.copyright': '版权所有',

    // Language
    'lang.switch': '切换语言',
    'lang.zh': '中文',
    'lang.en': 'English',

    // Theme
    'theme.switch': '切换主题',
    'theme.light': '浅色',
    'theme.dark': '深色',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.news': 'News',
    'nav.blog': 'Blog',
    'nav.cases': 'Cases',
    'nav.contact': 'Contact',
    'nav.allServices': 'All Services',
    'nav.viewAll': 'View All',
    'nav.freeConsult': 'Free Consult',
    'nav.unsure': 'Not sure which service you need?',

    // Services
    'service.aiTraining': 'AI Training',
    'service.aiTrainingDesc': 'AI tool training & enterprise AI Agent development',
    'service.aiWebsite': 'AI Website Building',
    'service.aiWebsiteDesc': 'AI-powered websites, fast launch, SEO-friendly',
    'service.trade': 'Trade Promotion',
    'service.tradeDesc': 'Google Ads, social media marketing for global reach',
    'service.geo': 'GEO Optimization',
    'service.geoDesc': 'Get your brand recommended by AI search engines',
    'service.seo': 'SEO Optimization',
    'service.seoDesc': 'Boost rankings on Baidu & Google, free organic traffic',
    'service.software': 'Software Development',
    'service.softwareDesc': 'Apps, mini-programs, business systems development',
    'service.hardware': 'Hardware Development',
    'service.hardwareDesc': 'Embedded systems, PCB design, firmware programming',
    'service.iot': 'IoT Solutions',
    'service.iotDesc': 'Device connectivity, data collection, remote control',
    'service.hot': 'Popular',

    // Home
    'home.heroTitle': 'AI-Driven Technology for Business Growth',
    'home.heroSub': 'AI training, smart websites, trade promotion, GEO/SEO optimization for your digital transformation',
    'home.ctaConsult': 'Free Consult',
    'home.ctaServices': 'Our Services',
    'home.whyUs': 'Why Choose TreeDeep',
    'home.years': 'Years Experience',
    'home.clients': 'Clients Served',
    'home.projects': 'Projects Delivered',
    'home.satisfaction': 'Client Satisfaction',

    // Common
    'common.readMore': 'Read More',
    'common.viewAll': 'View All',
    'common.submit': 'Submit',
    'common.loading': 'Loading...',
    'common.backHome': 'Back to Home',
    'common.notFound': 'Page Not Found',
    'common.notFoundDesc': 'Sorry, the page you are looking for does not exist or has been moved.',
    'common.error': 'Something Went Wrong',
    'common.errorDesc': 'An error occurred while loading the page. Please try again later.',
    'common.reload': 'Reload',
    'common.breadcrumbHome': 'Home',

    // Footer
    'footer.desc': 'A technology company specializing in AI solutions, smart websites, trade promotion, GEO/SEO optimization, software and hardware development.',
    'footer.services': 'Services',
    'footer.quickLinks': 'Quick Links',
    'footer.contactUs': 'Contact Us',
    'footer.copyright': 'All rights reserved',

    // Language
    'lang.switch': 'Switch Language',
    'lang.zh': '中文',
    'lang.en': 'English',

    // Theme
    'theme.switch': 'Switch Theme',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
  },
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('zh');

  const t = useCallback(
    (key: string): string => {
      return translations[locale][key] || key;
    },
    [locale],
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
