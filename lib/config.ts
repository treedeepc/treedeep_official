export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080';
export const SITE_CODE = process.env.NEXT_PUBLIC_SITE_CODE || 'treedeep';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.treedeep.com';

export const COMPANY = {
  name: '深圳市树深计算机系统有限公司',
  nameEn: 'Shenzhen TreeDeep Computer Systems Co., Ltd.',
  shortName: '树深科技',
  shortNameEn: 'TreeDeep',
  slogan: 'AI驱动，让技术赋能商业增长',
  sloganEn: 'AI-Driven Technology for Business Growth',
  email: 'shushen@treedeep.cn',
  phone: '+86 13169919969',
  address: '深圳市龙华区大浪华荣路33号亿康商务大厦10028',
  addressEn: 'Tech Park, Nanshan District, Shenzhen, China',
  founded: '2021',
  icp: '粤ICP备2023026211号',
} as const;

export const REVALIDATE = {
  site: 3600,
  navigation: 3600,
  content: 300,
  list: 120,
} as const;

export const PAGINATION = {
  defaultSize: 12,
  blogSize: 9,
} as const;

export const LANGUAGES = ['zh-CN', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'zh-CN';
