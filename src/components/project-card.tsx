import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function ProjectCard({
  title,
  description,
  tech,
  image,
  links,
}: Project) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardHeader>
        <div className="aspect-video overflow-hidden rounded-lg border">
          <Image
            src={image.imageUrl}
            alt={title}
            width={600}
            height={400}
            className="h-full w-full object-cover"
            data-ai-hint={image.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
        <p className="text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((skill, index) => (
            <Badge key={index} variant="secondary">
              {skill.name}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center gap-4">
          {links.map((link, index) => (
            <Button
              key={index}
              variant={link.name === 'GitHub' ? 'secondary' : 'default'}
              asChild
              className="w-full"
            >
              <Link href={link.url} target="_blank" rel="noopener noreferrer">
                <link.icon className="mr-2 h-4 w-4" />
                {link.name}
              </Link>
            </Button>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
