
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Brain, Zap, Users, Code } from 'lucide-react';

export function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-robot-arm');

  const features = [
    { icon: <Brain className="w-6 h-6" />, title: "Learning Paths", desc: "Structured curriculums from beginner to advanced AI research." },
    { icon: <Users className="w-6 h-6" />, title: "Collaboration", desc: "Connect with like-minded students and faculty mentors." },
    { icon: <Code className="w-6 h-6" />, title: "Open Source", desc: "Contribute to real-world AI projects and community toolkits." },
    { icon: <Zap className="w-6 h-6" />, title: "Tech Sprints", desc: "Fast-paced hackathons and weekend project challenges." }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute -inset-4 bg-accent/5 blur-2xl rounded-3xl" />
            <div className="relative glass rounded-3xl border-white/5 overflow-hidden p-2 group">
               {aboutImage && (
                <Image 
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={800}
                  height={600}
                  className="rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border-white/10 backdrop-blur-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Human-AI Interface</h4>
                    <p className="text-sm text-muted-foreground">Pioneering the next stage of human-machine interaction at AI/ML Nexus.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="mb-8">
              <span className="text-primary font-code tracking-[0.2em] text-sm uppercase mb-4 block">System Identification</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Redefining Innovation in Higher Education</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                AI/ML Nexus isn't just a club—it's a launchpad. We provide students with the resources, hardware, and community support needed to turn theoretical concepts into deployed models.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="group p-4 rounded-2xl hover:bg-white/5 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
