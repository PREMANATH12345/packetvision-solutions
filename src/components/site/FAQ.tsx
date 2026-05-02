import { Reveal } from "./Reveal";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How long does a typical project take?", a: "Marketing websites usually ship in 2–4 weeks. Web apps and mobile apps generally take 6–12 weeks depending on scope. We'll give you an honest timeline after the discovery call." },
  { q: "Do you work with existing websites?", a: "Yes. We do website edits, performance audits, redesigns, and feature additions on existing WordPress, Shopify, React, Vue, or PHP codebases." },
  { q: "Can you integrate Razorpay and Stripe?", a: "Absolutely — we've shipped both for subscriptions, one-time payments, and full e-commerce flows including refunds and webhooks." },
  { q: "Do you also handle Meta ads and WhatsApp?", a: "Yes. We set up the WhatsApp Business API (catalogues, broadcasts, automated replies) and run Meta Ads campaigns end-to-end with proper conversion tracking." },
  { q: "What does pricing look like?", a: "Fixed-scope quotes for projects, or simple monthly retainers for ongoing work. We share the full breakdown before any invoice — no surprises." },
  { q: "Will I own the code?", a: "100%. The code, designs, and infrastructure are yours from day one. We hand over clean repos and full credentials." },
];

export const FAQ = () => (
  <section className="relative py-20 lg:py-28 bg-surface">
    <div className="container max-w-3xl">
      <Reveal className="text-center mb-12">
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
          // 05 — FAQ
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          Questions, <span className="text-primary">answered</span>.
        </h2>
        <p className="text-lg text-muted-foreground">
          Don't see yours? Drop it in the contact form below.
        </p>
      </Reveal>

      <Reveal>
        <Accordion type="single" collapsible className="rounded-lg border border-border bg-card overflow-hidden">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="px-5">
              <AccordionTrigger className="text-left font-display text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
