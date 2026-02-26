
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Events } from '@/components/events';
import { CTA } from '@/components/cta';
import { AdminAITool } from '@/components/admin-ai-tool';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="relative bg-background selection:bg-primary/30">
      <Navbar />
      <Hero />
      <About />
      <CTA />
      <Events />
      <AdminAITool />
      <Footer />
      <Toaster />
      
      {/* Global Background Visual Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 right-0 h-screen bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>
    </main>
  );
}
