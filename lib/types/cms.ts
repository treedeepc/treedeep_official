/* eslint-disable @typescript-eslint/no-explicit-any */

export interface ApiResponse<T> {
  code: number;
  msg?: string;
  message?: string;
  data: T;
}

export interface PageResult<T> {
  page: number;
  size: number;
  total: number;
  items: T[];
  pages?: number;
  hasNext?: boolean;
}

// Site
export interface PublicSiteDTO {
  name: string;
  code: string;
  domain: string;
  logo: string;
  favicon: string;
  defaultLanguage: string;
  languages: string;
  description: string;
  seoTitleTemplate: string;
  seoDescription: string;
  seoKeywords: string;
  headerContent: string;
  footerContent: string;
  footerCopyright: string;
  socialLinks: string;
  faqData: string;
  llmTxt: string;
  llmFullTxt: string;
}

// Column / Navigation
export interface ColumnDTO {
  id: number;
  name: string;
  code: string;
  parentId: number;
  language: string;
  type: 'HOME' | 'ARTICLE_LIST' | 'PRODUCT_LIST' | 'SINGLE_PAGE' | 'EXTERNAL' | 'CUSTOM';
  slug: string;
  icon: string;
  coverImage: string;
  description: string;
  target: '_self' | '_blank';
  externalUrl: string;
  bindCategoryId: number;
  bindContentId: number;
  visible: boolean;
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
  status: boolean;
  children: ColumnDTO[];
}

// Content
export interface ContentSummaryDTO {
  id: number;
  contentTypeId: number;
  contentTypeName: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  accessType: AccessType;
  authorName: string;
  status: string;
  publishedAt: string;
  viewCount: number;
  isTop: boolean;
  isRecommend: boolean;
  seoTitle: string;
  seoDescription: string;
  categories: CategoryRef[];
  tags: TagRef[];
}

export interface ContentDTO extends ContentSummaryDTO {
  imageGallery: string;
  teaserContent: string;
  price: number;
  authorUserId: number;
  vipLevel: number;
  contentTextType: 'rich' | 'md';
  contentBody: string;
  customData: string;
  authorId: number;
  seoKeywords: string;
  structuredData: string;
  faqData: string;
  citationSources: string;
  attachmentRefs: any[];
  sortOrder: number;
  createdAt: string;
  lastModifiedAt: string;
  hasAccess: boolean;
  ctaType: string | null;
  ctaMessage: string | null;
}

export interface PublicContentDTO {
  id: number;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  contentBody: string;
  contentTextType: 'rich' | 'md';
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  structuredData: string;
  faqData: string;
  publishedAt: string;
  language: string;
}

export type AccessType = 'FREE' | 'LOGIN' | 'PAYMENT' | 'FOLLOW' | 'VIP';

// Category
export interface CategoryDTO {
  id: number;
  contentTypeId: number;
  parentId: number;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  sortOrder: number;
  status: boolean;
  children: CategoryDTO[];
}

export interface CategoryRef {
  id: number;
  name: string;
  slug: string;
}

// Tag
export interface TagDTO {
  id: number;
  name: string;
  slug: string;
  color: string;
  type: string;
  createdAt: string;
}

export interface TagRef {
  id: number;
  name: string;
  slug: string;
  color: string;
  type: string;
}

// Comment
export interface CommentDTO {
  id: number;
  contentId: number;
  contentTitle: string;
  parentId: number;
  name: string;
  email: string;
  content: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  ipAddress: string;
  createdAt: string;
  children: CommentDTO[];
}

// Message
export interface MessageDTO {
  id: number;
  name: string;
  contact: string;
  content: string;
  status: string;
  ipAddress: string;
  createdAt: string;
}

// Footer Link
export interface FooterLinkDTO {
  id: number;
  name: string;
  url: string;
  groupName: string;
  target: '_self' | '_blank';
  sortOrder: number;
  status: boolean;
}

// Content Type
export interface ContentTypeDTO {
  id: number;
  name: string;
  code: string;
  description: string;
  icon: string;
  hasCategory: boolean;
  hasTag: boolean;
  sortOrder: number;
  status: boolean;
}

// Language Setting
export interface LangSetting {
  key: string;
  label: string;
}

// Public Setting
export interface PublicSetting {
  key: string;
  name: string;
  value: string;
}
