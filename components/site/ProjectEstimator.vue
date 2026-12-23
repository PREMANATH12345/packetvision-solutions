<script setup lang="ts">
import { ref, computed } from 'vue'
import { Calculator, Clock, CheckCircle2, ArrowRight, Sparkles, Layers } from 'lucide-vue-next'
import type { BrandKey } from '~/components/site/BrandIcon.vue'

interface SolutionOption {
  id: string
  label: string
  baseWeeks: [number, number]
  basePrice: string
  sprints: number
  deliverables: string[]
  contactType: string
}

const solutions: SolutionOption[] = [
  {
    id: 'mobile',
    label: 'Mobile App (Android & iOS)',
    baseWeeks: [5, 8],
    basePrice: '₹10,000',
    sprints: 6,
    deliverables: ['React Native / Flutter Build', 'Play Store & App Store Ready', 'Push Notifications & Auth'],
    contactType: 'Mobile App (Android & iOS)',
  },
  {
    id: 'web',
    label: 'Enterprise Web / SaaS',
    baseWeeks: [3, 5],
    basePrice: '₹5,000',
    sprints: 4,
    deliverables: ['Nuxt 3 / React SSR Frontend', '99/100 Core Web Vitals & SEO', 'Admin & Customer Portal'],
    contactType: 'Enterprise Web Platform / SaaS',
  },
  {
    id: 'custom',
    label: 'Custom CRM, Billing & ERP',
    baseWeeks: [6, 10],
    basePrice: 'Custom Scope',
    sprints: 8,
    deliverables: ['Role-Based Access (RBAC)', 'Automated GST / Billing Engine', 'Live Reports & Export'],
    contactType: 'Custom Software (CRM / Billing / ERP)',
  },
  {
    id: 'growth',
    label: 'WhatsApp, Meta & Gmail Sync',
    baseWeeks: [2, 4],
    basePrice: 'Custom Scope',
    sprints: 3,
    deliverables: ['WhatsApp Business API Bot', 'Meta CAPI & FB Lead Ads Sync', 'Automated Gmail Dispatch'],
    contactType: 'WhatsApp, Meta, Facebook & Gmail Integration',
  },
]

const tiers = [
  { id: 'mvp', label: 'MVP Launch', multiplier: 0, desc: 'Core features to launch fast' },
  { id: 'scale', label: 'Full Production', multiplier: 2, desc: 'Store release + full analytics' },
  { id: 'enterprise', label: 'Enterprise Multi-Tenant', multiplier: 4, desc: 'High scale + custom SLA' },
]

const addonOptions: { id: string; label: string; icon: BrandKey; weeks: number }[] = [
  { id: 'whatsapp', label: 'WhatsApp API', icon: 'whatsapp', weeks: 1 },
  { id: 'meta', label: 'Meta & FB CAPI', icon: 'meta', weeks: 1 },
  { id: 'gmail', label: 'Gmail Workspace', icon: 'gmail', weeks: 0 },
  { id: 'razorpay', label: 'Razorpay / Stripe', icon: 'razorpay', weeks: 1 },
]

const selectedSolutionId = ref('mobile')
const selectedTierId = ref('scale')
const selectedAddons = ref<string[]>(['whatsapp', 'razorpay'])

const toggleAddon = (id: string) => {
  if (selectedAddons.value.includes(id)) {
    selectedAddons.value = selectedAddons.value.filter(a => a !== id)
  } else {
    selectedAddons.value.push(id)
  }
}

const activeSolution = computed(() => solutions.find(s => s.id === selectedSolutionId.value) || solutions[0])
const activeTier = computed(() => tiers.find(t => t.id === selectedTierId.value) || tiers[1])

const estimatedTimeline = computed(() => {
  const extraAddonWeeks = addonOptions
    .filter(a => selectedAddons.value.includes(a.id))
    .reduce((acc, item) => acc + item.weeks, 0)
  const min = activeSolution.value.baseWeeks[0] + activeTier.value.multiplier + Math.floor(extraAddonWeeks / 2)
  const max = activeSolution.value.baseWeeks[1] + activeTier.value.multiplier + extraAddonWeeks
  return `${min}–${max} Weeks`
})

const estimatedPrice = computed(() => {
  if (selectedSolutionId.value === 'mobile' && selectedTierId.value === 'scale') return '₹20,000'
  if (selectedSolutionId.value === 'mobile' && selectedTierId.value === 'enterprise') return 'Custom Scale'
  if (selectedSolutionId.value === 'web' && selectedTierId.value === 'enterprise') return 'Custom Scope'
  return activeSolution.value.basePrice
})

const weeklyDrops = computed(() => {
  return activeSolution.value.sprints + activeTier.value.multiplier
})

const contactHref = computed(() => {
  return `/contact?type=${encodeURIComponent(activeSolution.value.contactType)}`
})
</script>

<template>
  <section class="py-16 sm:py-20 lg:py-24 bg-surface border-y border-border relative overflow-hidden">
    <div class="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
    <div class="container max-w-6xl relative z-10">
      <SiteReveal animation="fade-up">
        <div class="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
            <Calculator class="size-3.5" />
            Interactive Scope &amp; Timeline Estimator
          </span>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
            Plan your launch timeline <span class="text-primary">in seconds.</span>
          </h2>
          <p class="text-sm sm:text-base text-muted-foreground">
            Select what you're building and the software integrations you need to get an instant build estimate—no login required.
          </p>
        </div>
      </SiteReveal>

      <div class="rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <!-- Left Interactive Controls -->
          <div class="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7 border-b lg:border-b-0 lg:border-r border-border">
            <!-- Step 1: Solution Type -->
            <div>
              <label class="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">
                1. What are you building?
              </label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  v-for="sol in solutions"
                  :key="sol.id"
                  @click="selectedSolutionId = sol.id"
                  :class="[
                    'p-3.5 rounded-xl border text-left text-sm font-semibold transition-all duration-200 flex items-center justify-between',
                    selectedSolutionId === sol.id
                      ? 'border-primary bg-primary/5 text-primary shadow-soft'
                      : 'border-border bg-surface/50 text-foreground hover:border-primary/40'
                  ]"
                >
                  <span>{{ sol.label }}</span>
                  <span
                    :class="[
                      'size-4 rounded-full border flex items-center justify-center shrink-0',
                      selectedSolutionId === sol.id ? 'border-primary bg-primary' : 'border-muted-foreground/40'
                    ]"
                  >
                    <span v-if="selectedSolutionId === sol.id" class="size-1.5 rounded-full bg-white" />
                  </span>
                </button>
              </div>
            </div>

            <!-- Step 2: Build Scale -->
            <div>
              <label class="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">
                2. Target Scale
              </label>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  v-for="tier in tiers"
                  :key="tier.id"
                  @click="selectedTierId = tier.id"
                  :class="[
                    'p-3.5 rounded-xl border text-left transition-all duration-200',
                    selectedTierId === tier.id
                      ? 'border-primary bg-primary/5 shadow-soft'
                      : 'border-border bg-surface/50 hover:border-primary/40'
                  ]"
                >
                  <div class="text-sm font-bold" :class="selectedTierId === tier.id ? 'text-primary' : 'text-foreground'">
                    {{ tier.label }}
                  </div>
                  <div class="text-[11px] text-muted-foreground mt-0.5">{{ tier.desc }}</div>
                </button>
              </div>
            </div>

            <!-- Step 3: Software Integrations -->
            <div>
              <label class="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">
                3. Include Software &amp; API Integrations
              </label>
              <div class="flex flex-wrap gap-2.5">
                <button
                  v-for="addon in addonOptions"
                  :key="addon.id"
                  @click="toggleAddon(addon.id)"
                  :class="[
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                    selectedAddons.includes(addon.id)
                      ? 'border-brand-green bg-brand-green/10 text-foreground shadow-soft'
                      : 'border-border bg-surface/60 text-muted-foreground hover:text-foreground'
                  ]"
                >
                  <SiteBrandIcon :name="addon.icon" size-class="size-4" />
                  <span>{{ addon.label }}</span>
                  <CheckCircle2 v-if="selectedAddons.includes(addon.id)" class="size-3.5 text-brand-green" />
                </button>
              </div>
            </div>
          </div>

          <!-- Right Dynamic Estimate Output -->
          <div class="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-surface/70 flex flex-col justify-between gap-6">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-bold uppercase tracking-wider text-primary">Live Estimate</span>
                <span class="inline-flex items-center gap-1 text-[11px] font-bold text-brand-green">
                  <Sparkles class="size-3.5" />
                  Updated live
                </span>
              </div>

              <div class="grid grid-cols-2 gap-4 mb-6">
                <div class="rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div class="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground mb-1">
                    <Clock class="size-3.5 text-primary" />
                    Est. Launch
                  </div>
                  <div class="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
                    {{ estimatedTimeline }}
                  </div>
                </div>

                <div class="rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <div class="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground mb-1">
                    <Layers class="size-3.5 text-brand-green" />
                    Starting From
                  </div>
                  <div class="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                    {{ estimatedPrice }}
                  </div>
                </div>
              </div>

              <div class="rounded-2xl border border-border bg-card p-4 mb-6">
                <div class="text-xs font-bold text-foreground mb-2.5">
                  Includes {{ weeklyDrops }} Weekly Friday Staging Drops:
                </div>
                <ul class="space-y-2">
                  <li v-for="del in activeSolution.deliverables" :key="del" class="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <CheckCircle2 class="size-4 text-brand-green shrink-0" />
                    <span>{{ del }}</span>
                  </li>
                  <li class="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <CheckCircle2 class="size-4 text-brand-green shrink-0" />
                    <span>100% Source Code &amp; IP Ownership</span>
                  </li>
                </ul>
              </div>
            </div>

            <NuxtLink
              :to="contactHref"
              class="group inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 shadow-brand transition-all hover:-translate-y-0.5 w-full"
            >
              Lock This Roadmap &amp; Get Quote
              <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
