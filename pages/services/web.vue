<script setup lang="ts">
import { Globe, CheckCircle2, ArrowRight, Database, Zap, Shield, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Enterprise Web Development & SaaS Platforms | PacketVision',
  description: 'SEO-optimized web platforms, SaaS dashboards, and e-commerce systems built with Vue, Nuxt, React, Stripe, Razorpay, and Gmail Workspace integrations.',
  ogTitle: 'Enterprise Web Development — PacketVision',
  ogImage: '/images/web-platform-workspace.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services/web' }]
})

const webBrands: { name: string; icon: BrandKey }[] = [
  { name: "Google SEO & Analytics", icon: "google" },
  { name: "Gmail Dispatch", icon: "gmail" },
  { name: "Razorpay", icon: "razorpay" },
  { name: "Stripe", icon: "stripe" },
  { name: "Meta Pixel & CAPI", icon: "meta" },
]
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-brand-red/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-brand-red/10 mb-7 shadow-soft text-brand-red">
          <Globe class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Enterprise <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-red">Web Development</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          High-performance web platforms, SaaS dashboards, and conversion engines built for sub-second speed and search dominance.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div v-for="b in webBrands" :key="b.name" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold shadow-soft">
            <SiteBrandIcon :name="b.icon" size-class="size-4" />
            <span>{{ b.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <span class="inline-flex items-center rounded-full bg-brand-red/10 text-brand-red px-3.5 py-1 text-xs font-semibold mb-3">
                Modern Web
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">Built for the modern web.</h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                Whether you need a corporate flagship site, a multi-tenant SaaS dashboard, or an e-commerce portal, we build with Vue, Nuxt, React, and Next.js for instant responsiveness.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Custom Frontend Architecture</h4>
                    <p class="text-muted-foreground text-sm">Reactive, accessible component systems built in Vue 3, Nuxt 3, or React.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Server-Side Rendering (SSR) &amp; SEO</h4>
                    <p class="text-muted-foreground text-sm">Schema markup, clean semantic structure, and instant first-paint speed.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-red shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Gmail, Razorpay &amp; Stripe Integrations</h4>
                    <p class="text-muted-foreground text-sm">Automated transactional emails, recurring checkout, and live analytics.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-red) / 0.14)" class="p-2.5 shadow-elegant">
              <div class="relative rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src="/images/web-platform-workspace.jpg"
                  alt="Modern SaaS web platform workstation"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-4 py-2 text-xs font-bold text-foreground">
                  <ShieldCheck class="size-4 text-brand-green" />
                  99/100 Core Web Vitals
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-y border-border">
      <div class="container text-center">
        <h3 class="font-display text-2xl sm:text-3xl font-extrabold mb-10">Our Web Tech Stack</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          <SiteSpotlightCard class="p-6">
            <Zap class="size-8 text-amber-500 mx-auto mb-3" />
            <h4 class="font-display font-bold">Vue / Nuxt 3</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Shield class="size-8 text-primary mx-auto mb-3" />
            <h4 class="font-display font-bold">TypeScript</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Globe class="size-8 text-brand-red mx-auto mb-3" />
            <h4 class="font-display font-bold">Tailwind CSS</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Database class="size-8 text-brand-green mx-auto mb-3" />
            <h4 class="font-display font-bold">Node.js &amp; Postgres</h4>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container max-w-4xl">
        <SiteReveal animation="fade-up">
          <div class="text-center mb-14">
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">Transparent Pricing</h2>
            <p class="text-muted-foreground text-base sm:text-lg">High-craft web engineering without agency bloat.</p>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto">
          <SiteSpotlightCard class="p-7 sm:p-8 border-2 border-primary shadow-brand flex flex-col">
            <div class="text-xs font-bold uppercase tracking-wider text-primary mb-2">Web Platform</div>
            <div class="flex items-baseline gap-2 mb-6">
              <span class="font-display text-4xl font-extrabold text-primary">₹5,000</span>
              <span class="text-muted-foreground text-xs uppercase tracking-widest font-bold">Starting from</span>
            </div>
            <ul class="space-y-3 mb-8 text-sm flex-1">
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Custom Design &amp; Animations</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Technical SEO Optimized</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Responsive All-Screen Layout</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Sub-Second Performance</li>
            </ul>
            <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 shadow-brand transition-all">Get Started</NuxtLink>
          </SiteSpotlightCard>

          <SiteSpotlightCard class="p-7 sm:p-8 bg-surface flex flex-col">
            <div class="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Custom Requirement</div>
            <div class="font-display text-3xl font-extrabold mb-6">Flexible Scope</div>
            <p class="text-sm text-muted-foreground mb-8 leading-relaxed flex-1">
              Building a multi-tenant SaaS, custom portal, or complex integration? We provide a transparent fixed-scope proposal after discovery.
            </p>
            <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-border rounded-full font-bold hover:bg-secondary transition-colors">Consult Us</NuxtLink>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-t border-border text-center">
      <div class="container">
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight">Ready to launch your platform?</h2>
        <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
          Start a Conversation <ArrowRight class="ml-2 size-4" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
