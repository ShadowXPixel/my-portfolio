import { Section, SectionHeader } from './section-wrapper';
import { Card, CardContent } from './ui/card';
import { skills } from '@/lib/data';

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        title="Skills"
        description="A look at the technologies I work with."
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((skill, index) => (
          <Card
            key={index}
            className="flex transform-gpu flex-col items-center justify-center gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <skill.icon className="h-12 w-12 text-primary" />
            <p className="font-medium">{skill.name}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
