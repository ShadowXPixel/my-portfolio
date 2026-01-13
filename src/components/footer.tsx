import Link from 'next/link';
import { Github } from 'lucide-react';
import { Button } from './ui/button';
import { DiscordIcon } from './icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto flex h-20 max-w-5xl items-center justify-between px-4">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Ankur. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="Discord">
              <DiscordIcon className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
