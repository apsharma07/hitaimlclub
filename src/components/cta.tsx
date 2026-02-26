
"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section id="join-us" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center relative border-primary/20">
        {/* Animated Background Nodes */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-2 h-2 bg-primary rounded-full animate-ping" />
          <div className="absolute bottom-20 right-40 w-3 h-3 bg-accent rounded-full animate-ping" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse" />
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
             <path d="M0,100 Q250,50 500,100 T1000,100" fill="none" stroke="rgba(159,159,255,0.1)" strokeWidth="1" />
             <path d="M0,150 Q250,100 500,150 T1000,150" fill="none" stroke="rgba(175,239,247,0.1)" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 mb-8 border border-primary/20">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="font-headline text-4xl md:text-6xl font-bold mb-6 text-gradient">
            Join AI/ML Nexus Today!
          </h2>
          
          <p className="text-muted-foreground text-lg md:text-xl mb-10 leading-relaxed">
            Ready to dive into the neural network revolution? Sign up to receive our weekly newsletter, project updates, and exclusive access to our compute resources.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground rounded-full px-12 hover:shadow-[0_0_30px_rgba(159,159,255,0.5)] transition-all h-14 text-base font-bold w-full sm:w-auto">
              Register Membership <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="glass border-white/10 rounded-full px-10 hover:bg-white/5 transition-all h-14 text-base font-bold w-full sm:w-auto">
              <Globe className="mr-2 w-5 h-5" /> Our Discord
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-muted-foreground flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Join 120+ active students online now
          </p>
        </div>
      </div>
    </section>
  );
}
