<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import type { BrandKey } from '~/components/site/BrandIcon.vue'

interface IntegrationItem {
  name: string
  icon: BrandKey
  category: 'Meta & Messaging' | 'Email & Cloud' | 'Payments & CRM' | 'Mobile & Code'
  tag: string
  desc: string
}

const categories = ['All Apps', 'Meta & Messaging', 'Email & Cloud', 'Payments & CRM', 'Mobile & Code'] as const
const activeCategory = ref<(typeof categories)[number]>('All Apps')

const integrations: IntegrationItem[] = [
  {
    name: 'WhatsApp Business API',
    icon: 'whatsapp',
    category: 'Meta & Messaging',
    tag: 'Verified Flows',
    desc: 'Automated order alerts, OTP verification, and AI customer support bots right inside WhatsApp.',
  },
  {
    name: 'Meta Business & CAPI',
    icon: 'meta',
    category: 'Meta & Messaging',
    tag: 'Server-Side Sync',
    desc: 'Direct Meta Conversion API & catalog syncing for accurate ad attribution without cookie loss.',
  },
  {
    name: 'Facebook & Lead Ads',
    icon: 'facebook',
    category: 'Meta & Messaging',
    tag: 'Instant CRM Sync',
    desc: 'Capture Facebook Lead Ads in real time straight into your custom CRM and trigger instant replies.',
  },
  {
    name: 'Instagram Graph API',
    icon: 'instagram',
    category: 'Meta & Messaging',
    tag: 'DM Automation',
    desc: 'Turn Instagram comments and DMs into automated product journeys and tracked conversions.',
  },
  {
    name: 'Gmail & Google Workspace',
    icon: 'gmail',
    category: 'Email & Cloud',
    tag: 'OAuth & SMTP',
    desc: 'Bi-directional Gmail inbox sync, automated invoice dispatch, and Google Calendar scheduling.',
  },
  {
    name: 'Google Cloud & Maps',
    icon: 'google',
    category: 'Email & Cloud',
    tag: 'Cloud & Geo',
    desc: 'High-availability GCP workloads, Google OAuth SSO, and real-time fleet location tracking.',
  },
  {
    name: 'Razorpay Subscriptions',
    icon: 'razorpay',
    category: 'Payments & CRM',
    tag: 'UPI & Cards',
    desc: 'Automated GST invoicing, UPI AutoPay mandates, webhooks, and instant payout reconciliation.',
  },
  {
    name: 'Stripe Global Billing',
    icon: 'stripe',
    category: 'Payments & CRM',
    tag: 'Multi-Currency',
    desc: 'SaaS subscription tiers, metered billing, and PCI-compliant global checkout experiences.',
  },
  {
    name: 'HubSpot & Custom CRM',
    icon: 'hubspot',
    category: 'Payments & CRM',
    tag: '2-Way Pipeline',
    desc: 'Sync contacts, deals, and billing status seamlessly between your app and sales team.',
  },
  {
    name: 'Android Native & Play',
    icon: 'android',
    category: 'Mobile & Code',
    tag: 'Kotlin & Flutter',
    desc: 'Smooth 60fps Android experiences with Play Console compliance and biometric security.',
  },
  {
    name: 'Apple iOS & App Store',
    icon: 'apple',
    category: 'Mobile & Code',
    tag: 'Swift & React Native',
    desc: 'Pixel-crisp iOS apps with Apple Pay, Push Notifications, and seamless App Store review.',
  },
  {
    name: 'AWS & Slack Ops',
    icon: 'aws',
    category: 'Email & Cloud',
    tag: '99.98% Uptime',
    desc: 'Auto-scaling AWS cloud infrastructure paired with instant Slack engineering telemetry alerts.',
  },
]

const filtered = computed(() => {
  if (activeCategory.value === 'All Apps') return integrations
  return integrations.filter((item) => item.category === activeCategory.value)
})
</script>

<template>
  <section class="py-16 sm:py-20 lg:py-24 bg-surface border-y border-border relative overflow-hidden">
    <div class="container relative z-10">
      <SiteReveal animation="fade-up">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div class="max-w-2xl">
            <span class="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              Connected Software Ecosystem
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Your apps, seamlessly wired to the <span class="text-primary">tools your team already uses.</span>
            </h2>
          </div>
          <p class="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            From Meta, WhatsApp, Facebook, and Instagram to Gmail, Razorpay, Stripe, and AWS—we build clean official API integrations without fragile glue code.
          </p>
        </div>
      </SiteReveal>

      <!-- Responsive Category Filter Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="activeCategory = cat"
          :class="[
            'shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200',
            activeCategory === cat
              ? 'bg-primary text-primary-foreground border-primary shadow-brand'
              : 'bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Adaptive Responsive Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        <SiteSpotlightCard
          v-for="item in filtered"
          :key="item.name"
          class="p-5 sm:p-6 flex flex-col justify-between transition-all duration-300"
        >
          <div>
            <div class="flex items-start justify-between gap-3 mb-4">
              <div class="size-12 rounded-2xl border border-border bg-surface flex items-center justify-center p-2.5 shadow-soft group-hover:scale-110 transition-transform duration-300">
                <SiteBrandIcon :name="item.icon" size-class="size-7" />
              </div>
              <span class="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {{ item.tag }}
              </span>
            </div>
            <h3 class="font-display font-bold text-base sm:text-lg text-foreground mb-1.5">{{ item.name }}</h3>
            <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">{{ item.desc }}</p>
          </div>
          <NuxtLink
            to="/contact"
            class="mt-5 pt-3.5 border-t border-border/70 inline-flex items-center justify-between text-xs font-semibold text-primary hover:underline"
          >
            <span>Integrate with your stack</span>
            <ArrowUpRight class="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </NuxtLink>
        </SiteSpotlightCard>
      </div>
    </div>
  </section>
</template>
