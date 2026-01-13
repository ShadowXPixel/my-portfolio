import { Section, SectionHeader } from './section-wrapper';
import { ProjectCard } from './project-card';
import { projects } from '@/lib/data';

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        title="Projects"
        description="Here are some of the projects I've worked on."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </Section>
  );
}
