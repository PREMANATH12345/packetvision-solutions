import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageCircle, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  service: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(1000),
});

export const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! We'll get back to you within 24 hours.");
      e.currentTarget?.reset();
    }, 700);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-surface">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              // 04 — Let's Build
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Tell us about <span className="text-brand-green">your idea</span>.
            </h2>
            <p className="text-lg text-muted-foreground">
              Drop a few details and we'll come back with a roadmap, timeline,
              and an honest quote — usually within 24 hours.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "hello@packetvision.dev" },
              { icon: MessageCircle, label: "WhatsApp", value: "+91 00000 00000" },
              { icon: MapPin, label: "Based in", value: "India · Working worldwide" },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="flex items-start gap-4 rounded-lg border border-border bg-card p-4">
                  <div className="size-10 rounded-md bg-secondary text-primary grid place-items-center shrink-0">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</div>
                    <div className="text-sm font-medium mt-0.5">{c.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 rounded-lg border border-border bg-card p-6 md:p-8 shadow-elegant space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" required maxLength={100} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@company.com" required maxLength={255} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">Service interested in</Label>
            <Input id="service" name="service" placeholder="e.g. E-commerce site with Razorpay" maxLength={100} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Project details</Label>
            <Textarea id="message" name="message" placeholder="What are you trying to build?" rows={6} required maxLength={1000} />
          </div>
          <Button type="submit" variant="hero" size="lg" disabled={submitting} className="w-full md:w-auto">
            {submitting ? "Sending…" : <>Send message <Send /></>}
          </Button>
        </form>
      </div>
    </section>
  );
};
