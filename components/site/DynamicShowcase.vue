<script setup lang="ts">
import { ref, computed } from 'vue'
import { Smartphone, Globe, Database, Megaphone, CheckCircle2, ArrowUpRight } from 'lucide-vue-next'
import type { BrandKey } from '~/components/site/BrandIcon.vue'

const pillars = [
  {
    id: 'mobile',
    badge: '01 • Mobile Apps',
    title: 'Android & iOS Apps Built for Daily Habit',
    desc: 'Launch sleek native and cross-platform mobile apps with biometric sign-in, offline sync, and automated Play Store & App Store release pipelines.',
    icon: Smartphone,
    image: '/images/mobile-app-showcase.jpg',
    imageAlt: 'Hands holding sleek smartphone running PacketVision analytics app',
    stat: '4.9★ Avg Store Rating',
    brands: ['android', 'apple', 'whatsapp', 'razorpay'] as BrandKey[],
    points: [
      '60fps React Native, Flutter, Swift & Kotlin engineering',
      'Instant WhatsApp OTP, push alerts & GPS tracking',
      'One-tap UPI, Razorpay & Stripe in-app checkout',
    ],
    link: '/services/mobile',
  },
  {
    id: 'web',
    badge: '02 • Web & SaaS',
    title: 'Sub-Second Enterprise Web & SaaS Portals',
    desc: 'SEO-first marketing sites, executive dashboards, and multi-tenant SaaS platforms built on Vue 3, Nuxt 3, and React for instant page transitions.',
    icon: Globe,
    image: '/images/web-platform-workspace.jpg',
    imageAlt: 'Dual-display enterprise SaaS analytics workstation',
    stat: '99/100 Core Web Vitals',
    brands: ['google', 'gmail', 'stripe', 'aws'] as BrandKey[],
    points: [
      'Server-side rendering (SSR) & Schema.org technical SEO',
      'Real-time data charts, exports & customer portals',
      'Zero-downtime global CDN & edge caching',
    ],
    link: '/services/web',
  },
  {
    id: 'custom',
    badge: '03 • Custom CRM & Billing',
    title: 'Tailored Internal Tools That Eliminate Spreadsheets',
    desc: 'Automate sales pipelines, recurring GST invoicing, attendance tracking, and approval flows in one bespoke system shaped around your team.',
    icon: Database,
    image: '/images/enterprise-operations.jpg',
    imageAlt: 'Operations and finance leaders reviewing custom CRM dashboard',
    stat: '-64% Manual Admin Work',
    brands: ['gmail', 'hubspot', 'razorpay', 'stripe'] as BrandKey[],
    points: [
      'Granular Role-Based Access Control (RBAC) for teams',
      'Automated Gmail invoice dispatch & payment tracking',
      'Seamless migration from legacy Excel or SQL systems',
    ],
    link: '/services/custom',
  },
  {
    id: 'growth',
    badge: '04 • Meta, WhatsApp & Gmail',
    title: 'Connected Omnichannel Funnels That Convert',
    desc: 'Turn ad clicks and inquiries into closed revenue with official WhatsApp Business API bots, Facebook Lead Ads sync, and Meta Conversion API.',
    icon: Megaphone,
    image: '/images/crm-messaging-desk.jpg',
    imageAlt: 'Operations specialist managing WhatsApp, Meta, and Gmail threads',
    stat: '+34% Funnel Conversion',
    brands: ['whatsapp', 'meta', 'facebook', 'instagram', 'gmail'] as BrandKey[],
    points: [
      'Instant WhatsApp & Gmail automated lead responses',
      'Server-side Meta CAPI attribution with zero pixel drop',
      'Instagram DM & comment-to-checkout automation',
    ],
    link: '/services/growth',
  },
]

const activeIndex = ref(0)
const current = computed(() => pillars[activeIndex.value])
</script>

<template>
  <section class="py-16 sm:py-20 lg:py-24 bg-background relative overflow-hidden">
    <div class="container max-w-6xl">
      <SiteReveal animation="fade-up">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div class="max-w-2xl">
            <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
              Interactive Platform Tour
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              One engineering partner for <span class="text-primary">every growth stage.</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base text-muted-foreground max-w-md">
            Explore how our four core engineering tracks work together seamlessly from prototype to scale.
          </p>
        </div>
      </SiteReveal>

      <!-- Shiprocket-Style Interactive Pillar Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
        <button
          v-for="(p, idx) in pillars"
          :key="p.id"
          @click="activeIndex = idx"
          :class="[
            'shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-300',
            activeIndex === idx
              ? 'bg-primary text-primary-foreground border-primary shadow-brand'
              : 'bg-surface text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
          ]"
        >
          <component :is="p.icon" class="size-4" />
          <span>{{ p.badge }}</span>
        </button>
      </div>

      <!-- Dynamic Animated Showcase Panel -->
      <div class="rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
        <transition
          mode="out-in"
          enter-active-class="transition duration-350 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div :key="current.id" class="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div class="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-6">
              <div class="inline-flex items-center gap-2 rounded-full bg-brand-green/10 text-brand-green px-3 py-1 text-xs font-bold">
                {{ current.stat }}
              </div>
              <h3 class="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {{ current.title }}
              </h3>
              <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {{ current.desc }}
              </p>

              <ul class="space-y-3">
                <li v-for="pt in current.points" :key="pt" class="flex items-start gap-2.5 text-sm font-medium text-foreground/90">
                  <CheckCircle2 class="size-4 text-brand-green shrink-0 mt-0.5" />
                  <span>{{ pt }}</span>
                </li>
              </ul>

              <div class="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border/70">
                <div class="flex items-center gap-2">
                  <div
                    v-for="b in current.brands"
                    :key="b"
                    class="size-8 rounded-xl border border-border bg-surface flex items-center justify-center p-1.5"
                  >
                    <SiteBrandIcon :name="b" size-class="size-4" />
                  </div>
                </div>
                <NuxtLink :to="current.link" class="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                  Explore Track <ArrowUpRight class="size-4" />
                </NuxtLink>
              </div>
            </div>

            <div class="lg:col-span-6 p-3 sm:p-5 bg-surface/60 h-full flex items-center">
              <div class="relative w-full overflow-hidden rounded-2xl border border-border aspect-[16/11] shadow-soft">
                <img
                  :src="current.image"
                  :alt="current.imageAlt"
                  class="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>
