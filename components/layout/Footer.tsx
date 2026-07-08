import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Container } from './Container';
import { CopyAddress } from '@/components/shared/CopyAddress';
import { COMPANY } from '@/lib/config';

interface FooterLink {
  label: string;
  href: string;
}

const linkSections: { title: string; links: FooterLink[] }[] = [
  {
    title: '服务',
    links: [
      { label: '站点建设 & 运营', href: '/services/ai-website' },
      { label: 'GEO 生成式优化', href: '/services/geo' },
      { label: 'SEO 搜索引擎优化', href: '/services/seo' },
      { label: 'SEM 谷歌推广', href: '/services/trade-promotion' },
      { label: '软件定制开发', href: '/services/software-dev' },
      { label: '硬件开发 & 物联网', href: '/services/iot' },
    ],
  },
  {
    title: '快速链接',
    links: [
      { label: '关于我们', href: '/about' },
      { label: '新闻动态', href: '/news' },
      { label: '案例展示', href: '/cases' },
      { label: '技术博客', href: '/blog' },
      { label: '资料中心', href: '/resources' },
      { label: '联系我们', href: '/contact' },
    ],
  },
  {
    title: '资料下载',
    links: [
      { label: 'AI工具使用指南', href: '/resources' },
      { label: 'GEO优化白皮书', href: '/resources' },
      { label: 'SEO检查清单', href: '/resources' },
      { label: '外贸推广方案模板', href: '/resources' },
      { label: '小程序开发规范', href: '/resources' },
    ],
  },
  {
    title: '联系我们',
    links: [],
  },
];

const friendlyLinks = [
  { label: '百度AI开放平台', href: 'https://ai.baidu.com' },
  { label: '阿里云', href: 'https://www.aliyun.com' },
  { label: '腾讯云', href: 'https://cloud.tencent.com' },
  { label: '华为云', href: 'https://www.huaweicloud.com' },
  { label: 'OpenAI', href: 'https://openai.com' },
  { label: 'Anthropic', href: 'https://anthropic.com' },
  { label: 'Google Developers', href: 'https://developers.google.com' },
  { label: 'Vercel', href: 'https://vercel.com' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <Container>
        {/* Main row: company info | 4 link columns */}
        <div className="flex flex-col gap-10 py-10 lg:flex-row lg:gap-0">
          {/* Company intro — left */}
          <div className="shrink-0 pr-10 lg:w-[280px] xl:w-[320px]">
            <Link href="/" className="inline-block">
              <img src="/footer.png" alt="TreeDeep" className="h-10 w-auto" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {COMPANY.name}专注于AI工具培训、企业AI Agent开发、智能建站、外贸推广、GEO/SEO优化、软件及硬件开发，为企业提供一站式数字化解决方案。
            </p>
            <div className="mt-4 grid grid-cols-4 gap-3 w-fit">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white cursor-pointer" aria-label="微信"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05a6.428 6.428 0 0 1-.253-1.838c0-3.776 3.476-6.842 7.768-6.842.256 0 .507.017.755.04C16.763 4.638 13.08 2.188 8.691 2.188zm-2.87 4.82a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm5.74 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" /><path d="M23.76 14.946c0-3.336-3.24-6.052-7.24-6.052-3.998 0-7.238 2.716-7.238 6.052 0 3.337 3.24 6.053 7.239 6.053.854 0 1.674-.13 2.438-.356a.727.727 0 0 1 .602.082l1.53.896a.274.274 0 0 0 .142.046.243.243 0 0 0 .243-.243c0-.06-.023-.117-.039-.176l-.315-1.217a.487.487 0 0 1 .182-.557c1.515-1.115 2.46-2.748 2.46-4.53zM14.16 13.93a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.8 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" /></svg></span>
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="WhatsApp"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="LinkedIn"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg></a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="TikTok"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .55.04.81.11v-3.51a6.37 6.37 0 0 0-.81-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 10.86 4.46V13a8.28 8.28 0 0 0 5.58 2.17V11.7a4.83 4.83 0 0 1-2-.01V6.69h2.08z" /></svg></a>
              {/*
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="Instagram"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="Facebook"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="X"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white" aria-label="YouTube"><svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg></a>
              */}
            </div>
          </div>

          {/* Vertical divider — fade at edges */}
          <div
            className="hidden lg:block shrink-0 mx-10 w-px ml-3"
            style={{
              background: 'linear-gradient(to bottom, transparent, #334155 25%, #475569 50%, #334155 75%, transparent)',
            }}
          />

          {/* Link columns — right */}
          <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {linkSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  {section.title}
                </h3>
                {section.title === '联系我们' ? (
                  <ul className="mt-3 space-y-2.5">
                    <li className="flex items-start gap-2">
                      <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <a href={`mailto:${COMPANY.email}`} className="text-sm text-slate-400 hover:text-white transition-colors break-all">
                        {COMPANY.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <a href={`tel:${COMPANY.phone}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                        {COMPANY.phone}
                      </a>
                    </li>
                    <li>
                      <CopyAddress address={COMPANY.address} />
                    </li>
                  </ul>
                ) : (
                  <ul className="mt-3 space-y-1.5">
                    {section.links.map((link) => (
                      <li key={link.label + link.href}>
                        <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Friendly Links */}
        <div className="border-t border-slate-800 py-3">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <span className="text-xs text-slate-600 mr-1">友情链接：</span>
            {friendlyLinks.map((link, i) => (
              <span key={link.href} className="flex items-center">
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                  {link.label}
                </a>
                {i < friendlyLinks.length - 1 && <span className="mx-1.5 text-slate-700">|</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 py-3">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-between">
            <p className="text-xs text-slate-500">
              &copy; {currentYear} {COMPANY.name}. 保留所有权利。
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <Link href="/privacy" className="hover:text-slate-300 transition-colors">隐私政策</Link>
              <Link href="/terms" className="hover:text-slate-300 transition-colors">服务条款</Link>
              <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">免责声明</Link>
              <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">{COMPANY.icp}</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
