'use client';

import { Github, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Section, SectionHeader } from './section-wrapper';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { DiscordIcon } from './icons';

const contactInfo = [
  {
    icon: <Mail className="h-6 w-6" />,
    title: 'Email',
    content: 'workwithshadow2204@gmail.com',
    href: 'mailto:workwithshadow2204@gmail.com',
    cta: 'Send an Email',
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Location',
    content: 'Patna, Bihar',
    href: '#',
    cta: 'View on Map',
  },
];

const socialCommunities = [
  {
    icon: <Github className="h-6 w-6" />,
    title: 'GitHub',
    content: '@ShadowXPixel',
    href: 'https://github.com/ShadowXPixel',
    cta: 'View Profile',
  },
  {
    icon: <DiscordIcon className="h-6 w-6" />,
    title: 'Discord',
    content: '@realmofshadow_',
    href: '#', // Discord username isn't a direct link
    cta: 'Join Community',
  },
];

export function Contact() {
  return (
    <>
      <Section id="contact">
        <SectionHeader
          title="Get In Touch"
          description="Have a project in mind or just want to say hello? I'd love to hear from you."
        />
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {contactInfo.map((item, index) => (
            <Card
              key={index}
              className="group transform-gpu border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  {item.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-headline text-lg">{item.content}</p>
                <Button asChild>
                  <Link
                    href={item.href}
                    target={item.href.startsWith('mailto') ? '_self' : '_blank'}
                  >
                    {item.cta}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="socials">
        <SectionHeader
          title="Social Communities"
          description="Join the conversation and connect with me on other platforms."
        />
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {socialCommunities.map((item, index) => (
            <Card
              key={index}
              className="group transform-gpu border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-primary/50"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  {item.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-headline text-lg">{item.content}</p>
                <Button asChild>
                  <Link href={item.href} target="_blank">
                    {item.cta}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
