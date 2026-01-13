import type { LucideIcon } from 'lucide-react';
import { Github, Link as LinkIcon } from 'lucide-react';
import {
  NextJsIcon,
  TailwindCssIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  HtmlIcon,
  CssIcon,
  GitIcon,
} from '@/components/icons';
import { type ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Skill = {
  name: string;
  icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
};

export const skills: Skill[] = [
  { name: 'Next.js', icon: NextJsIcon },
  { name: 'TypeScript', icon: TypeScriptIcon },
  { name: 'JavaScript', icon: JavaScriptIcon },
  { name: 'Tailwind CSS', icon: TailwindCssIcon },
  { name: 'HTML', icon: HtmlIcon },
  { name: 'CSS', icon: CssIcon },
  { name: 'Git', icon: GitIcon },
  { name: 'GitHub', icon: Github },
];

const findImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return image;
};

export type Project = {
  title: string;
  description: string;
  tech: Skill[];
  image: ImagePlaceholder;
  links: {
    name: string;
    url: string;
    icon: LucideIcon;
  }[];
};

export const projects: Project[] = [
  {
    title: 'Project Alpha',
    description:
      'A full-stack web application that allows users to manage their tasks and projects efficiently. Built with a modern tech stack for optimal performance and user experience.',
    tech: [
      skills[0], // Next.js
      skills[1], // TypeScript
      skills[3], // Tailwind
    ],
    image: findImage('project-1'),
    links: [
      { name: 'GitHub', url: '#', icon: Github },
      { name: 'Live', url: '#', icon: LinkIcon },
    ],
  },
  {
    title: 'Project Beta',
    description:
      'An e-commerce platform with a clean design and intuitive navigation. Features product listings, a shopping cart, and a secure checkout process.',
    tech: [
      skills[1], // TypeScript
      skills[4], // HTML
      skills[5], // CSS
    ],
    image: findImage('project-2'),
    links: [
      { name: 'GitHub', url: '#', icon: Github },
      { name: 'Live', url: '#', icon: LinkIcon },
    ],
  },
  {
    title: 'Project Gamma',
    description:
      'A responsive blog website that focuses on readability and performance. Includes a CMS for easy content management and a comment section for user engagement.',
    tech: [
      skills[0], // Next.js
      skills[2], // JavaScript
      skills[3], // Tailwind
    ],
    image: findImage('project-3'),
    links: [
      { name: 'GitHub', url: '#', icon: Github },
      { name: 'Live', url: '#', icon: LinkIcon },
    ],
  },
];
