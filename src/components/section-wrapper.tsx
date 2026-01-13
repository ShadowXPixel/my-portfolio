import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'container mx-auto w-full max-w-5xl px-4 py-16 md:py-24',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12 flex flex-col items-center text-center',
        className
      )}
    >
      <h2 className="font-headline text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
