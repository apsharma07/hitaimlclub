
"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Cpu } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 glass rounded-lg group-hover:neon-border transition-all">
            <Cpu className="w-6 h-6 text-primary group-hover:text-accent" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-gradient">AI/ML Nexus</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Home', 'About', 'Events', 'Join Us', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-muted-foreground hover:text-primary transition-colors hover:neon-glow"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="hidden sm:inline-flex border-primary/20 hover:bg-primary/10 hover:border-primary transition-all">
            Login
          </Button>
          <Button className="bg-primary text-primary-foreground rounded-full px-6 hover:shadow-[0_0_20px_rgba(159,159,255,0.4)] transition-all">
            Join Now
          </Button>
        </div>
      </div>
    </nav>
  );
}
