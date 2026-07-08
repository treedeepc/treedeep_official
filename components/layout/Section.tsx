import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  title?: string;
  description?: string;
  align?: 'left' | 'center';
  size?: 'default' | 'sm' | 'lg';
}

export function Section({ children, className, id, title, description, align = 'center', size = 'default' }: SectionProps) {
  const sizeClasses = {
    sm: 'py-12 sm:py-16',
    default: 'py-16 sm:py-20',
    lg: 'py-14 sm:py-20 lg:py-28',
  };

  return (
    <section id={id} className={cn(sizeClasses[size], className)}>
      <Container>
        {(title || description) && (
          <div className={cn('mb-12', align === 'center' && 'text-center')}>
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
