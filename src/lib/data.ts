import type { LucideIcon } from 'lucide-react';
import { Github } from 'lucide-react';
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
