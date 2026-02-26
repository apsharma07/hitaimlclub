
"use client"

import React from 'react';
import Link from 'next/link';
import { Cpu, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 relative bg-background/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="p-1.5 glass rounded-lg">
                <Cpu className="w-5 h-5 text-primary" />
              </div>
              <span className="font-headline text-lg font-bold text-gradient">AI/ML Nexus</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              The premier student community for AI, Deep Learning, and Robotics. Building the future of intelligence together.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#events" className="text-muted-foreground hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="#join-us" className="text-muted-foreground hover:text-primary transition-colors">Membership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Compute Cluster</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Learning Hub</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Open Source</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Faculty Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Stay Connected</h4>
            <p className="text-sm text-muted-foreground mb-4">Get the latest AI breakthroughs delivered to your inbox.</p>
            <div className="flex gap-2">
              <div className="flex-1 glass px-4 py-2 rounded-xl border-white/10 text-sm">
                email@university.edu
              </div>
              <button className="p-2 bg-primary text-primary-foreground rounded-xl">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 AI/ML Nexus University Chapter. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Code of Conduct</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
