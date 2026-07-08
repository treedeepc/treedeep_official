import type { Metadata } from 'next';
import { Providers } from '@/components/providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/shared/BackToTop';
import { ContactFloat } from '@/components/shared/ContactFloat';
import { CookieConsent } from '@/components/shared/CookieConsent';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/seo';
import { COMPANY, SITE_URL } from '@/lib/config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} - ${COMPANY.slogan}`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description:
    '树深科技专注于AI培训、AI建站、外贸推广、GEO生成式引擎优化、SEO优化、软件开发、硬件开发及物联网解决方案，助力企业数字化转型。',
  keywords: [
    'AI培训',
    'AI建站',
    '外贸推广',
    'GEO优化',
    '生成式引擎优化',
    'SEO优化',
    '软件开发',
    'App开发',
    '小程序开发',
    '硬件开发',
    '物联网',
    '深圳科技公司',
    'TreeDeep',
  ],
  authors: [{ name: COMPANY.shortName }],
  creator: COMPANY.shortName,
  publisher: COMPANY.shortName,
  robots: 'index, follow',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'zh-CN': SITE_URL,
      en: `${SITE_URL}/en`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: SITE_URL,
    siteName: COMPANY.name,
    title: `${COMPANY.name} - ${COMPANY.slogan}`,
    description:
      '专注AI培训、智能建站、外贸推广、GEO/SEO优化的技术服务公司',
    images: [
      {
        url: `${SITE_URL}/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: COMPANY.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY.name} - ${COMPANY.slogan}`,
    description:
      '专注AI培训、智能建站、外贸推广、GEO/SEO优化的技术服务公司',
    images: [`${SITE_URL}/og-default.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <ContactFloat />
          <BackToTop />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
