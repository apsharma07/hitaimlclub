
"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-hologram');

  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/20 text-xs font-semibold text-primary mb-6 animate-pulse-slow">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Empowering Next-Gen AI Innovators
          </div>
          
          <h1 className="font-headline text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-gradient">
            Explore the Future <br /> 
            <span className="text-foreground">of AI & Machine Learning</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Join the most ambitious university community dedicated to mastering neural networks, deep learning, and collaborative AI projects. Build the intelligence of tomorrow.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground rounded-full px-8 hover:shadow-[0_0_20px_rgba(159,159,255,0.4)] transition-all h-14 text-base font-semibold">
              Join Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="glass border-white/10 rounded-full px-8 hover:bg-white/5 transition-all h-14 text-base font-semibold">
              <Play className="mr-2 w-5 h-5 fill-current" /> Learn More
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-background glass overflow-hidden">
                  <Image 
                    src={`https://picsum.photos/seed/${i+100}/48/48`} 
                    alt="User" 
                    width={48} 
                    height={48}
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-bold">500+ Members</p>
              <p className="text-xs text-muted-foreground">Collaborating across campus</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse-slow" />
          <div className="relative glass rounded-2xl border-white/10 p-4 animate-float">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={400}
                className="rounded-xl object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            {/* Overlay holographic UI elements */}
            <div className="absolute -top-6 -right-6 glass p-4 rounded-xl border-accent/30 neon-border animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <div className="w-4 h-4 bg-accent rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Projects</p>
                  <p className="text-sm font-bold">12 Active Nodes</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-10 -left-6 glass p-6 rounded-xl border-primary/30 neon-border max-w-[200px]">
              <div className="space-y-2">
                <div className="h-1 bg-primary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3" />
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Neural Syncing...</p>
                <div className="flex justify-between text-xs font-code text-primary">
                  <span>ML-CORE_v2.4</span>
                  <span>67%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
