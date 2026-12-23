<script setup lang="ts">
import { ArrowRight, ShieldCheck } from 'lucide-vue-next'
import type { BrandKey } from '~/components/site/BrandIcon.vue'

const scaleMetrics = [
  { value: 50, suffix: '+', label: 'Products Launched', sub: 'Mobile, Web & Custom ERP' },
  { value: 30, suffix: '+', label: 'Growing Brands', sub: 'Startups to Enterprise' },
  { value: 99.98, decimals: 2, suffix: '%', label: 'Cloud Uptime', sub: 'AWS & GCP Auto-Scaling' },
  { value: 7, suffix: ' Days', label: 'Staging Cadence', sub: 'Live build every Friday' },
]

const orbitBrands: { name: string; icon: BrandKey }[] = [
  { name: 'WhatsApp', icon: 'whatsapp' },
  { name: 'Meta', icon: 'meta' },
  { name: 'Facebook', icon: 'facebook' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'Gmail', icon: 'gmail' },
  { name: 'Razorpay', icon: 'razorpay' },
  { name: 'Stripe', icon: 'stripe' },
  { name: 'AWS', icon: 'aws' },
]
</script>

<template>
  <section class="py-16 sm:py-20 lg:py-24 bg-[#0B1221] text-white relative overflow-hidden">
    <!-- Subtle luminous accents -->
    <div class="absolute -top-24 -left-24 size-96 rounded-full bg-primary/25 blur-[110px] pointer-events-none" />
    <div class="absolute -bottom-24 -right-24 size-96 rounded-full bg-brand-green/20 blur-[110px] pointer-events-none" />

    <div class="container max-w-6xl relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div class="lg:col-span-6 space-y-6">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <ShieldCheck class="size-3.5" />
            Built For High-Volume Reliability
          </span>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Infrastructure engineered for <span class="text-sky-400">zero-downtime scale.</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            From high-concurrency mobile APIs and Razorpay/Stripe webhooks to real-time WhatsApp &amp; Gmail automation queues—our systems run fast under peak demand.
          </p>

          <!-- Real Brand Chips on Dark Contrast Surface -->
          <div class="flex flex-wrap gap-2.5 pt-1">
            <div
              v-for="b in orbitBrands"
              :key="b.name"
              class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur px-3 py-1.5 text-xs font-semibold text-white"
            >
              <SiteBrandIcon :name="b.icon" size-class="size-4" />
              <span>{{ b.name }}</span>
            </div>
          </div>

          <div class="pt-2">
            <NuxtLink
              to="/contact"
              class="inline-flex items-center gap-2 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm h-12 px-7 transition-all hover:-translate-y-0.5"
            >
              Scale With Our Engineers
              <ArrowRight class="size-4" />
            </NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="(m, idx) in scaleMetrics"
              :key="m.label"
              class="rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-6 hover:border-sky-400/40 transition-colors"
            >
              <div class="font-display text-3xl sm:text-4xl font-extrabold text-white mb-1.5">
                <SiteAnimatedCounter :target="m.value" :suffix="m.suffix" :decimals="m.decimals || 0" :duration="1400 + idx * 150" />
              </div>
              <div class="text-sm font-bold text-sky-300">{{ m.label }}</div>
              <div class="text-xs text-slate-400 mt-1">{{ m.sub }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
