<script setup lang="ts">
import { Megaphone, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'WhatsApp, Meta, Facebook & Instagram Growth Automation | PacketVision',
  description: 'Connect official WhatsApp Business API, Meta Conversion API (CAPI), Facebook Lead Ads, Instagram Graph automation, and Razorpay/Stripe checkout.',
  ogTitle: 'Growth Automation, WhatsApp & Meta Integrations — PacketVision',
  ogImage: '/images/growth-analytics-team.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services/growth' }]
})

const growthIntegrations: { name: string; icon: BrandKey; role: string }[] = [
  { name: "WhatsApp Business API", icon: "whatsapp", role: "Automated OTPs, order alerts & AI support bots" },
  { name: "Meta Conversion API", icon: "meta", role: "Server-side conversion tracking with zero signal loss" },
  { name: "Facebook Lead Ads", icon: "facebook", role: "Instant webhook sync straight into your CRM" },
  { name: "Instagram Graph", icon: "instagram", role: "Automated DM replies & story funnel triggers" },
  { name: "Razorpay & Stripe", icon: "razorpay", role: "One-tap UPI & card checkout attribution" },
  { name: "Gmail Notifications", icon: "gmail", role: "Automated follow-up & invoice dispatch" },
]
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-brand-red/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-brand-red/10 mb-7 shadow-soft text-brand-red">
          <Megaphone class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Growth <span class="text-gradient-brand">Automation</span> &amp; Meta APIs
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Engineering-backed acquisition funnels connecting official WhatsApp Business API, Facebook &amp; Instagram Meta CAPI, and frictionless checkout flows.
        </p>

        <!-- Real Brand Ecosystem Pills -->
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div
            v-for="b in growthIntegrations"
            :key="b.name"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold shadow-soft"
          >
            <SiteBrandIcon :name="b.icon" size-class="size-4" />
            <span>{{ b.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <SiteReveal animation="fade-left">
            <div>
              <span class="inline-flex items-center rounded-full bg-brand-red/10 text-brand-red px-3.5 py-1 text-xs font-semibold mb-3">
                Revenue Engineering
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">Marketing backed by real API engineering.</h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                Building the product is half the journey. Our growth engineers wire WhatsApp Business APIs, server-side Meta CAPI attribution, Gmail automations, and streamlined Razorpay/Stripe payments directly into your backend.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Official WhatsApp Business API</h4>
                    <p class="text-muted-foreground text-sm">Instant automated lead capture, transactional order alerts, and conversational AI triage.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Server-Side Meta CAPI (Facebook &amp; Instagram)</h4>
                    <p class="text-muted-foreground text-sm">Accurate conversion attribution across iOS and Android without browser pixel drop-off.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Razorpay, Stripe &amp; Gmail Sync</h4>
                    <p class="text-muted-foreground text-sm">Seamless checkout webhooks paired with automated Gmail receipts and CRM updates.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-red) / 0.14)" class="p-2.5 shadow-elegant">
              <div class="relative rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src="/images/growth-analytics-team.jpg"
                  alt="Growth team analyzing conversion analytics on laptop"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-4 py-2 text-xs font-bold text-foreground">
                  <ShieldCheck class="size-4 text-brand-green" />
                  +34% Average Funnel Lift
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>

        <!-- Integration Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <SiteSpotlightCard v-for="item in growthIntegrations" :key="item.name" class="p-6 flex items-start gap-4">
            <div class="size-12 rounded-2xl border border-border bg-surface flex items-center justify-center p-2.5 shrink-0">
              <SiteBrandIcon :name="item.icon" size-class="size-7" />
            </div>
            <div>
              <h3 class="font-display font-bold text-base mb-1">{{ item.name }}</h3>
              <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">{{ item.role }}</p>
            </div>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-t border-border text-center">
      <div class="container max-w-3xl">
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">Ready to automate your growth?</h2>
        <p class="text-muted-foreground text-base sm:text-lg mb-8">Connect WhatsApp, Meta, Facebook, Instagram, and Gmail cleanly into one revenue engine.</p>
        <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
          Start Your Growth Engine <ArrowRight class="ml-2 size-4" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
