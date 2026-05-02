import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";

const stats = [
  { value: 50, suffix: "+", label: "Projects shipped", color: "text-primary" },
  { value: 30, suffix: "+", label: "Happy clients", color: "text-brand-red" },
  { value: 8, suffix: "+", label: "Tech stacks mastered", color: "text-brand-green" },
  { value: 99, suffix: "%", label: "Uptime delivered", color: "text-primary" },
];

export const Stats = () => (
  <section className="relative py-16 lg:py-20 border-y border-border bg-surface-muted/40">
    <div className="container grid grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 100} className="text-center">
          <div className={`font-display text-5xl md:text-6xl font-bold tracking-tighter ${s.color}`}>
            <CountUp to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {s.label}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
