import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Base URL path, e.g. "/blog" or "/cases" */
  basePath: string;
  /** Optional hash anchor, e.g. "#history" */
  hash?: string;
  /** Query param name for page, default "page" */
  pageParam?: string;
  /** Custom URL builder, overrides basePath/hash/pageParam */
  buildUrl?: (page: number) => string;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  hash = '',
  pageParam = 'page',
  buildUrl: customBuildUrl,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getUrl = (page: number) => {
    if (customBuildUrl) return customBuildUrl(page);
    return `${basePath}?${pageParam}=${page}${hash}`;
  };

  // Generate page numbers to show
  const pages: (number | '...')[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  return (
    <div className="mt-10 flex items-center justify-center gap-1.5">
      {/* Previous */}
      {currentPage > 1 ? (
        <Link
          href={getUrl(currentPage - 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-muted hover:bg-surface transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          上一页
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-muted/40 cursor-not-allowed">
          <ChevronLeft className="h-3.5 w-3.5" />
          上一页
        </span>
      )}

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} className="px-2 text-muted">...</span>
        ) : page === currentPage ? (
          <span
            key={page}
            className="h-9 w-9 rounded-lg bg-primary text-sm font-medium text-white flex items-center justify-center"
          >
            {page}
          </span>
        ) : (
          <Link
            key={page}
            href={getUrl(page)}
            className="h-9 w-9 rounded-lg border border-border text-sm text-muted hover:bg-surface transition-colors flex items-center justify-center"
          >
            {page}
          </Link>
        ),
      )}

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={getUrl(currentPage + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-muted hover:bg-surface transition-colors"
        >
          下一页
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm text-muted/40 cursor-not-allowed">
          下一页
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}
