'use client';

import {
  BookOpen,
  Code,
  FlaskConical,
  Lightbulb,
  Music,
  Rocket,
  Scaling,
  RefreshCw,
  Users,
  ShieldCheck,
  Sparkles,
  Heart,
  Bolt,
} from 'lucide-react';
import { Section, SectionHeader } from './section-wrapper';
import { Card, CardContent, CardHeader } from './ui/card';

const philosophies = [
  {
    icon: <Code className="h-6 w-6" />,
    title: 'Clean Code First',
    description:
      "Writing maintainable, scalable code isn't just a practice—it's a commitment to future developers and the longevity of every project I build.",
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: 'User-Centric Design',
    description:
      'Every line of code serves a purpose: creating seamless experiences that users love and businesses depend on for growth.',
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: 'Performance Matters',
    description:
      "Speed and efficiency aren't optional. Optimized applications deliver better experiences and drive measurable business results.",
  },
  {
    icon: <Scaling className="h-6 w-6" />,
    title: 'Scalable Architecture',
    description:
      'I build for tomorrow, not just today. Designing systems that can grow and adapt without costly overhauls is a cornerstone of my approach.',
  },
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: 'Iterative Improvement',
    description:
      'The best products evolve. I embrace a cycle of building, measuring, and learning to continuously refine and enhance the user experience.',
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: 'Collaborative Ownership',
    description:
      'I thrive in team environments, taking ownership of my work while actively seeking feedback to build the best possible product together.',
  },
];

const values = [
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: 'Integrity',
    description:
      'Honest communication, transparent processes, and ethical coding practices form the foundation of every project I undertake. Trust is earned through consistent reliability.',
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: 'Excellence',
    description:
      "Good enough isn't good enough. I pursue mastery in my craft, constantly refining skills and pushing boundaries to deliver exceptional results.",
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: 'Passion',
    description:
      'I build with enthusiasm and a genuine love for the craft. This passion fuels my drive to create beautiful, functional, and memorable digital experiences.',
  },
  {
    icon: <Bolt className="h-6 w-6" />,
    title: 'Impact',
    description:
      'I focus on delivering solutions that matter. My goal is to create technology that solves real-world problems and provides measurable value to users and businesses.',
  },
];

const interests = [
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: 'Tech Reading',
    description:
      'Constantly exploring technical blogs, documentation, and industry publications to stay current with web development trends and best practices.',
  },
  {
    icon: <FlaskConical className="h-6 w-6" />,
    title: 'Side Projects',
    description:
      'Building experimental applications and contributing to open-source projects to explore new technologies and give back to the developer community.',
  },
  {
    icon: <Music className="h-6 w-6" />,
    title: 'Creative Balance',
    description:
      'Finding inspiration through music, photography, and design—creative pursuits that enhance problem-solving abilities and bring fresh perspectives to coding.',
  },
];

export function About() {
  return (
    <>
      <Section id="about">
        <SectionHeader
          title="Technical Philosophy"
          description="Core principles that guide my approach to web development and problem-solving."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {philosophies.map((item, index) => (
            <Card
              key={index}
              className="group transform-gpu border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  {item.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
      <Section id="values">
        <SectionHeader
          title="Core Values"
          description="The principles that define my work ethic and professional approach."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {values.map((item, index) => (
            <Card
              key={index}
              className="group transform-gpu border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="font-headline text-2xl font-semibold">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
      <Section id="interests">
        <SectionHeader
          title="Beyond the Code"
          description="Personal interests that fuel creativity and balance in my professional life."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {interests.map((item, index) => (
            <Card
              key={index}
              className="group transform-gpu border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
