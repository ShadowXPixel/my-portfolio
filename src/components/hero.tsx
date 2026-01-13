'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Section } from './section-wrapper';
import { Button } from './ui/button';
import Link from 'next/link';
import {
  ArrowRight,
  Code,
  Mail,
  User,
  Star,
  Sparkles,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';

export function Hero() {
  return (
    <Section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col-reverse items-center justify-center overflow-hidden text-center md:flex-row md:text-left"
    >
      {/* Left Column */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 w-full max-w-lg"
      >
        <Badge
          variant="outline"
          className="mb-6 border-green-400/30 bg-green-900/30 text-green-400"
        >
          <span className="relative mr-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400/70 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400"></span>
          </span>
          Available for Projects
        </Badge>
        <h1 className="mb-4 font-headline text-5xl font-bold tracking-tight md:text-7xl">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Ankur
          </span>
        </h1>
        <h2 className="mb-6 font-headline text-3xl font-medium text-gray-300 md:text-4xl">
          Web Innovator
          <span className="ml-2 inline-block h-8 w-1 animate-pulse bg-blue-500"></span>
        </h2>
        <p className="mb-8 max-w-md text-lg text-gray-400">
          I don't just write code—I craft digital experiences that solve real
          problems. With a builder mindset and modern tech stack, I transform
          ideas into powerful web solutions.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/contact">
              Start Your Project <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">
              Learn More <ChevronDown />
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Right Column */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-0 mb-12 flex h-[400px] w-[400px] items-center justify-center md:mb-0"
      >
        {/* Background Gradient Orb */}
        <div className="absolute h-full w-full rounded-full bg-blue-500/10 blur-3xl"></div>

        {/* Circular Path */}
        <div className="absolute h-[300px] w-[300px] animate-spin-slow rounded-full border-2 border-dashed border-blue-500/50"></div>

        {/* Central Icon */}
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-background shadow-2xl">
          <User className="h-16 w-16 text-primary" />
        </div>

        {/* Floating Cards */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute left-0 top-16"
        >
          <Badge
            className="flex items-center gap-2 rounded-lg border-primary/20 bg-background/80 p-3 shadow-lg"
          >
            <CheckCircle2 className="h-5 w-5 text-blue-400" />
            <div>
              <p className="font-bold">50+ Projects</p>
              <p className="text-xs text-muted-foreground">Delivered</p>
            </div>
          </Badge>
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute -right-8 bottom-16"
        >
          <Badge
            className="flex items-center gap-2 rounded-lg border-green-400/20 bg-background/80 p-3 shadow-lg"
          >
            <Star className="h-5 w-5 text-green-400" />
            <div>
              <p className="font-bold">5.0 Rating</p>
              <p className="text-xs text-muted-foreground">Client Satisfaction</p>
            </div>
          </Badge>
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className="absolute right-0 top-8"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 shadow-lg">
            <Code className="h-6 w-6 text-green-400" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4.5,
            ease: 'easeInOut',
            delay: 1.5,
          }}
          className="absolute -left-4 bottom-12"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20 shadow-lg">
            <Sparkles className="h-6 w-6 text-purple-400" />
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
