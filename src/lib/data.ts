import type { LucideIcon } from 'lucide-react';
import { Github, Link as LinkIcon, Code, Star, CheckCircle2 } from 'lucide-react';
import {
  NextJsIcon,
  TailwindCssIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  HtmlIcon,
  CssIcon,
  GitIcon,
} from '@/components/icons';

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

export type Project = {
  title: string;
  description: string;
  tech: Skill[];
  image: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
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
      { name: 'Next.js', icon: NextJsIcon },
      { name: 'TypeScript', icon: TypeScriptIcon },
      { name: 'Tailwind CSS', icon: TailwindCssIcon },
    ],
    image: {
      id: 'project-1',
      description: 'A screenshot of a modern web application dashboard.',
      imageUrl: 'https://picsum.photos/seed/p1/600/400',
      imageHint: 'web app',
    },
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
      { name: 'TypeScript', icon: TypeScriptIcon },
      { name: 'HTML', icon: HtmlIcon },
      { name: 'CSS', icon: CssIcon },
    ],
    image: {
      id: 'project-2',
      description: 'A screenshot of an e-commerce website product page.',
      imageUrl: 'https://picsum.photos/seed/p2/600/400',
      imageHint: 'ecommerce site',
    },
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
      { name: 'Next.js', icon: NextJsIcon },
      { name: 'JavaScript', icon: JavaScriptIcon },
      { name: 'Tailwind CSS', icon: TailwindCssIcon },
    ],
    image: {
      id: 'project-3',
      description: 'A screenshot of a mobile-responsive blog layout.',
      imageUrl: 'https://picsum.photos/seed/p3/600/400',
      imageHint: 'blog layout',
    },
    links: [
      { name: 'GitHub', url: '#', icon: Github },
      { name: 'Live', url: '#', icon: LinkIcon },
    ],
  },
];
