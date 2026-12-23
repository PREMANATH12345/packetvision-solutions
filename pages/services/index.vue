<script setup lang="ts">
import {
  Globe, Smartphone, Server, Megaphone,
  CheckCircle2, ArrowRight, Database, ShieldCheck
} from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Our Services — Android, iOS, Web & Custom Software | PacketVision',
  description: 'Explore PacketVision engineering services: native Android & iOS mobile apps, enterprise web platforms, custom CRM & billing, cloud DevOps, and Meta/WhatsApp/Gmail integrations.',
  ogTitle: 'PacketVision Engineering Services',
  ogDescription: 'Full-cycle software engineering for mobile apps, web platforms, custom CRM/ERP, cloud infrastructure, and WhatsApp/Meta/Gmail automation.',
  ogImage: '/images/web-platform-workspace.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services' }]
})

const detailedServices = [
  {
    id: "web-dev",
    slug: "web",
    title: "Enterprise Web Development",
    subtitle: "High-performance websites and SaaS platforms built for scale.",
    description: "We engineer lightning-fast, SEO-optimized, and secure web experiences. Whether you need a corporate platform, a multi-tenant SaaS dashboard, or a modern commerce storefront, we leverage Vue, Nuxt, React, and Next.js to deliver sub-second experiences.",
    icon: Globe,
    image: "/images/web-platform-workspace.jpg",
    imageAlt: "Enterprise web analytics dashboard on studio workstation",
    metric: "99/100 Core Web Vitals",
    brands: ["google", "gmail", "stripe", "razorpay"] as BrandKey[],
    features: [
      "Custom Frontend Architecture (Vue / Nuxt / React)",
      "Server-Side Rendering for maximum SEO",
      "Headless CMS & Google Workspace Integration",
      "Progressive Web App (PWA) Capabilities",
      "Sub-second Edge Caching & Performance"
    ],
    textClass: "text-brand-red",
    bgClass: "bg-brand-red/10",
    spotlight: "hsl(var(--brand-red) / 0.14)",
    reversed: false
  },
  {
    id: "mobile-dev",
    slug: "mobile",
    title: "Native & Cross-Platform Mobile Apps",
    subtitle: "Engaging Android & iOS apps that live in your customers' pockets.",
    description: "We build intuitive, high-performance mobile applications for both iOS and Android using React Native, Flutter, Swift, and Kotlin—delivering smooth 60fps animations, offline-first sync, and end-to-end App Store & Google Play publishing.",
    icon: Smartphone,
    image: "/images/mobile-app-showcase.jpg",
    imageAlt: "Hands holding sleek smartphone running enterprise mobile app",
    metric: "4.9★ Average Store Rating",
    brands: ["android", "apple", "whatsapp", "razorpay"] as BrandKey[],
    features: [
      "Cross-platform iOS & Android engineering",
      "Native device APIs (Biometrics, Camera, GPS)",
      "Offline-first architecture & real-time sync",
      "WhatsApp OTP & push notification workflows",
      "App Store & Google Play compliance & launch"
    ],
    textClass: "text-brand-green",
    bgClass: "bg-brand-green/10",
    spotlight: "hsl(var(--brand-green) / 0.14)",
    reversed: true
  },
  {
    id: "cloud-infra",
    slug: "cloud",
    title: "Cloud Infrastructure & DevOps",
    subtitle: "Resilient, auto-scaling architecture for mission-critical apps.",
    description: "We design, provision, and manage production-grade cloud infrastructure on AWS, Google Cloud, and DigitalOcean. Automated CI/CD pipelines, containerization, and real-time telemetry keep your systems fast and available 24/7.",
    icon: Server,
    image: "/images/cloud-datacenter.jpg",
    imageAlt: "Enterprise cloud server corridor",
    metric: "99.98% Verified Uptime",
    brands: ["aws", "google", "github", "slack"] as BrandKey[],
    features: [
      "AWS / GCP Multi-Region Architecture",
      "Docker Containerization & Kubernetes",
      "Zero-Downtime CI/CD Pipelines",
      "Automated Database Backups & Failover",
      "24/7 Real-time Telemetry & Slack Alerts"
    ],
    textClass: "text-primary",
    bgClass: "bg-primary/10",
    spotlight: "hsl(var(--primary) / 0.14)",
    reversed: false
  },
  {
    id: "growth",
    slug: "growth",
    title: "Growth Automation, Meta & WhatsApp",
    subtitle: "Engineering-led funnels that turn traffic into predictable revenue.",
    description: "Our growth engineering team connects official WhatsApp Business API automation, Facebook & Instagram Meta Conversion API tracking, and seamless Razorpay/Stripe checkout flows to maximize attribution accuracy and customer lifetime value.",
    icon: Megaphone,
    image: "/images/growth-analytics-team.jpg",
    imageAlt: "Growth engineers analyzing conversion performance on laptop",
    metric: "+34% Avg Conversion Lift",
    brands: ["whatsapp", "meta", "facebook", "instagram"] as BrandKey[],
    features: [
      "Official WhatsApp Business API automation",
      "Server-side Meta CAPI & Facebook Lead sync",
      "Instagram DM & comment funnel automation",
      "Automated Razorpay & Stripe billing flows",
      "Custom attribution & revenue dashboards"
    ],
    textClass: "text-brand-red",
    bgClass: "bg-brand-red/10",
    spotlight: "hsl(var(--brand-red) / 0.14)",
    reversed: true
  },
  {
    id: "custom-software",
    slug: "custom",
    title: "Custom Software (CRM, Billing & ERP)",
    subtitle: "Tailor-made internal platforms built around your exact operations.",
    description: "Stop forcing your team into off-the-shelf software limitations. We engineer custom CRMs, automated GST/subscription billing engines, Gmail & Workspace workflows, and attendance/HR portals that eliminate manual spreadsheets.",
    icon: Database,
    image: "/images/enterprise-operations.jpg",
    imageAlt: "Operations team reviewing custom CRM and billing software",
    metric: "-64% Manual Ops Time",
    brands: ["gmail", "hubspot", "whatsapp", "stripe"] as BrandKey[],
    features: [
      "Automated Subscription & Tax Billing Engines",
      "Custom CRM, Gmail & WhatsApp Sync",
      "Role-Based Access Control (RBAC) Security",
      "Legacy Data Migration & Modernization",
      "REST & GraphQL APIs for 3rd-Party Sync"
    ],
    textClass: "text-brand-green",
    bgClass: "bg-brand-green/10",
    spotlight: "hsl(var(--brand-green) / 0.14)",
    reversed: false
  }
]
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Header -->
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card text-primary text-xs font-semibold mb-6 shadow-soft">
          <span class="size-2 rounded-full bg-brand-green animate-pulse"></span>
          Comprehensive Capabilities
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Engineering solutions that <br class="hidden md:block" />
          <span class="text-gradient-brand">drive measurable growth.</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          From day-one architecture to your hundred-thousandth active user, we handle the complete engineering lifecycle with senior precision.
        </p>
      </div>
    </section>

    <!-- Detailed Service Sections -->
    <div class="flex flex-col">
      <section
        v-for="(service, index) in detailedServices"
        :key="service.id"
        :id="service.id"
        :class="[
          'relative py-16 sm:py-20 lg:py-28',
          index % 2 !== 0 ? 'bg-surface border-y border-border' : 'bg-background'
        ]"
      >
        <div class="container">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <!-- Content Side -->
            <SiteReveal
              :animation="service.reversed ? 'fade-right' : 'fade-left'"
              :class="['flex flex-col', service.reversed ? 'lg:order-2' : 'lg:order-1']"
            >
              <div>
                <div :class="['inline-flex items-center justify-center size-13 sm:size-14 rounded-2xl mb-5 shadow-soft', service.bgClass]">
                  <component :is="service.icon" :class="['size-6 sm:size-7', service.textClass]" />
                </div>

                <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
                  {{ service.title }}
                </h2>
                <p class="text-base sm:text-lg font-medium text-foreground/85 mb-4">
                  {{ service.subtitle }}
                </p>
                <p class="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed mb-6">
                  {{ service.description }}
                </p>

                <!-- Real Software Icons for this Service -->
                <div class="flex flex-wrap items-center gap-2 mb-6">
                  <span class="text-xs font-semibold text-muted-foreground mr-1">Key ecosystems:</span>
                  <div
                    v-for="brand in service.brands"
                    :key="brand"
                    class="size-8 rounded-xl border border-border bg-card flex items-center justify-center p-1.5 shadow-soft"
                  >
                    <SiteBrandIcon :name="brand" size-class="size-4" />
                  </div>
                </div>

                <div class="space-y-3 mb-8">
                  <div v-for="feat in service.features" :key="feat" class="flex items-start gap-3">
                    <CheckCircle2 :class="['size-5 shrink-0 mt-0.5', service.textClass]" />
                    <span class="text-foreground/90 font-medium text-sm sm:text-base">{{ feat }}</span>
                  </div>
                </div>

                <NuxtLink
                  :to="`/services/${service.slug}`"
                  :class="['group inline-flex items-center justify-center sm:justify-start gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold shadow-soft hover:border-primary/40 transition-all', service.textClass]"
                >
                  Explore Details &amp; Pricing
                  <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
                </NuxtLink>
              </div>
            </SiteReveal>

            <!-- Real Photography Showcase Side -->
            <SiteReveal
              :animation="service.reversed ? 'fade-left' : 'fade-right'"
              :class="[service.reversed ? 'lg:order-1' : 'lg:order-2']"
            >
              <SiteSpotlightCard :spotlight-color="service.spotlight" class="p-2.5 shadow-elegant">
                <div class="relative overflow-hidden rounded-xl aspect-[16/11]">
                  <img
                    :src="service.image"
                    :alt="service.imageAlt"
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
                  <div class="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-foreground shadow-soft">
                    <ShieldCheck class="size-4 text-brand-green" />
                    {{ service.metric }}
                  </div>
                </div>
              </SiteSpotlightCard>
            </SiteReveal>
          </div>
        </div>
      </section>
    </div>

    <!-- CTA Section -->
    <SiteReveal animation="fade-up">
      <section class="py-16 sm:py-20 lg:py-24 bg-primary text-primary-foreground text-center relative overflow-hidden">
        <div class="absolute inset-0 bg-dot-grid opacity-20"></div>
        <div class="container relative z-10 max-w-3xl mx-auto">
          <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">Ready to scale your digital presence?</h2>
          <p class="text-base sm:text-xl opacity-90 mb-9">Partner directly with senior engineers who care about speed, clean code, and your bottom line.</p>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-background text-primary hover:bg-surface transition-all h-13 px-9 py-3.5 shadow-elegant hover:-translate-y-0.5">
            Start a Conversation
            <ArrowRight class="ml-2 size-4" />
          </NuxtLink>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
