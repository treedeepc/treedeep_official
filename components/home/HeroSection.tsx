'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Slide {
  title: string;
  subtitle: string;
  image: string;
}

const slides: Slide[] = [
  {
    title: 'AI驱动，让技术赋能商业增长',
    subtitle: '专注AI培训、智能建站、外贸推广、GEO/SEO优化，助力企业数字化转型',
    image: 'https://pic.ltywl.top/mn/api.php?hero1',
  },
  {
    title: 'GEO优化，抢占AI搜索流量入口',
    subtitle: '让品牌在ChatGPT、Perplexity、Google AI Overview中获得优先推荐',
    image: 'https://pic.ltywl.top/mn/api.php?hero2',
  },
  {
    title: '企业级AI Agent，重塑业务流程',
    subtitle: '基于Claude Code、Codex等主流工具，定制开发企业智能体',
    image: 'https://pic.ltywl.top/mn/api.php?hero3',
  },
  {
    title: '独立站推广，精准触达全球客户',
    subtitle: 'Google Ads、社媒营销、SEO优化，一站式外贸数字营销解决方案',
    image: 'https://pic.ltywl.top/mn/api.php?hero4',
  },
];

const INTERVAL = 5000;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [paused, next]);

  const goTo = (index: number) => setCurrent(index);

  return (
    <section className="relative min-h-[85vh] sm:min-h-[100vh] lg:min-h-[110vh] flex items-center justify-center">
      {/* Background layers — overflow hidden */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Background images — crossfade */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className={cn(
              'absolute inset-[-5%] w-[110%] h-[110%] bg-cover bg-center transition-opacity duration-1000 ease-in-out animate-hero-bg',
              i === current ? 'opacity-100' : 'opacity-0',
            )}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={i !== current}
          />
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-700/65 via-teal-800/60 to-teal-950/65" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
          aria-hidden="true"
        />

        {/* Radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-teal-500/15 blur-3xl"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 text-center">
        {/* Text area — pause on hover */}
        <div
          className="relative min-h-[140px] sm:min-h-[160px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className={cn(
                'absolute inset-x-0 top-0 transition-all duration-700 ease-in-out',
                i === current
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 pointer-events-none',
              )}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                {slide.title}
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-teal-100 leading-relaxed">
                {slide.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Buttons — pause on hover */}
        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-teal-700 shadow-lg transition-all hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="h-5 w-5" />
            免费咨询
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/60 hover:-translate-y-0.5 active:translate-y-0"
          >
            了解服务
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Dot indicators — pause on hover */}
        <div
          className="mt-8 sm:mt-12 flex items-center justify-center gap-3 sm:gap-2.5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className="p-[18px] -m-[18px] flex items-center justify-center"
              aria-label={`切换到第 ${i + 1} 张`}
              aria-current={i === current ? 'true' : undefined}
            >
              <span
                className={cn(
                  'rounded-full transition-all duration-300',
                  i === current
                    ? 'h-2 w-8 bg-white'
                    : 'h-2 w-2 bg-white/40 hover:bg-white/60',
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Smooth curved wave transition */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80C240 20 480 0 720 30C960 60 1200 90 1440 60V120H0V80Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
