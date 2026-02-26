
"use client"

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Events() {
  const eventImages = {
    intro: PlaceHolderImages.find(img => img.id === 'event-intro-ml'),
    neural: PlaceHolderImages.find(img => img.id === 'event-neural-networks'),
    hack: PlaceHolderImages.find(img => img.id === 'event-hackathon'),
  };

  const events = [
    {
      title: "Intro to Machine Learning",
      date: "Oct 24, 2024",
      time: "5:00 PM",
      location: "Innovation Hub",
      image: eventImages.intro,
      category: "Workshop",
      attendees: "120+"
    },
    {
      title: "AI Workshop: Neural Networks",
      date: "Nov 12, 2024",
      time: "4:30 PM",
      location: "Computer Lab 4",
      image: eventImages.neural,
      category: "Deep Dive",
      attendees: "85+"
    },
    {
      title: "ML Project Hackathon",
      date: "Dec 05-07, 2024",
      time: "48 Hours",
      location: "Main Hall",
      image: eventImages.hack,
      category: "Competition",
      attendees: "200+"
    }
  ];

  return (
    <section id="events" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Don't miss out on our latest workshops, tech talks, and hackathons. All skill levels are welcome to participate and learn.
            </p>
          </div>
          <Button variant="link" className="text-primary hover:text-accent p-0 flex items-center gap-2 group">
            View Academic Calendar <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <Card key={i} className="glass border-white/5 overflow-hidden group hover:neon-border transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                {event.image && (
                  <Image 
                    src={event.image.imageUrl}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint={event.image.imageHint}
                  />
                )}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/20 text-primary border-primary/30 backdrop-blur-md px-3 py-1">
                    {event.category}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{event.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{event.attendees} Registered</span>
                  </div>
                </div>

                <Button className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground border-white/10 transition-all rounded-xl">
                  Get Free Ticket
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
