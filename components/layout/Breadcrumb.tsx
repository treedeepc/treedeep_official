import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export function Breadcrumb({ items, variant = 'light' }: BreadcrumbProps) {
  const textColor = variant === 'light' ? 'text-white/70' : 'text-muted';
  const linkColor = variant === 'light' ? 'hover:text-white' : 'hover:text-primary';
  const currentColor = variant === 'light' ? 'text-white' : 'text-foreground';

  return (
    <nav aria-label="面包屑导航" className="py-4">
      <ol className={`flex items-center flex-wrap gap-1 text-sm ${textColor}`}>
        <li>
          <Link href="/" className={`${linkColor} transition-colors`}>
            首页
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className={`${linkColor} transition-colors`}>
                {item.label}
              </Link>
            ) : (
              <span className={`${currentColor} font-medium`}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
