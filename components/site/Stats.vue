<script setup lang="ts">
import { Rocket, Users, Layers, ShieldCheck } from 'lucide-vue-next'

const stats = [
  {
    value: 50,
    suffix: "+",
    label: "Products shipped",
    sub: "Web, iOS, Android & Custom ERP",
    color: "text-primary",
    icon: Rocket,
  },
  {
    value: 30,
    suffix: "+",
    label: "Trusted partners",
    sub: "Startups & enterprise teams",
    color: "text-brand-red",
    icon: Users,
  },
  {
    value: 12,
    suffix: "+",
    label: "Stacks mastered",
    sub: "Cloud-native modern tooling",
    color: "text-brand-green",
    icon: Layers,
  },
  {
    value: 99.9,
    decimals: 1,
    suffix: "%",
    label: "Uptime delivered",
    sub: "Zero-downtime CI/CD pipelines",
    color: "text-primary",
    icon: ShieldCheck,
  },
];
</script>

<template>
  <section class="relative py-16 lg:py-20 border-y border-border bg-surface/70">
    <div class="container">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <SiteSpotlightCard
          v-for="(s, i) in stats"
          :key="s.label"
          class="p-6 lg:p-8 text-center"
        >
          <div class="inline-flex size-10 items-center justify-center rounded-xl bg-secondary/80 text-muted-foreground mb-4 group-hover:scale-110 transition-transform duration-300">
            <component :is="s.icon" :class="['size-5', s.color]" />
          </div>
          <div :class="['font-display text-4xl md:text-5xl font-bold tracking-tighter', s.color]">
            <SiteAnimatedCounter :target="s.value" :suffix="s.suffix" :decimals="s.decimals || 0" :duration="1400 + i * 150" />
          </div>
          <div class="mt-2 text-xs uppercase tracking-wider text-foreground font-bold">
            {{ s.label }}
          </div>
          <p class="mt-1 text-xs text-muted-foreground">
            {{ s.sub }}
          </p>
        </SiteSpotlightCard>
      </div>
    </div>
  </section>
</template>
