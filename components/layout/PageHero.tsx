'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  title: string;
  description?: string;
  breadcrumbItems: { label: string; href?: string }[];
  /** Number of background images to rotate (0 = single static image, default 3) */
  slideCount?: number;
  /** If not provided, uses the random image API */
  backgroundImage?: string;
  children?: React.ReactNode;
}

/**
 * Generates a deterministic random image URL from the 3650000 API.
 */
function getHeroImage(seed: string, index: number = 0): string {
  const hash = Array.from(seed).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return `https://pic.ltywl.top/mn/api.php?${hash + index}`;
}

const INTERVAL = 5000;

export function PageHero({
  title,
  description,
  breadcrumbItems,
  slideCount = 3,
  backgroundImage,
  children,
}: PageHeroProps) {
  const images = slideCount > 0
    ? Array.from({ length: slideCount }, (_, i) =>
        backgroundImage || getHeroImage(title, i)
      )
    : [backgroundImage || getHeroImage(title, 0)];

  const hasRotation = images.length > 1;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!hasRotation) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [hasRotation, images.length]);

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">
      {/* Background images — crossfade + zoom animation */}
      {images.map((img, i) => (
        <div
          key={i}
          className={cn(
            'absolute inset-[-5%] w-[110%] h-[110%] bg-cover bg-center bg-no-repeat animate-hero-bg transition-opacity duration-1000 ease-in-out',
            i === current ? 'opacity-100' : 'opacity-0',
          )}
          style={{ backgroundImage: `url(${img})` }}
          aria-hidden={i !== current}
        />
      ))}

      {/* Teal overlay — deep but still teal */}
      <div className="absolute inset-0 bg-[#086c6a]/92 backdrop-blur-[2px]" />

      {/* Content */}
      <Container className="relative z-10">
        <div className="text-white">
          <Breadcrumb items={breadcrumbItems} variant="light" />
          <h1 className="mt-6 sm:mt-8 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-teal-100">
              {description}
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
