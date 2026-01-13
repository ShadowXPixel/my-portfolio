'use client';

import {
  Code,
  Lightbulb,
  Rocket,
  Scaling,
  RefreshCw,
  Users,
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

export function About() {
  return (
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
  );
}
