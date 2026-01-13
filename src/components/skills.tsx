import { Section, SectionHeader } from './section-wrapper';
import { Card } from './ui/card';
import { skills } from '@/lib/data';

export function Skills() {
  return (
    <Section id="skills" className="relative overflow-hidden">
      <SectionHeader
        title="Technologies"
        description="I work with a modern tech stack to build fast, scalable, and robust web applications."
      />
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -left-48 -top-48 z-0 h-[400px] w-[600px] scale-150 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1),transparent_40%)] opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute -right-48 -bottom-48 z-0 h-[400px] w-[600px] scale-150 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.1),transparent_50%)] opacity-50"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 [perspective:1000px]">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="group relative flex flex-col items-center justify-center gap-4 rounded-xl border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:!opacity-100 hover:[transform:rotateY(0deg)_rotateX(0deg)] hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50 [transform-style:preserve-3d] group-hover:opacity-50"
              style={{
                transform: `rotateY(${(index % 4) * 5 - 10}deg) rotateX(${
                  Math.floor(index / 4) * 5 - 5
                }deg) translateZ(-10px)`,
              }}
            >
              <div className="absolute inset-0 z-[-1] rounded-xl bg-card/80 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="duration-300 [transform:translateZ(40px)] group-hover:[transform:translateZ(60px)]">
                <skill.icon className="h-16 w-16 text-primary drop-shadow-lg" />
              </div>
              <p className="font-headline text-lg font-medium [transform:translateZ(20px)]">
                {skill.name}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
