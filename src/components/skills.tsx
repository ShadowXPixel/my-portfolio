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
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 [perspective:2000px]">
        {skills.map((skill, index) => (
          <Card
            key={index}
            className="group flex flex-col items-center justify-center gap-4 p-6 transition-all duration-300 hover:shadow-lg [transform-style:preserve-3d] hover:[transform:rotateY(15deg)_rotateX(5deg)]"
          >
            <div className='duration-300 [transform:translateZ(40px)] group-hover:[transform:translateZ(60px)]'>
              <skill.icon className="h-12 w-12 text-primary" />
            </div>
            <p className="font-medium [transform:translateZ(20px)]">{skill.name}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
