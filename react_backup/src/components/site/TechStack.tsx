import { Reveal } from "./Reveal";

const groups = [
  { title: "Frontend", color: "text-primary", items: ["React", "Vue", "Nuxt", "HTML / CSS", "Tailwind"] },
  { title: "Backend", color: "text-brand-red", items: ["Node.js", "Python", "PHP", "Java"] },
  { title: "Database", color: "text-brand-green", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { title: "Payments", color: "text-primary", items: ["Razorpay", "Stripe", "PayPal", "UPI"] },
  { title: "Growth", color: "text-brand-red", items: ["Meta Ads", "WhatsApp Business", "Google Ads", "SEO"] },
  { title: "Infrastructure", color: "text-brand-green", items: ["AWS", "DigitalOcean", "Cloudflare", "Docker"] },
];

export const TechStack = () => {
  return (
    <section id="tech" className="relative py-20 lg:py-28 bg-surface">
      <div className="container">
        <Reveal className="max-w-2xl mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            // 06 — Tech Stack
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            A toolkit chosen for <span className="text-primary">longevity</span>.
          </h2>
          <p className="text-lg text-muted-foreground">
            We pick proven technologies — no fads, no lock-in. Your stack stays
            maintainable long after launch.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 90} variant="up">
              <div className="rounded-lg border border-border bg-card p-6 shadow-soft hover-lift h-full">
                <div className="flex items-center justify-between mb-5">
                  <h3 className={`font-display text-lg font-semibold tracking-tight ${g.color}`}>
                    {g.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="px-2.5 py-1 text-xs font-mono rounded border border-border bg-background text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
