import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PrevNextItem {
  title: string;
  slug: string;
  href: string;
}

interface PrevNextNavProps {
  prev?: PrevNextItem | null;
  next?: PrevNextItem | null;
  basePath: string;
}

export function PrevNextNav({ prev, next, basePath }: PrevNextNavProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch gap-4 border-t border-border pt-8">
      {prev ? (
        <Link
          href={`${basePath}/${prev.slug}`}
          className="group flex-1 flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-muted group-hover:text-primary transition-colors" />
          <div className="min-w-0">
            <p className="text-xs text-muted mb-0.5">上一篇</p>
            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
              {prev.title}
            </p>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
      {next ? (
        <Link
          href={`${basePath}/${next.slug}`}
          className="group flex-1 flex items-center justify-end gap-3 rounded-xl border border-border bg-background p-4 transition-all active:scale-[0.98] sm:active:scale-100 hover:-translate-y-0.5 hover:shadow-md text-right"
        >
          <div className="min-w-0">
            <p className="text-xs text-muted mb-0.5">下一篇</p>
            <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
              {next.title}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted group-hover:text-primary transition-colors" />
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}
