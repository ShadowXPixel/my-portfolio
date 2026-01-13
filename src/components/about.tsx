import { Section, SectionHeader } from './section-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Briefcase, GraduationCap, Lightbulb } from 'lucide-react';

export function About() {
  return (
    <Section id="about">
      <SectionHeader
        title="About Me"
        description="A student and developer passionate about building for the modern web."
      />

      <div className="grid gap-8 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Bio</CardTitle>
            <Briefcase className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              As a dedicated web developer, I specialize in creating dynamic,
              high-performance applications. My focus is on writing clean,
              efficient code and building user-friendly interfaces with a keen
              eye for design.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">
              Education & Learning
            </CardTitle>
            <GraduationCap className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Continuously learning and adapting to new technologies. Currently
              deepening my expertise in the Next.js ecosystem and exploring
              advanced concepts in front-end architecture and performance
              optimization.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Philosophy</CardTitle>
            <Lightbulb className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              I believe in the power of technology to solve real-world problems.
              My goal is to build applications that are not only functional but
              also provide a seamless and enjoyable experience for every user.
            </p>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
