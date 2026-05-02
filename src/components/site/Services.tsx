import {
  Globe, Smartphone, MonitorCog, Server, PencilRuler,
  Megaphone, MessageCircle, ShoppingCart,
} from "lucide-react";

const services = [
  { icon: Globe, title: "Website Development", desc: "Marketing sites, SaaS dashboards, and content platforms — fast, accessible, SEO-optimised.", accent: "text-primary" },
  { icon: Smartphone, title: "Mobile App Development", desc: "Native and cross-platform iOS and Android apps with delightful, responsive UX.", accent: "text-brand-red" },
  { icon: MonitorCog, title: "Desktop Applications", desc: "Cross-platform desktop tools built on modern runtimes — Windows, macOS, Linux.", accent: "text-brand-green" },
  { icon: Server, title: "Hosting & Server Setup", desc: "Production-grade hosting, CI/CD, domains, SSL, monitoring, and backups handled end-to-end.", accent: "text-primary" },
  { icon: PencilRuler, title: "Website Edits & Revamps", desc: "Already have a site? We modernise design, fix performance, and ship new features fast.", accent: "text-brand-red" },
  { icon: Megaphone, title: "Meta Ads", desc: "Facebook & Instagram ad campaigns engineered for measurable conversion and ROAS.", accent: "text-brand-green" },
  { icon: MessageCircle, title: "WhatsApp Business", desc: "Automated catalogues, broadcasts, and chat flows on the WhatsApp Business API.", accent: "text-primary" },
  { icon: ShoppingCart, title: "E-commerce + Payments", desc: "Storefronts with secure checkout via Razorpay, Stripe, and global payment gateways.", accent: "text-brand-red" },
];

export const Services = () => {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            // 01 — Capabilities
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Everything you need <span className="text-gradient-brand">under one roof</span>.
          </h2>
          <p className="text-lg text-muted-foreground">
            From the first wireframe to the last deploy — we handle product,
            engineering, infrastructure, and growth so you can focus on customers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group relative bg-card p-7 hover:bg-surface-muted transition-colors"
              >
                <div className={`mb-5 inline-flex size-11 items-center justify-center rounded-md bg-secondary ${s.accent} transition-transform group-hover:-translate-y-0.5`}>
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
