export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
  isExternal?: boolean;
  isActive?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
  href: string;
  featured: boolean;
  category: 'ai' | 'traffic' | 'dev';
}

export interface StatItem {
  value: string;
  label: string;
  suffix?: string;
}

export interface CaseItem {
  id: number;
  title: string;
  summary: string;
  coverImage: string;
  slug: string;
  tags: string[];
}

export interface ContactFormData {
  name: string;
  contact: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
