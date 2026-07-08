'use client';

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function ContactFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollable > 0 && window.scrollY > scrollable / 3);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Link
      href="/contact"
      className={cn(
        'fixed bottom-36 sm:bottom-44 right-4 sm:right-6 z-40 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:shadow-xl active:scale-95',
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 pointer-events-none opacity-0',
      )}
      style={{ backgroundColor: '#07C160' }}
      aria-label="联系我们"
      title="联系我们"
    >
      <MessageCircle className="h-5 w-5" />
    </Link>
  );
}
