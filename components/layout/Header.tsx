'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useI18n } from '@/lib/i18n';
import {
  Menu,
  X,
  ChevronDown,
  Bot,
  Globe,
  Send,
  Sparkles,
  Search,
  Code,
  Cpu,
  Wifi,
  ArrowRight,
  Sun,
  Moon,
  Languages,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ---------- Types ---------- */

interface ServiceChild {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  badge?: string;
}

interface NavItem {
  label: string;
  href: string;
  mega?: boolean;
}

/* ---------- Data ---------- */

const services: ServiceChild[] = [
  { label: 'AI培训', href: '/services/ai-teaching', icon: Bot, desc: '主流AI工具实操教学与企业AI Agent开发' },
  { label: 'AI智能建站', href: '/services/ai-website', icon: Globe, desc: 'AI驱动建站，快速上线，SEO友好', badge: '热门' },
  { label: '外贸推广', href: '/services/trade-promotion', icon: Send, desc: 'Google Ads、社媒营销，精准海外获客' },
  { label: 'GEO生成式优化', href: '/services/geo', icon: Sparkles, desc: '让品牌在AI搜索中获得优先推荐', badge: '热门' },
  { label: 'SEO搜索引擎优化', href: '/services/seo', icon: Search, desc: '百度/Google排名提升，持续免费流量' },
  { label: '软件定制开发', href: '/services/software-dev', icon: Code, desc: 'App、小程序、业务系统全栈开发' },
  { label: '硬件开发', href: '/services/hardware-dev', icon: Cpu, desc: '嵌入式系统、PCB设计、固件编程' },
  { label: '物联网解决方案', href: '/services/iot', icon: Wifi, desc: 'IoT设备接入、数据采集、远程控制' },
];

const navItems: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '关于我们', href: '/about' },
  { label: '服务', href: '/services', mega: true },
  { label: '新闻', href: '/news' },
  { label: '博客', href: '/blog' },
  { label: '案例', href: '/cases' },
  { label: '联系我们', href: '/contact' },
];

/* ---------- Component ---------- */

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { locale, setLocale } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const megaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflowX = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflowX = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflowX = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const handleMegaEnter = () => {
    if (megaTimerRef.current) clearTimeout(megaTimerRef.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimerRef.current = setTimeout(() => setMegaOpen(false), 200);
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-50 w-full backdrop-blur-xl transition-shadow duration-300 bg-background/80',
        scrolled ? 'shadow-md' : '',
      )}
    >
      {/* 3-column grid: logo | nav (centered) | actions */}
      <div className="mx-auto flex max-w-7xl items-center justify-between md:justify-start gap-4 px-4 sm:px-6 lg:px-8 h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="TreeDeep 首页"
        >
          <img src="/header.png" alt="TreeDeep" className="h-9 w-auto" />
        </Link>

        {/* Center: desktop nav */}
        <nav aria-label="主导航" className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.mega && handleMegaEnter()}
                onMouseLeave={() => item.mega && handleMegaLeave()}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap',
                    isActive(item.href)
                      ? 'text-primary bg-primary/5'
                      : 'text-muted hover:text-foreground hover:bg-accent',
                    item.mega && 'pr-2',
                  )}
                >
                  {item.label}
                  {item.mega && (
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        megaOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  )}
                </Link>

                {/* Mega dropdown */}
                {item.mega && megaOpen && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full z-50 mt-2 w-[680px] rounded-xl border border-border bg-background p-6 shadow-2xl"
                    role="menu"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-foreground">全部服务</h3>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark transition-colors"
                      >
                        查看全部
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {services.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-teal-50 dark:hover:bg-teal-900/20 dark:hover:bg-teal-50 dark:hover:bg-teal-900/20"
                          role="menuitem"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                            <s.icon className="h-4.5 w-4.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                {s.label}
                              </span>
                              {s.badge && (
                                <span className="rounded-full bg-amber-100 dark:bg-amber-900/30 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400 leading-none">
                                  {s.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-muted leading-relaxed truncate">
                              {s.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      <p className="text-xs text-muted">不确定需要哪项服务？</p>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-dark"
                      >
                        免费咨询
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: actions */}
        <div className="hidden md:flex items-center justify-end gap-1 shrink-0 ml-auto">
          <button
            type="button"
            onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-muted hover:text-foreground hover:bg-accent transition-colors"
            aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
            title={locale === 'zh' ? 'English' : '中文'}
          >
            <Languages className="h-4 w-4" />
            <span className="text-xs font-medium">{locale === 'zh' ? 'EN' : '中'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex items-center justify-center rounded-lg p-2 text-muted hover:text-foreground hover:bg-accent transition-colors"
            suppressHydrationWarning aria-label="切换主题"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5" />
            ) : (
              <Moon className="h-4.5 w-4.5" />
            )}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-muted hover:bg-accent hover:text-foreground transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
    </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden',
          mobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background shadow-xl transition-transform duration-300 ease-in-out md:hidden',
          mobileMenuOpen
            ? 'translate-x-0'
            : 'translate-x-full pointer-events-none',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="移动端导航菜单"
      >
        <div className="flex items-center justify-between px-4 h-16 border-b">
          <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
            <img src="/header.png" alt="TreeDeep" className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-muted hover:text-foreground hover:bg-accent transition-colors"
              aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
            >
              <Languages className="h-4 w-4" />
              <span className="text-xs font-medium">{locale === 'zh' ? 'EN' : '中'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-md p-2 text-muted hover:bg-accent hover:text-foreground transition-colors"
              suppressHydrationWarning aria-label="切换主题"
            >
              {mounted && theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button
              type="button"
              className="rounded-md p-2 text-muted hover:bg-accent hover:text-foreground transition-colors"
              onClick={closeMobileMenu}
              aria-label="关闭菜单"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="px-4 py-4 overflow-y-auto h-[calc(100vh-4rem)]">
          <ul className="space-y-1">
            {navItems.map((item) =>
              item.mega ? (
                <MobileServiceMenu key={item.label} onClose={closeMobileMenu} />
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      'block rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                      isActive(item.href)
                        ? 'text-primary bg-primary/5'
                        : 'text-muted hover:bg-accent hover:text-foreground',
                    )}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </>
  );
}

/* ---------- Mobile service menu ---------- */

function MobileServiceMenu({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <div className="flex items-center">
        <Link
          href="/services"
          className="flex-1 rounded-lg px-3 py-2.5 text-base font-medium text-muted transition-colors hover:bg-accent hover:text-foreground"
          onClick={onClose}
        >
          服务
        </Link>
        <button
          type="button"
          className="rounded-lg p-2 text-muted hover:bg-accent hover:text-foreground transition-colors"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={`${open ? '折叠' : '展开'}服务子菜单`}
        >
          <ChevronDown
            className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
          />
        </button>
      </div>
      <div
        className={cn(
          'overflow-hidden transition-[max-height] duration-300 ease-in-out',
          open ? 'max-h-[500px]' : 'max-h-0',
        )}
      >
        <ul className="ml-4 mt-1 space-y-0.5 border-l border-border pl-3">
          {services.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-accent hover:text-foreground"
                onClick={onClose}
              >
                <s.icon className="h-4 w-4 text-primary shrink-0" />
                <span>{s.label}</span>
                {s.badge && (
                  <span className="rounded-full bg-amber-100 dark:bg-amber-900/30 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400 leading-none">
                    {s.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
