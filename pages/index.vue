<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  X,
  Smartphone,
  Globe,
  ArrowRight,
  Database,
  Shield,
  Clock,
  LineChart,
  Code2,
  MessageSquare,
  Search,
  Play,
  Layers,
  Rocket,
  ChevronDown,
  Star,
  CheckCircle2,
  Cloud,
  Quote,
  ArrowUpRight,
  Zap,
  Sparkles,
} from 'lucide-vue-next'
import Hero from '~/components/site/Hero.vue'
import Stats from '~/components/site/Stats.vue'
import type { BrandKey } from '~/components/site/BrandIcon.vue'

useSeoMeta({
  title: 'PacketVision — Android & iOS Apps, Enterprise Web & Custom Software',
  description: 'PacketVision builds native Android & iOS apps, enterprise web platforms, custom CRM & billing software, and WhatsApp, Meta, Facebook, and Gmail integrations.',
  ogTitle: 'PacketVision — Android & iOS Apps, Enterprise Web & Custom Software',
  ogDescription: 'Senior-led software engineering studio crafting mobile apps, SaaS platforms, custom CRM/ERP software, and official Meta, WhatsApp & Gmail integrations.',
  ogImage: '/images/hero-team-product.jpg',
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'PacketVision Solutions',
        url: 'https://packetvision.solutions',
        image: 'https://packetvision.solutions/images/hero-team-product.jpg',
        description: 'Android & iOS mobile app development, enterprise web platforms, custom CRM & billing software, and WhatsApp, Meta, Facebook, and Gmail integrations.',
        areaServed: 'Global',
        serviceType: ['Mobile App Development', 'Enterprise Web Development', 'Custom CRM & Billing Software', 'WhatsApp & Meta API Integration', 'Cloud DevOps']
      })
    }
  ]
})

const showModal = ref(false)

onMounted(() => {
  const dismissed = sessionStorage.getItem('pv-modal-dismissed')
  if (!dismissed) {
    setTimeout(() => {
      showModal.value = true
    }, 6000)
  }
})

const closeModal = () => {
  showModal.value = false
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem('pv-modal-dismissed', '1')
  }
}

const activeFaq = ref<number | null>(0)
const faqs = [
  {
    q: "How long does it take to build a custom application?",
    a: "A focused MVP typically launches in 4–8 weeks, while multi-tenant enterprise platforms take 8–16 weeks—with live Friday staging builds starting from week one."
  },
  {
    q: "Can you integrate WhatsApp, Meta, Facebook, and Gmail into our software?",
    a: "Yes. We implement official WhatsApp Business API notifications and bots, Facebook Lead Ads & Meta CAPI sync, Instagram Graph automations, and Gmail / Google Workspace email & calendar workflows."
  },
  {
    q: "Will I own the source code after the project is complete?",
    a: "100% yes. Upon completion, full ownership of the GitHub repository, cloud infrastructure scripts, and intellectual property transfers directly to your company."
  },
  {
    q: "Do you provide post-launch maintenance and support?",
    a: "Yes. We offer predictable monthly retainers covering Android & iOS OS updates, server monitoring, security patches, and ongoing feature sprints."
  }
]

const realWorldSolutions = [
  {
    title: "Retail, D2C & Hospitality POS",
    category: "Commerce & Billing",
    metric: "68% Faster Order & Billing",
    image: "/images/retail-pos-app.jpg",
    imageAlt: "Retail business owner holding tablet running live order and billing app",
    desc: "Mobile ordering apps, tablet billing counters, UPI/Razorpay checkout, and instant WhatsApp digital receipts.",
    brands: ["android", "apple", "razorpay", "whatsapp"] as BrandKey[],
    link: "/services/mobile",
  },
  {
    title: "Omnichannel CRM & Support Desk",
    category: "Sales & Messaging",
    metric: "2x Faster Lead Response",
    image: "/images/crm-messaging-desk.jpg",
    imageAlt: "Specialist managing WhatsApp, Meta, and Gmail CRM threads on laptop",
    desc: "Unify Facebook Lead Ads, Instagram DMs, WhatsApp Business chats, and Gmail customer threads in one workspace.",
    brands: ["whatsapp", "meta", "facebook", "gmail"] as BrandKey[],
    link: "/services/growth",
  },
  {
    title: "SaaS & Product MVP Engineering",
    category: "Founders & Startups",
    metric: "4–8 Week Production Launch",
    image: "/images/hero-team-product.jpg",
    imageAlt: "Developers and designers shipping SaaS web and mobile products",
    desc: "Go from architecture to revenue-ready SaaS web platforms and native mobile apps with weekly Friday builds.",
    brands: ["google", "stripe", "aws", "github"] as BrandKey[],
    link: "/services/web",
  },
]

const studioGallery = [
  {
    title: "Senior Product Sprints",
    subtitle: "Collaborative architecture & code reviews",
    image: "/images/studio-collaboration.jpg",
    alt: "Senior engineers collaborating in studio",
  },
  {
    title: "Executive SaaS Interfaces",
    subtitle: "Sub-second dashboards built with Vue & Nuxt",
    image: "/images/web-platform-workspace.jpg",
    alt: "Modern SaaS analytics dashboard workstation",
  },
  {
    title: "Automated Enterprise Ops",
    subtitle: "Bespoke CRM, GST billing & HR portals",
    image: "/images/enterprise-operations.jpg",
    alt: "Operations team reviewing billing and CRM metrics",
  },
  {
    title: "Resilient Cloud Systems",
    subtitle: "99.98% uptime AWS & GCP infrastructure",
    image: "/images/cloud-datacenter.jpg",
    alt: "Clean modern cloud server corridor",
  },
]

const processSteps = [
  {
    title: "Discovery & Scope",
    desc: "We map your business logic, user flows, and integrations into a crystal-clear specification.",
    icon: MessageSquare,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Architecture & R&D",
    desc: "Senior architects design your database schema, API contracts, and scalable cloud stack.",
    icon: Search,
    color: "text-brand-red",
    bg: "bg-brand-red/10",
  },
  {
    title: "Interactive Prototype",
    desc: "Test a clickable UX/UI demo early so every screen feels effortless before engineering scale-up.",
    icon: Play,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    title: "Friday Sprint Drops",
    desc: "Every Friday you receive a live staging link to review shipped features and give rapid feedback.",
    icon: Layers,
    color: "text-brand-green",
    bg: "bg-brand-green/10",
  },
  {
    title: "Verified Launch",
    desc: "Automated QA, security hardening, and zero-downtime release to App Stores or Cloud.",
    icon: Rocket,
    color: "text-primary",
    bg: "bg-primary/10",
  }
]

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Founder, FinFlow Pay",
    avatar: "/images/client-1.jpg",
    metric: "4.9★ Play Store Launch",
    quote: "PacketVision took our mobile fintech concept from wireframes to a live Android & iOS release in 7 weeks. Every Friday staging drop worked like clockwork.",
  },
  {
    name: "Elena Vance",
    role: "VP of Product, ScaleGrid SaaS",
    avatar: "/images/client-2.jpg",
    metric: "99/100 Core Web Vitals",
    quote: "Unlike agencies that pass work to juniors, we worked directly with Premanath and Nanthakumar in Slack. Our Nuxt web platform cut page load times by 72%.",
  },
  {
    name: "David Chen",
    role: "CTO, Nexus Logistics",
    avatar: "/images/client-3.jpg",
    metric: "-64% Billing Ops Time",
    quote: "They replaced four disconnected spreadsheets with one custom CRM, automated billing, and WhatsApp dispatch engine. Our team saves 30+ hours every week.",
  },
]

const techStack = [
  "Nuxt 3", "Vue 3", "React & Next.js", "TypeScript", "Flutter",
  "React Native", "Node.js", "PostgreSQL", "AWS", "Docker", "Python", "Razorpay"
]
</script>

<template>
  <div class="relative">
    <Hero />

    <!-- Bento Core Expertise Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div class="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none"></div>
      <div class="container relative z-10">
        <SiteReveal animation="fade-up">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-14">
            <div class="max-w-2xl">
              <span class="inline-flex items-center rounded-full bg-brand-red/10 text-brand-red px-3.5 py-1 text-xs font-semibold mb-3">
                Core Capabilities
              </span>
              <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Everything your business needs to <span class="text-brand-green">scale digitally.</span>
              </h2>
            </div>
            <NuxtLink
              to="/services"
              class="group inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors w-fit"
            >
              View all capabilities
              <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
            </NuxtLink>
          </div>
        </SiteReveal>

        <!-- Adaptive Bento Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          <!-- Card 1: Mobile Apps -->
          <SiteReveal animation="fade-up" :delay="50" class="lg:col-span-7">
            <SiteSpotlightCard class="h-full flex flex-col">
              <div class="relative h-56 sm:h-68 lg:h-72 overflow-hidden border-b border-border">
                <img
                  src="/images/mobile-app-showcase.jpg"
                  alt="Native Android and iOS mobile app in hand"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <div class="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-primary shadow-soft">
                  <Smartphone class="size-3.5" />
                  Android &amp; iOS
                </div>
                <div class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur-md border border-border px-2.5 py-1 shadow-soft">
                  <SiteBrandIcon name="android" size-class="size-4" />
                  <SiteBrandIcon name="apple" size-class="size-4" />
                </div>
              </div>
              <div class="p-6 sm:p-8 flex flex-col flex-1">
                <h3 class="font-display text-xl sm:text-2xl font-bold mb-2.5">Native Android &amp; iOS Applications</h3>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  Smooth 60fps mobile apps engineered with React Native, Flutter, Swift, and Kotlin—complete with biometric auth, UPI/Razorpay checkout, and App Store publishing.
                </p>
                <NuxtLink to="/services/mobile" class="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                  Explore Mobile Engineering
                  <ArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </NuxtLink>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>

          <!-- Card 2: Web Platforms -->
          <SiteReveal animation="fade-up" :delay="120" class="lg:col-span-5">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-red) / 0.14)" class="h-full flex flex-col">
              <div class="relative h-56 sm:h-68 lg:h-72 overflow-hidden border-b border-border">
                <img
                  src="/images/web-platform-workspace.jpg"
                  alt="Enterprise SaaS web platform workspace"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <div class="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-brand-red shadow-soft">
                  <Globe class="size-3.5" />
                  Vue • Nuxt • React
                </div>
                <div class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur-md border border-border px-2.5 py-1 shadow-soft">
                  <SiteBrandIcon name="google" size-class="size-4" />
                  <SiteBrandIcon name="stripe" size-class="size-4" />
                </div>
              </div>
              <div class="p-6 sm:p-8 flex flex-col flex-1">
                <h3 class="font-display text-xl sm:text-2xl font-bold mb-2.5">Enterprise Web Platforms</h3>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  SEO-first SaaS dashboards, customer portals, and modern commerce architectures built for sub-second load times.
                </p>
                <NuxtLink to="/services/web" class="mt-auto inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:underline">
                  Explore Web Platforms
                  <ArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </NuxtLink>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>

          <!-- Card 3: Custom Software -->
          <SiteReveal animation="fade-up" :delay="180" class="lg:col-span-5">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-green) / 0.14)" class="h-full flex flex-col">
              <div class="relative h-56 sm:h-60 overflow-hidden border-b border-border">
                <img
                  src="/images/enterprise-operations.jpg"
                  alt="Operations team reviewing custom CRM and billing software"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <div class="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-brand-green shadow-soft">
                  <Database class="size-3.5" />
                  CRM • Billing • ERP
                </div>
                <div class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur-md border border-border px-2.5 py-1 shadow-soft">
                  <SiteBrandIcon name="gmail" size-class="size-4" />
                  <SiteBrandIcon name="hubspot" size-class="size-4" />
                  <SiteBrandIcon name="razorpay" size-class="size-4" />
                </div>
              </div>
              <div class="p-6 sm:p-8 flex flex-col flex-1">
                <h3 class="font-display text-xl sm:text-2xl font-bold mb-2.5">Custom Business Software</h3>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  Purpose-built CRM, automated GST billing, Gmail dispatch, and HR attendance systems crafted around your exact internal workflow.
                </p>
                <NuxtLink to="/services/custom" class="mt-auto inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:underline">
                  Explore Custom Software
                  <ArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </NuxtLink>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>

          <!-- Card 4: Cloud, Meta & WhatsApp Growth -->
          <SiteReveal animation="fade-up" :delay="240" class="lg:col-span-7">
            <SiteSpotlightCard class="h-full flex flex-col">
              <div class="relative h-56 sm:h-60 overflow-hidden border-b border-border">
                <img
                  src="/images/cloud-datacenter.jpg"
                  alt="Modern enterprise cloud infrastructure"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <div class="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-primary shadow-soft">
                  <Cloud class="size-3.5" />
                  AWS • WhatsApp • Meta APIs
                </div>
                <div class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur-md border border-border px-2.5 py-1 shadow-soft">
                  <SiteBrandIcon name="whatsapp" size-class="size-4" />
                  <SiteBrandIcon name="meta" size-class="size-4" />
                  <SiteBrandIcon name="facebook" size-class="size-4" />
                  <SiteBrandIcon name="aws" size-class="size-4" />
                </div>
              </div>
              <div class="p-6 sm:p-8 flex flex-col flex-1">
                <h3 class="font-display text-xl sm:text-2xl font-bold mb-2.5">Cloud Infrastructure, AI &amp; Meta Growth APIs</h3>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  Zero-downtime AWS &amp; GCP deployments, LLM workflows, official WhatsApp Business automation, and Facebook/Instagram Meta CAPI conversion tracking.
                </p>
                <div class="mt-auto flex flex-wrap gap-5">
                  <NuxtLink to="/services/cloud" class="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                    Cloud &amp; DevOps <ArrowUpRight class="size-4" />
                  </NuxtLink>
                  <NuxtLink to="/services/growth" class="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:underline">
                    WhatsApp &amp; Meta Growth <ArrowUpRight class="size-4" />
                  </NuxtLink>
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- NEW SECTION: Real-World Solutions in Action (Lifestyle & Client Business Photo Showcase) -->
    <section class="py-16 sm:py-20 lg:py-24 bg-surface border-t border-border relative overflow-hidden">
      <div class="container">
        <SiteReveal animation="fade-up">
          <div class="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              <Sparkles class="size-3.5" />
              Real Businesses. Real Impact.
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Software built for <span class="text-primary">real teams in the field.</span>
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground">
              See how our mobile apps, POS billing systems, and WhatsApp + Meta + Gmail automations power everyday operations.
            </p>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SiteReveal v-for="(sol, i) in realWorldSolutions" :key="sol.title" animation="fade-up" :delay="i * 90">
            <SiteSpotlightCard class="h-full flex flex-col">
              <div class="relative h-60 sm:h-64 overflow-hidden border-b border-border">
                <img
                  :src="sol.image"
                  :alt="sol.imageAlt"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
                <div class="absolute top-3.5 left-3.5 rounded-full bg-background/90 backdrop-blur-md border border-border px-3 py-1 text-[11px] font-bold text-foreground">
                  {{ sol.category }}
                </div>
                <div class="absolute bottom-3.5 left-3.5 rounded-full bg-brand-green/95 text-white px-3 py-1 text-[11px] font-bold shadow-soft">
                  {{ sol.metric }}
                </div>
              </div>

              <div class="p-6 flex flex-col flex-1">
                <h3 class="font-display text-xl font-bold mb-2">{{ sol.title }}</h3>
                <p class="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{{ sol.desc }}</p>

                <div class="flex items-center justify-between pt-4 border-t border-border/70">
                  <div class="flex items-center gap-1.5">
                    <div
                      v-for="b in sol.brands"
                      :key="b"
                      class="size-7 rounded-lg border border-border bg-surface flex items-center justify-center p-1"
                    >
                      <SiteBrandIcon :name="b" size-class="size-4" />
                    </div>
                  </div>
                  <NuxtLink :to="sol.link" class="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                    Learn more <ArrowUpRight class="size-3.5" />
                  </NuxtLink>
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Engineering Trust Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-background border-t border-border relative overflow-hidden">
      <div class="container max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <SiteReveal animation="fade-left" class="lg:col-span-6">
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-tr from-primary/15 via-transparent to-brand-green/15 rounded-3xl blur-2xl"></div>
              <div class="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-border shadow-elegant bg-card p-2">
                <img
                  src="/images/studio-collaboration.jpg"
                  alt="PacketVision senior engineers collaborating with product founders"
                  class="w-full rounded-xl sm:rounded-2xl aspect-[16/11] object-cover"
                />
              </div>

              <div class="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-4 shadow-elegant flex items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                  <div class="size-10 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center shrink-0">
                    <Shield class="size-5" />
                  </div>
                  <div>
                    <div class="font-display font-bold text-sm">Senior-Only Delivery Guarantee</div>
                    <div class="text-xs text-muted-foreground">Zero junior handoffs • Direct Slack &amp; Git access</div>
                  </div>
                </div>
                <span class="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-green/10 text-brand-green px-3 py-1 text-[11px] font-bold uppercase">
                  <span class="size-1.5 rounded-full bg-brand-green animate-pulse"></span>
                  Verified
                </span>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right" class="lg:col-span-6">
            <div>
              <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
                Built For Trust
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                Why ambitious teams partner with PacketVision.
              </h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                We operate like your fractional CTO and dedicated engineering squad—writing clean, documented software built to handle real customer demand.
              </p>

              <div class="space-y-4">
                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-card/90 hover:border-primary/40 transition-colors">
                  <div class="size-11 bg-amber-500/10 rounded-xl flex items-center justify-center shrink-0">
                    <Zap class="size-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 class="font-display font-bold text-base mb-1">Sub-Second Speed</h4>
                    <p class="text-sm text-muted-foreground">SSR rendering, edge caching, and lean bundles engineered for high Core Web Vitals and conversion lift.</p>
                  </div>
                </div>

                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-card/90 hover:border-brand-green/40 transition-colors">
                  <div class="size-11 bg-brand-green/10 rounded-xl flex items-center justify-center shrink-0">
                    <Code2 class="size-5 text-brand-green" />
                  </div>
                  <div>
                    <h4 class="font-display font-bold text-base mb-1">Bank-Grade Security &amp; Clean Architecture</h4>
                    <p class="text-sm text-muted-foreground">Encrypted databases, strict RBAC, and modular TypeScript codebases your team can scale effortlessly.</p>
                  </div>
                </div>

                <div class="flex items-start gap-4 p-4 rounded-2xl border border-border bg-card/90 hover:border-primary/40 transition-colors">
                  <div class="size-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock class="size-5 text-primary" />
                  </div>
                  <div>
                    <h4 class="font-display font-bold text-base mb-1">Weekly Friday Staging Builds</h4>
                    <p class="text-sm text-muted-foreground">No black-box timelines. Review working builds every single week and iterate with complete clarity.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Animated Stats -->
    <Stats />

    <!-- Shiprocket-Inspired Dynamic Interactive Platform Switcher -->
    <SiteDynamicShowcase />

    <!-- Shiprocket-Inspired Interactive Project & Cost Estimator -->
    <SiteProjectEstimator />

    <!-- Connected Software Ecosystem (WhatsApp, Meta, Facebook, Gmail, Razorpay, AWS...) -->
    <SiteBrandEcosystem />

    <!-- Shiprocket-Inspired High-Contrast Scale Telemetry Band -->
    <SiteScaleBand />

    <!-- NEW SECTION: Inside PacketVision Studio Photo Strip -->
    <section class="py-16 sm:py-20 bg-background border-b border-border overflow-hidden">
      <div class="container">
        <SiteReveal animation="fade-up">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
                Inside The Studio
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Real craft, real infrastructure, real people.
              </h2>
            </div>
            <NuxtLink to="/about" class="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline w-fit">
              Meet the founders <ArrowRight class="size-4" />
            </NuxtLink>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <SiteReveal v-for="(pic, idx) in studioGallery" :key="pic.title" animation="fade-up" :delay="idx * 70">
            <div class="group relative rounded-2xl overflow-hidden border border-border bg-card shadow-soft aspect-[4/3]">
              <img
                :src="pic.image"
                :alt="pic.alt"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div class="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <div class="font-display font-bold text-sm sm:text-base leading-snug">{{ pic.title }}</div>
                <div class="text-[11px] sm:text-xs text-white/80 mt-0.5">{{ pic.subtitle }}</div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Real Client Trust & Testimonials -->
    <section class="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div class="container max-w-6xl mx-auto">
        <SiteReveal animation="fade-up">
          <div class="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
              Verified Client Outcomes
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Real results from <span class="text-primary">real leaders.</span>
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground">
              Founders and CTOs trust us with their flagship mobile apps, web platforms, and mission-critical internal software.
            </p>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SiteReveal v-for="(item, i) in testimonials" :key="item.name" animation="fade-up" :delay="i * 100">
            <SiteSpotlightCard class="p-6 sm:p-7 h-full flex flex-col">
              <div class="flex items-center justify-between gap-3 mb-5">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-green/10 text-brand-green px-3 py-1 text-xs font-bold">
                  <LineChart class="size-3.5" />
                  {{ item.metric }}
                </span>
                <Quote class="size-5 text-muted-foreground/30" />
              </div>

              <div class="flex items-center gap-1 text-amber-500 mb-4">
                <Star v-for="n in 5" :key="n" class="size-3.5 fill-current" />
              </div>

              <p class="text-sm sm:text-base text-foreground/90 leading-relaxed mb-7 flex-1">
                “{{ item.quote }}”
              </p>

              <div class="flex items-center gap-3.5 pt-5 border-t border-border">
                <img
                  :src="item.avatar"
                  :alt="item.name"
                  class="size-12 rounded-full object-cover border border-border shrink-0"
                />
                <div>
                  <div class="font-display font-bold text-sm text-foreground">{{ item.name }}</div>
                  <div class="text-xs text-muted-foreground">{{ item.role }}</div>
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- 5-Phase Delivery Engine -->
    <section class="py-16 sm:py-20 lg:py-24 bg-surface border-y border-border overflow-hidden">
      <div class="container relative z-10">
        <SiteReveal animation="fade-up">
          <div class="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              5-Phase Delivery
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              How we bring your <span class="text-brand-red">vision to life.</span>
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground">
              A calm, predictable cycle engineered for speed, transparency, and zero surprises.
            </p>
          </div>
        </SiteReveal>

        <div class="relative max-w-6xl mx-auto">
          <div class="hidden lg:block absolute top-12 left-10 right-10 h-px bg-border"></div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
            <SiteReveal v-for="(step, i) in processSteps" :key="step.title" animation="fade-up" :delay="i * 90">
              <div class="group relative rounded-2xl border border-border bg-card p-6 h-full hover-lift transition-all duration-300 hover:border-primary/40">
                <div class="relative z-10 size-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110" :class="step.bg">
                  <component :is="step.icon" :class="['size-6', step.color]" />
                </div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Phase 0{{ i + 1 }}
                </div>
                <h3 class="font-display font-bold text-lg mb-2">{{ step.title }}</h3>
                <p class="text-sm text-muted-foreground leading-relaxed">{{ step.desc }}</p>
              </div>
            </SiteReveal>
          </div>

          <div class="text-center mt-10 sm:mt-12">
            <NuxtLink to="/process" class="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Explore our full delivery roadmap
              <ArrowRight class="size-4" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack Strip -->
    <section class="py-14 bg-background border-b border-border overflow-hidden">
      <div class="container">
        <div class="text-center mb-7">
          <span class="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Battle-Tested Technology Stack</span>
        </div>
        <div class="flex flex-wrap justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
          <div
            v-for="tech in techStack"
            :key="tech"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground/85 hover:border-primary/50 hover:text-primary transition-all duration-200"
          >
            <CheckCircle2 class="size-3.5 text-brand-green" />
            {{ tech }}
          </div>
        </div>
      </div>
    </section>

    <!-- Smooth FAQ Section -->
    <section class="py-16 sm:py-20 lg:py-24 bg-surface">
      <div class="container max-w-3xl mx-auto">
        <SiteReveal animation="fade-up">
          <div class="text-center mb-12">
            <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              Quick Answers
            </span>
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Frequently Asked Questions</h2>
            <p class="text-muted-foreground">Everything you need to know before kicking off with our team.</p>
          </div>
        </SiteReveal>

        <div class="space-y-3">
          <div
            v-for="(faq, i) in faqs"
            :key="i"
            class="bg-card border rounded-2xl overflow-hidden transition-all duration-300"
            :class="activeFaq === i ? 'border-primary/40 shadow-soft' : 'border-border'"
          >
            <button
              @click="activeFaq = activeFaq === i ? null : i"
              class="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-secondary/40 transition-colors"
            >
              <span class="font-display font-bold text-base sm:text-lg" :class="activeFaq === i ? 'text-primary' : 'text-foreground'">
                {{ faq.q }}
              </span>
              <ChevronDown
                class="size-5 text-muted-foreground shrink-0 transition-transform duration-300"
                :class="activeFaq === i ? 'rotate-180 text-primary' : ''"
              />
            </button>
            <div
              class="grid transition-all duration-300 ease-out"
              :class="activeFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
            >
              <div class="overflow-hidden">
                <div class="px-5 sm:px-6 pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/60 pt-4">
                  {{ faq.a }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Banner -->
    <section class="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div class="container max-w-5xl">
        <SiteReveal animation="scale">
          <div class="relative rounded-3xl border border-border bg-card overflow-hidden shadow-elegant">
            <div class="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div class="lg:col-span-7 p-7 sm:p-12 lg:p-14">
                <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-4">
                  Get Started
                </span>
                <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-5">
                  Ready to ship your <span class="text-gradient-brand">next flagship product?</span>
                </h2>
                <p class="text-base sm:text-lg text-muted-foreground mb-8 max-w-xl">
                  Book a free 20-minute architecture &amp; roadmap call with our founders. Clear answers, real timelines, zero sales fluff.
                </p>
                <div class="flex flex-col sm:flex-row gap-3.5">
                  <NuxtLink
                    to="/contact"
                    class="inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold bg-primary text-primary-foreground h-12 px-8 shadow-brand hover:-translate-y-0.5 transition-all"
                  >
                    Get a Free Consultation
                    <ArrowRight class="size-4" />
                  </NuxtLink>
                  <NuxtLink
                    to="/services"
                    class="inline-flex items-center justify-center rounded-full text-sm font-semibold border border-border bg-surface h-12 px-8 hover:bg-secondary transition-all"
                  >
                    Explore Services
                  </NuxtLink>
                </div>
              </div>
              <div class="lg:col-span-5 h-56 sm:h-64 lg:h-full min-h-[260px] relative overflow-hidden">
                <img
                  src="/images/growth-analytics-team.jpg"
                  alt="PacketVision team reviewing launch metrics"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-r from-card via-card/30 to-transparent lg:block hidden" />
              </div>
            </div>
          </div>
        </SiteReveal>
      </div>
    </section>

    <!-- Consultation Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-400 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-250 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div class="absolute inset-0 bg-background/80 backdrop-blur-md" @click="closeModal"></div>

          <div class="relative w-full max-w-lg bg-card border border-border shadow-elegant rounded-3xl overflow-hidden">
            <div class="h-40 sm:h-44 relative overflow-hidden">
              <img
                src="/images/mobile-app-showcase.jpg"
                alt="Mobile and web engineering consultation"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-black/30" />
              <button
                @click="closeModal"
                class="absolute top-4 right-4 size-9 flex items-center justify-center rounded-full bg-background/85 backdrop-blur text-foreground hover:bg-background transition-colors"
                aria-label="Close modal"
              >
                <X class="size-4" />
              </button>
              <div class="absolute bottom-4 left-6 inline-flex items-center gap-2 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold text-primary border border-border">
                <span class="size-2 rounded-full bg-brand-green animate-pulse"></span>
                Free Architecture Session
              </div>
            </div>

            <div class="p-6 sm:p-8">
              <h3 class="font-display text-2xl font-bold tracking-tight mb-2">Planning an App or Platform?</h3>
              <p class="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                Get a complimentary technical roadmap, integration plan (Meta, WhatsApp, Gmail, Payments), and fixed-scope quote.
              </p>

              <div class="flex flex-col sm:flex-row gap-3">
                <NuxtLink
                  to="/contact"
                  @click="closeModal"
                  class="flex-1 inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-5 shadow-brand transition-all"
                >
                  Get a Free Quote
                  <ArrowRight class="size-4" />
                </NuxtLink>
                <button
                  @click="closeModal"
                  class="flex-1 inline-flex items-center justify-center rounded-full text-sm font-medium border border-border bg-transparent hover:bg-secondary h-11 px-5 transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
