import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center">
      <Container>
        <div className="mx-auto max-w-md text-center">
          <div className="text-8xl font-bold text-primary/20">404</div>
          <h1 className="mt-4 text-2xl font-bold text-foreground">页面未找到</h1>
          <p className="mt-2 text-muted">
            抱歉，您访问的页面不存在或已被移动。
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              <Home className="h-4 w-4" />
              返回首页
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              <ArrowLeft className="h-4 w-4" />
              浏览博客
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
