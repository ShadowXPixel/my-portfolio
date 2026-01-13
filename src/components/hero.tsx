import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Section } from './section-wrapper';

export function Hero() {
  return (
    <Section
      id="hero"
      className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center text-center"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl">
            Ankur
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            Web Developer | Next.js | Tailwind | TypeScript
          </p>
        </div>
        <p className="mx-auto max-w-xl text-balance text-lg text-muted-foreground md:text-xl">
          Crafting high-performance web experiences with modern, scalable, and
          user-centric solutions.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="#projects">View Projects</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#contact">Contact Me</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
