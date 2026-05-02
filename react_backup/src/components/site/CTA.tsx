import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTA = () => (
  <section className="relative py-20 lg:py-28 overflow-hidden">
    {/* aurora */}
    <div className="absolute -top-20 left-1/4 size-96 rounded-full bg-primary/40 aurora animate-blob" />
    <div className="absolute -bottom-20 right-1/4 size-96 rounded-full bg-brand-red/30 aurora animate-blob" style={{ animationDelay: "3s" }} />
    <div className="absolute top-1/3 right-1/3 size-72 rounded-full bg-brand-green/30 aurora animate-blob" style={{ animationDelay: "6s" }} />

    <div className="container relative">
      <Reveal variant="scale">
        <div className="relative mx-auto max-w-4xl rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-10 md:p-16 text-center shadow-elegant overflow-hidden">
          <div className="absolute inset-0 grid-blueprint opacity-30 pointer-events-none" />
          <div className="relative">
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
              // Ready when you are
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-5">
              Let's build something <span className="text-shimmer">unforgettable</span>.
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              Tell us about your project and we'll send back a roadmap, timeline,
              and quote within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild variant="hero" size="xl">
                <a href="#contact" className="group">
                  Start a Project
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="outlineBrand" size="xl">
                <a href="#services">See Services</a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
