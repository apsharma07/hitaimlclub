
"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { adminEventContentGenerator, type AdminEventContentGeneratorOutput } from '@/ai/flows/admin-event-content-generator';
import { Sparkles, Loader2, Copy, Check, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function AdminAITool() {
  const [eventName, setEventName] = useState('');
  const [eventDetails, setEventDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdminEventContentGeneratorOutput | null>(null);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!eventName || !eventDetails) {
      toast({
        title: "Incomplete details",
        description: "Please provide both event name and basic overview.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const output = await adminEventContentGenerator({ eventName, eventDetails });
      setResult(output);
    } catch (error) {
      toast({
        title: "Generation failed",
        description: "We couldn't reach the AI nexus. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Copied!",
      description: "Content copied to your clipboard system."
    });
  };

  return (
    <section id="admin-tool" className="py-24 bg-black/40 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold mb-4">
            <Sparkles className="w-3 h-3" /> Internal Tools
          </div>
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">AI Content Assistant</h2>
          <p className="text-muted-foreground">Admin only: Generate futuristic copy for your next club event.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="glass border-white/5 h-fit">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Send className="w-4 h-4 text-primary" /> Input Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Event Name / Topic</label>
                <Input 
                  placeholder="e.g. LLM Workshop" 
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Overview / Details</label>
                <Textarea 
                  placeholder="e.g. A hands-on session focusing on training local models with LoRA adapters..." 
                  value={eventDetails}
                  onChange={(e) => setEventDetails(e.target.value)}
                  className="bg-white/5 border-white/10 min-h-[120px]"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleGenerate} 
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:shadow-[0_0_20px_rgba(159,159,255,0.4)]"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                Sync with AI Nexus
              </Button>
            </CardFooter>
          </Card>

          <Card className={`glass border-white/5 transition-opacity duration-500 ${result ? 'opacity-100' : 'opacity-40'}`}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Generated Content</CardTitle>
              {result && (
                <Button variant="ghost" size="icon" onClick={() => copyToClipboard(`${result.headline}\n\n${result.description}`)}>
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {!result ? (
                <div className="h-[200px] flex items-center justify-center text-muted-foreground italic text-center">
                  Awaiting generation parameters... <br />Input details on the left to begin.
                </div>
              ) : (
                <>
                  <div>
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Futuristic Headline</h4>
                    <p className="text-lg font-headline font-bold text-gradient leading-tight">{result.headline}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Club Description</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">"{result.description}"</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
