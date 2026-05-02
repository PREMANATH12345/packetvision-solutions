import { Reveal } from "./Reveal";
import { Lightbulb, PenTool, Code2, Rocket, LineChart } from "lucide-react";

const steps = [
  { icon: Lightbulb, title: "Discover", desc: "We listen, scope your goals, and map out the smallest version that proves value.", tag: "Week 1" },
  { icon: PenTool, title: "Design", desc: "Wireframes and high-fidelity UI built around your brand and your customers.", tag: "Week 1–2" },
  { icon: Code2, title: "Build", desc: "Clean, tested code shipped in weekly previews — you see progress every Friday.", tag: "Week 2–6" },
  { icon: Rocket, title: "Launch", desc: "Domains, SSL, performance audits, analytics, and a smooth go-live.", tag: "Week 6+" },
  { icon: LineChart, title: "Grow", desc: "Meta ads, WhatsApp automation, SEO and continuous improvements.", tag: "Ongoing" },
];

export const Process = () => (
  <section className="relative py-20 lg:py-28">
    <div className="container">
      <Reveal className="max-w-2xl mb-14">
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
          // 02 — How we work
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          A calm, predictable <span className="text-shimmer">delivery process</span>.
        </h2>
        <p className="text-lg text-muted-foreground">
          No black boxes. You always know what's being built, what's next, and
          why — from kickoff to launch and beyond.
        </p>
      </Reveal>

      <div className="relative">
        {/* connecting line */}
        <div className="hidden lg:block absolute left-0 right-0 top-9 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 110} variant="up">
                <div className="relative rounded-lg border border-border bg-card p-6 hover-lift h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="size-10 rounded-md bg-secondary text-primary grid place-items-center">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight mb-1.5">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-brand-green border border-brand-green/30 bg-brand-green/5 px-2 py-1 rounded">
                    {s.tag}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);
