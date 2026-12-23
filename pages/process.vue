<script setup lang="ts">
import { Users, Zap, Eye, Layers, Rocket, CheckCircle2, ArrowRight } from "lucide-vue-next";

useSeoMeta({
  title: 'Delivery Process — 5-Phase Engineering Engine | PacketVision',
  description: 'Explore our transparent 5-phase software delivery framework: Discovery, Architecture R&D, Interactive Prototype, Weekly Friday Staging Drops, and Launch.',
  ogTitle: 'PacketVision 5-Phase Delivery Engine',
  ogImage: '/images/studio-collaboration.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/process' }]
})

const processSteps = [
  {
    id: "client-details",
    title: "Phase 01: Discovery & Specification",
    tag: "Day 1–3",
    icon: Users,
    textClass: "text-primary",
    bgClass: "bg-primary/10",
    badgeClass: "text-primary border-primary/30 bg-primary/5",
    dotClass: "bg-primary",
    description: "We gather in-depth technical and business requirements—mapping user personas, edge cases, and integration points into a crystal-clear blueprint.",
    outcomes: ["Project Specification Document", "User Flow & Data Mapping", "Fixed-Scope Milestone Plan"]
  },
  {
    id: "rnd",
    title: "Phase 02: Architecture & R&D",
    tag: "Week 1",
    icon: Zap,
    textClass: "text-brand-red",
    bgClass: "bg-brand-red/10",
    badgeClass: "text-brand-red border-brand-red/30 bg-brand-red/5",
    dotClass: "bg-brand-red",
    description: "Our senior architects design your database schema, API contracts, security model, and cloud topology to ensure long-term scalability.",
    outcomes: ["Technical Architecture Plan", "Stack & Infrastructure Setup", "Core Risk Prototyping"]
  },
  {
    id: "demo",
    title: "Phase 03: Interactive Prototype",
    tag: "Week 2",
    icon: Eye,
    textClass: "text-brand-green",
    bgClass: "bg-brand-green/10",
    badgeClass: "text-brand-green border-brand-green/30 bg-brand-green/5",
    dotClass: "bg-brand-green",
    description: "Before full engineering scale-up, you click through an interactive prototype to validate UX flows, visual hierarchy, and key screens.",
    outcomes: ["Clickable UX Prototype", "Design System Tokens", "Stakeholder Sign-Off"]
  },
  {
    id: "milestones",
    title: "Phase 04: Weekly Friday Staging Drops",
    tag: "Weeks 3–6",
    icon: Layers,
    textClass: "text-primary",
    bgClass: "bg-primary/10",
    badgeClass: "text-primary border-primary/30 bg-primary/5",
    dotClass: "bg-primary",
    description: "Every Friday you receive a live staging build to test actual shipped modules. Continuous feedback keeps your launch on schedule with zero surprises.",
    outcomes: ["Weekly Live Staging Links", "Automated Integration Tests", "Performance Profiling"]
  },
  {
    id: "completion",
    title: "Phase 05: Production Launch & Handover",
    tag: "Week 7+",
    icon: Rocket,
    textClass: "text-brand-red",
    bgClass: "bg-brand-red/10",
    badgeClass: "text-brand-red border-brand-red/30 bg-brand-red/5",
    dotClass: "bg-brand-red",
    description: "Zero-downtime deployment to App Stores or Cloud, complete with full GitHub repository transfer, technical docs, and optional ongoing retainers.",
    outcomes: ["100% Source Code Handover", "Technical Documentation", "Production Monitoring Setup"]
  }
];
</script>

<template>
  <div class="overflow-hidden bg-background">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 border-b border-border bg-surface">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
      <div class="container relative z-10 text-center max-w-3xl mx-auto animate-fade-up">
        <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-4">
          How We Operate
        </span>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          A calm, predictable <br />
          <span class="text-brand-green">delivery engine.</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed mb-10">
          We replaced chaotic agency guesswork with a transparent 5-phase framework. You always know what ships next and when.
        </p>
        <div class="rounded-2xl sm:rounded-3xl border border-border bg-card p-2 shadow-elegant max-w-3xl mx-auto">
          <img
            src="/images/studio-collaboration.jpg"
            alt="PacketVision engineering sprint planning"
            class="w-full rounded-xl sm:rounded-2xl aspect-[16/9] object-cover"
          />
        </div>
      </div>
    </section>

    <section class="relative py-16 sm:py-20 lg:py-28">
      <div class="container max-w-5xl">
        <div class="relative">
          <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2"></div>

          <div class="space-y-12 md:space-y-20">
            <SiteReveal
              v-for="(step, index) in processSteps"
              :key="step.id"
              :animation="index % 2 === 0 ? 'fade-left' : 'fade-right'"
              class="relative"
            >
              <div class="relative flex flex-col md:flex-row items-center gap-6 lg:gap-14 group">
                <div class="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-12 rounded-full bg-background border-4 border-card shadow-elegant items-center justify-center z-10 transition-transform duration-500 group-hover:scale-110">
                  <div :class="['size-4 rounded-full', step.dotClass]"></div>
                </div>

                <div :class="['w-full md:w-1/2', index % 2 === 0 ? 'md:pr-10' : 'md:order-2 md:pl-10']">
                  <SiteSpotlightCard class="p-6 sm:p-8">
                    <div class="flex items-center justify-between gap-3 mb-5">
                      <span :class="['inline-block text-[11px] uppercase tracking-wider border px-3 py-1 rounded-full font-bold', step.badgeClass]">
                        {{ step.tag }}
                      </span>
                      <div :class="['size-10 rounded-xl flex items-center justify-center', step.bgClass, step.textClass]">
                        <component :is="step.icon" class="size-5" />
                      </div>
                    </div>

                    <h3 class="font-display text-xl sm:text-2xl font-bold tracking-tight mb-3 group-hover:text-primary transition-colors">
                      {{ step.title }}
                    </h3>
                    <p class="text-muted-foreground leading-relaxed mb-6 text-sm sm:text-base">
                      {{ step.description }}
                    </p>

                    <div class="p-4 rounded-xl border border-border bg-surface-muted/70">
                      <h4 class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">Key Deliverables</h4>
                      <ul class="space-y-2">
                        <li v-for="outcome in step.outcomes" :key="outcome" class="flex items-start gap-2 text-sm font-medium">
                          <CheckCircle2 :class="['size-4 shrink-0 mt-0.5', step.textClass]" />
                          {{ outcome }}
                        </li>
                      </ul>
                    </div>
                  </SiteSpotlightCard>
                </div>

                <div :class="['hidden md:block w-1/2', index % 2 === 0 ? 'md:order-2' : '']"></div>
              </div>
            </SiteReveal>
          </div>
        </div>

        <div class="mt-16 sm:mt-20 text-center">
          <NuxtLink to="/contact" class="inline-flex items-center justify-center gap-2 rounded-full text-base font-bold bg-primary text-primary-foreground h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
            Kick Off Phase 01 Today
            <ArrowRight class="size-4" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
