import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface RelatedItem {
  title: string;
  slug: string;
  summary?: string;
  category?: string;
  href: string;
}

interface RelatedItemsProps {
  items: RelatedItem[];
  title?: string;
}

export function RelatedItems({ items, title = '相似推荐' }: RelatedItemsProps) {
  if (items.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold text-foreground mb-6">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={item.href}
            className="group rounded-xl border border-border bg-background p-5 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md"
          >
            {item.category && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {item.category}
              </span>
            )}
            <h3 className="mt-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {item.title}
            </h3>
            {item.summary && (
              <p className="mt-1.5 text-xs text-muted line-clamp-2">{item.summary}</p>
            )}
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
              查看详情
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
