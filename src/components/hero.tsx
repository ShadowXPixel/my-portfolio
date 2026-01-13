'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Section } from './section-wrapper';
import { Button } from './ui/button';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Mail,
  MoveUpRight,
  Star,
  Users,
} from 'lucide-react';

export function Hero() {
  return (
    <Section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden text-center"
    >
      {/* Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 grid place-items-center"
      >
        <div className="absolute h-[600px] w-[600px] bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.1),transparent_40%)]" />
        <div className="absolute h-[500px] w-[500px] animate-pulse bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.05),transparent_60%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="z-10"
      >
        <Badge
          variant="outline"
          className="mb-6 border-primary/30 bg-primary/10 text-primary"
        >
          <span className="relative mr-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          Available for new projects
        </Badge>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="z-10 space-y-6"
      >
        <div className="space-y-2">
          <h1 className="bg-gradient-to-br from-foreground to-primary bg-clip-text font-headline text-5xl font-bold tracking-tighter text-transparent sm:text-7xl md:text-8xl">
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
            <Link href="/about">
              About Me <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              Contact <Mail />
            </Link>
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
