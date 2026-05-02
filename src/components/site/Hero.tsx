import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import logo from "@/assets/packetvision-logo.png";

const stacks = ["React", "Vue", "Nuxt", "Node.js", "Python", "PHP", "Java", "MongoDB", "PostgreSQL", "AWS", "Razorpay", "Stripe"];

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* layered backgrounds */}
      <div className="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-radial)" }} />
      <div className="absolute -top-32 -left-32 size-[28rem] rounded-full bg-primary/30 aurora animate-blob" />
      <div className="absolute -top-10 right-0 size-[22rem] rounded-full bg-brand-red/20 aurora animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-brand-green/20 aurora animate-blob" style={{ animationDelay: "8s" }} />

      <div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-20 lg:py-28">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-background/70 backdrop-blur px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-primary animate-fade-in">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60 animate-ping-soft" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-green" />
            </span>
            Now Onboarding Q3 Projects
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter text-balance animate-fade-in" style={{ animationDelay: "100ms" }}>
            Develop Today<span className="text-primary">.</span>
            <br />
            Deploy Tomorrow<span className="text-brand-red">.</span>
            <br />
            <span className="text-shimmer">Grow Beyond.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-[58ch] leading-relaxed animate-fade-in" style={{ animationDelay: "220ms" }}>
            PacketVision engineers websites, mobile & desktop apps, e-commerce
            platforms, and growth automation — built on a battle-tested
            full-stack toolkit and shipped on resilient cloud infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-fade-in" style={{ animationDelay: "320ms" }}>
            <Button asChild variant="hero" size="lg">
              <a href="#contact" className="group">
                Start a Project
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild variant="outlineBrand" size="lg">
              <a href="#services">Explore Services</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "420ms" }}>
            {["Razorpay & Stripe ready", "Adaptive on every device", "End-to-end delivery"].map((f) => (
              <div key={f} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-brand-green" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* console card */}
        <div className="lg:col-span-5 relative animate-scale-in" style={{ animationDelay: "200ms" }}>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-tr from-primary/30 via-brand-red/20 to-brand-green/30 blur-2xl animate-blob" />

            <div className="relative bg-card border border-border rounded-lg shadow-elegant overflow-hidden hover-lift">
              <div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-brand-red" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-brand-green" />
                </div>
                <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                  packetvision.deploy
                </span>
              </div>

              <div className="p-6 flex flex-col gap-5 font-mono text-xs">
                <div className="flex items-center justify-center pb-2 relative">
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="size-32 rounded-full border border-dashed border-primary/30 animate-spin-slow" />
                  </div>
                  <img src={logo} alt="PacketVision" className="relative h-20 w-20 object-contain animate-float" />
                </div>

                {[
                  { label: "Frontend", value: "React · Vue · Nuxt", color: "bg-primary" },
                  { label: "Backend", value: "Node · Python · PHP · Java", color: "bg-brand-red" },
                  { label: "Payments", value: "Razorpay · Stripe", color: "bg-brand-green" },
                  { label: "Growth", value: "Meta Ads · WhatsApp API", color: "bg-primary" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between border-b border-border/60 pb-3 last:border-0 last:pb-0">
                    <span className="text-muted-foreground">{row.label}</span>
                    <div className="flex items-center gap-2">
                      <span className={`size-1.5 rounded-full ${row.color} animate-pulse`} />
                      <span className="text-foreground">{row.value}</span>
                    </div>
                  </div>
                ))}

                <div className="pt-1">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                    <span>Build pipeline</span>
                    <span className="text-primary font-semibold">98%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-red via-primary to-brand-green" style={{ width: "98%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* infinite marquee tech ticker */}
      <div className="border-y border-border bg-surface-muted/60 overflow-hidden">
        <div className="flex w-max animate-marquee py-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {[...stacks, ...stacks].map((s, i) => (
            <span key={i} className="flex items-center gap-6 px-6 shrink-0">
              <span className="size-1 rounded-full bg-primary" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
