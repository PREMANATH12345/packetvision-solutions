import { Reveal } from "./Reveal";
import { Star } from "lucide-react";

const reviews = [
  {
    quote: "PacketVision rebuilt our store with Razorpay in under three weeks. Our checkout conversions jumped 38% the same month.",
    name: "Arjun R.",
    role: "Founder, Coastline Apparel",
    initials: "AR",
    accent: "from-primary to-primary-glow",
  },
  {
    quote: "They handled the website, the WhatsApp Business setup, and our Meta ads — all in one go. We finally have one team that just gets it.",
    name: "Divya M.",
    role: "Marketing Lead, Velora Beauty",
    initials: "DM",
    accent: "from-brand-red to-primary",
  },
  {
    quote: "Honest timelines, weekly demos, zero drama. Our internal tool runs flawlessly six months in.",
    name: "Karthik V.",
    role: "Operations, Northwind Logistics",
    initials: "KV",
    accent: "from-brand-green to-primary",
  },
];

export const Testimonials = () => (
  <section className="relative py-20 lg:py-28">
    <div className="container">
      <Reveal className="max-w-2xl mb-14">
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
          // 04 — Customers
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Loved by teams that <span className="text-brand-green">ship fast</span>.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 120} variant={i === 1 ? "up" : i === 0 ? "left" : "right"}>
            <figure className="relative rounded-lg border border-border bg-card p-7 h-full hover-lift overflow-hidden">
              <div className={`absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br ${r.accent} opacity-10 blur-2xl`} />
              <div className="flex gap-0.5 mb-4 text-amber-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-foreground/90 leading-relaxed mb-6">
                "{r.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-4 border-t border-border">
                <div className={`size-10 rounded-full bg-gradient-to-br ${r.accent} text-primary-foreground grid place-items-center font-display font-bold text-sm`}>
                  {r.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
