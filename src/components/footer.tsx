import Link from 'next/link';
import { Github, Code, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { DiscordIcon } from './icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-background/80">
      <div className="container mx-auto flex h-20 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://github.com/ShadowXPixel" aria-label="GitHub" target="_blank">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="Discord" target="_blank">
              <DiscordIcon className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/contact" aria-label="Mail">
              <Mail className="h-5 w-5" />
            </Link>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Ankur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
