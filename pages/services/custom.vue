<script setup lang="ts">
import { Database, ArrowRight, Code2, LayoutTemplate, Zap, Shield, Clock, Users, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Custom CRM, Billing & ERP Software | PacketVision',
  description: 'Tailor-made CRM, automated GST billing, HR attendance portals, Gmail Workspace dispatch, and WhatsApp & HubSpot integrations engineered for your workflow.',
  ogTitle: 'Custom Business Software (CRM, Billing & ERP) — PacketVision',
  ogImage: '/images/enterprise-operations.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services/custom' }]
})

const connectedTools: { name: string; icon: BrandKey }[] = [
  { name: "Gmail", icon: "gmail" },
  { name: "WhatsApp", icon: "whatsapp" },
  { name: "HubSpot", icon: "hubspot" },
  { name: "Razorpay", icon: "razorpay" },
  { name: "Stripe", icon: "stripe" },
  { name: "Google Cloud", icon: "google" },
]
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-brand-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-brand-green/10 mb-7 shadow-soft text-brand-green">
          <Database class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Custom <span class="text-gradient-brand">Enterprise Software</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Tailor-made internal tools to automate your operations—from custom CRM and automated billing to Gmail &amp; WhatsApp dispatch and HR attendance.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div
            v-for="tool in connectedTools"
            :key="tool.name"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold shadow-soft"
          >
            <SiteBrandIcon :name="tool.icon" size-class="size-4" />
            <span>{{ tool.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
                Built To Fit
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">Software that fits your workflow.</h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                Off-the-shelf SaaS forces your team into rigid workarounds. We engineer custom ERPs, CRMs, and automated billing engines designed around your exact rules—with Gmail, WhatsApp, and payment sync built in.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-surface">
                  <Users class="size-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Custom CRM &amp; Gmail Sync</h4>
                    <p class="text-muted-foreground text-sm">Track leads, deal stages, Gmail threads, and WhatsApp follow-ups inside one unified pipeline.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-surface">
                  <Zap class="size-6 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Automated Billing &amp; Invoicing</h4>
                    <p class="text-muted-foreground text-sm">Recurring invoices, GST/tax rules, Razorpay/Stripe reminders, and payout reconciliation.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-surface">
                  <Clock class="size-6 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Attendance &amp; HR Management</h4>
                    <p class="text-muted-foreground text-sm">Track employee attendance, shift rosters, leaves, and payroll exports in one secure portal.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-green) / 0.14)" class="p-2.5 shadow-elegant">
              <div class="relative rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src="/images/enterprise-operations.jpg"
                  alt="Operations and finance leads using custom CRM and billing software"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-4 py-2 text-xs font-bold text-foreground">
                  <ShieldCheck class="size-4 text-brand-green" />
                  -64% Manual Admin Time
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-surface border-y border-border">
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="font-display text-3xl font-extrabold mb-3">Enterprise-grade foundations</h2>
          <p class="text-muted-foreground">Engineered to grow cleanly with your organization.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <SiteSpotlightCard class="p-7 sm:p-8">
            <Shield class="size-9 text-primary mb-5" />
            <h4 class="font-display font-bold text-xl mb-3">RBAC Security</h4>
            <p class="text-muted-foreground text-sm leading-relaxed">Granular Role-Based Access Control so every department sees only the records they should.</p>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-7 sm:p-8">
            <Code2 class="size-9 text-brand-green mb-5" />
            <h4 class="font-display font-bold text-xl mb-3">API-First Architecture</h4>
            <p class="text-muted-foreground text-sm leading-relaxed">Connect smoothly with Gmail, WhatsApp, banking, or ERP tools via clean REST/GraphQL.</p>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-7 sm:p-8">
            <LayoutTemplate class="size-9 text-brand-red mb-5" />
            <h4 class="font-display font-bold text-xl mb-3">Real-Time Reporting</h4>
            <p class="text-muted-foreground text-sm leading-relaxed">Instant executive dashboards and exportable audit logs for finance and leadership.</p>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container max-w-4xl text-center">
        <SiteReveal animation="scale">
          <SiteSpotlightCard class="p-8 sm:p-14 border-dashed">
            <Database class="size-12 text-brand-green mx-auto mb-5" />
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold mb-4">Scoped to Your Operations</h2>
            <p class="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto mb-8">
              Custom software varies by module count and integrations. After a brief workflow discovery call, we deliver a clear fixed-scope quote and milestone timeline.
            </p>
            <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-primary text-primary-foreground h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
              Request a Custom Quote
              <ArrowRight class="ml-2 size-4" />
            </NuxtLink>
          </SiteSpotlightCard>
        </SiteReveal>
      </div>
    </section>
  </div>
</template>
