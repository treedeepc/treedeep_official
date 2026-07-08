import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';

export function CTASection() {
  return (
    <section className="bg-gradient-to-br from-teal-700 via-teal-800 to-teal-950 py-16 sm:py-20">
      <Container size="narrow">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            准备好开启AI驱动的数字化转型？
          </h2>
          <p className="mt-4 text-lg text-teal-100 max-w-xl mx-auto">
            立即联系我们，获取免费咨询和定制方案
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-teal-700 shadow-lg transition-all hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              联系我们
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="tel:131-6991-9969"
              className="inline-flex items-center justify-center gap-2 text-base font-medium text-white transition-colors hover:text-teal-100"
            >
              <Phone className="h-5 w-5" />
              131-6991-9969
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
