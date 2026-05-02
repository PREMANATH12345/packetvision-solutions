import { Reveal } from "./Reveal";
import { Zap, Shield, Headphones, Wallet, Sparkles, Cpu } from "lucide-react";

const items = [
  { icon: Zap, title: "Built for speed", desc: "Sub-second load times, modern frameworks, and ruthless performance budgets." },
  { icon: Shield, title: "Secure by default", desc: "Best-practice auth, RLS, encrypted secrets, and zero shady dependencies." },
  { icon: Headphones, title: "Direct support", desc: "Talk to the engineers who built your product — no ticket queues." },
  { icon: Wallet, title: "Transparent pricing", desc: "Fixed-scope quotes or monthly retainers. No surprise invoices." },
  { icon: Sparkles, title: "Pixel-perfect UI", desc: "Custom design systems — your brand looks great on every screen size." },
  { icon: Cpu, title: "Scales with you", desc: "From MVPs to high-traffic platforms with proper CI/CD and observability." },
];

export const WhyUs = () => (
  <section className="relative py-20 lg:py-28 bg-surface">
    <div className="container">
      <Reveal className="max-w-2xl mb-14">
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
          // 03 — Why PacketVision
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          The little things that <span className="text-brand-red">change everything</span>.
        </h2>
        <p className="text-lg text-muted-foreground">
          We're a small studio on purpose. That's how we keep quality high and
          response times short.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <Reveal key={it.title} delay={i * 90} variant="scale">
              <div className="group relative rounded-lg border border-border bg-card p-6 h-full overflow-hidden hover-lift">
                <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="size-11 rounded-md bg-secondary text-primary grid place-items-center mb-5 transition-transform group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight mb-2">{it.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
