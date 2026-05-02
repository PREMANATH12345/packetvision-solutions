import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import logo from "@/assets/packetvision-logo.png";

const stacks = ["React", "Vue", "Nuxt", "Node.js", "Python", "PHP", "Java"];

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-radial)" }} />

      <div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-20 lg:py-28">
        <div className="lg:col-span-7 flex flex-col gap-8 animate-fade-up">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-background/70 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60 animate-ping-soft" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-green" />
            </span>
            Now Onboarding Q3 Projects
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter text-balance">
            Develop Today<span className="text-primary">.</span>
            <br />
            Deploy Tomorrow<span className="text-brand-red">.</span>
            <br />
            Grow Beyond<span className="text-brand-green">.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-[58ch] leading-relaxed">
            PacketVision engineers websites, mobile & desktop apps, e-commerce
            platforms, and growth automation — built on a battle-tested
            full-stack toolkit and shipped on resilient cloud infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild variant="hero" size="lg">
              <a href="#contact" className="group">
                Start a Project
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button asChild variant="outlineBrand" size="lg">
              <a href="#services">Explore Services</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            {["Razorpay & Stripe ready", "Adaptive on every device", "End-to-end delivery"].map((f) => (
              <div key={f} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-brand-green" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right console card */}
        <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="relative">
            {/* glow */}
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-tr from-primary/20 via-brand-red/10 to-brand-green/20 blur-2xl" />

            <div className="relative bg-card border border-border rounded-lg shadow-elegant overflow-hidden">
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
                <div className="flex items-center justify-center pb-2">
                  <img src={logo} alt="PacketVision" className="h-20 w-20 object-contain animate-float" />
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
                      <span className={`size-1.5 rounded-full ${row.color}`} />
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

      {/* tech ticker */}
      <div className="border-y border-border bg-surface-muted/60">
        <div className="container flex items-center gap-6 overflow-x-auto py-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          <span className="text-foreground font-semibold shrink-0">Tech we ship with</span>
          {stacks.map((s) => (
            <span key={s} className="shrink-0">// {s}</span>
          ))}
        </div>
      </div>
    </section>
  );
};
