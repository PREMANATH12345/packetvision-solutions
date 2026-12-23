<script setup lang="ts">
import { ref, watch } from 'vue'
import { ChevronDown, MessageCircleQuestion, ArrowRight } from 'lucide-vue-next'

const categories = ["Process & Timeline", "Pricing & Engagement", "Technology & Stack"]
const activeCategory = ref(categories[0])

const faqs = [
  {
    category: "Process & Timeline",
    q: "How long does a typical project take to launch?",
    a: "A focused MVP or marketing web platform typically launches in 3–5 weeks. Full mobile applications or custom multi-tenant systems take 6–12 weeks—with weekly Friday staging links from week one."
  },
  {
    category: "Process & Timeline",
    q: "How involved do I need to be during development?",
    a: "We respect your calendar. We hold a focused Discovery session at kickoff, then send weekly Friday staging demos with a short async or 30-minute review sync. We handle all architecture and engineering internally."
  },
  {
    category: "Process & Timeline",
    q: "What happens after the project goes live?",
    a: "We offer flexible monthly retainers for managed cloud ops, OS updates (iOS/Android), security patches, and new feature iterations—or a smooth 14-day handover if your in-house team takes over."
  },
  {
    category: "Pricing & Engagement",
    q: "How do you price your projects?",
    a: "Web platforms start from ₹5,000, mobile apps from ₹10,000, and custom enterprise platforms are quoted on a clear fixed-scope milestone basis or predictable monthly retainer—never surprise hourly padding."
  },
  {
    category: "Pricing & Engagement",
    q: "Do you offer hybrid partnerships for early-stage startups?",
    a: "Occasionally we consider selective hybrid models for high-conviction founding teams, though most engagements operate on transparent fixed-scope milestones or monthly retainers."
  },
  {
    category: "Technology & Stack",
    q: "Can you integrate WhatsApp, Meta, Facebook, Instagram, and Gmail?",
    a: "Yes. We build official WhatsApp Business API notifications and bots, Meta CAPI & Facebook Lead Ads CRM sync, Instagram Graph automations, and Gmail / Google Workspace email dispatch."
  },
  {
    category: "Technology & Stack",
    q: "Are the websites you build SEO optimized?",
    a: "Yes. Technical SEO is engineered in from day one—Server-Side Rendering (SSR), Schema.org JSON-LD markup, semantic HTML, Core Web Vitals optimization, and sub-second page loads."
  },
  {
    category: "Technology & Stack",
    q: "Who owns the code once the project is finished?",
    a: "You do. Upon final milestone completion, 100% of the Intellectual Property and GitHub source repositories transfer directly to your organization with zero lock-in."
  }
];

useSeoMeta({
  title: 'Frequently Asked Questions — PacketVision',
  description: 'Clear answers about PacketVision timelines, mobile & web pricing, source code ownership, and WhatsApp, Meta, Facebook, and Gmail integrations.',
  ogTitle: 'FAQ — PacketVision Solutions',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/faq' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    }
  ]
})

const activeIndex = ref<number | null>(0)

watch(activeCategory, () => {
  activeIndex.value = 0
})

const toggleAccordion = (index: number) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <div class="overflow-hidden bg-background">
    <section class="relative pt-28 pb-14 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-20 border-b border-border bg-surface">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
      <div class="container relative z-10 text-center max-w-3xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-primary/10 mb-6 shadow-soft text-primary">
          <MessageCircleQuestion class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5">
          Clear answers to <br />
          <span class="text-brand-red">complex questions.</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed">
          Everything you need to know about our engineering standards, pricing models, and how we deliver world-class software.
        </p>
      </div>
    </section>

    <section class="relative py-16 sm:py-20 lg:py-24">
      <div class="container max-w-4xl">
        <div class="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-10">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="activeCategory = cat"
            :class="['shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border',
              activeCategory === cat
                ? 'bg-primary text-primary-foreground border-primary shadow-brand'
                : 'bg-surface text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <div class="space-y-3.5">
          <div
            v-for="(faq, index) in faqs.filter(f => f.category === activeCategory)"
            :key="faq.q"
            class="border rounded-2xl bg-card overflow-hidden transition-all duration-300"
            :class="activeIndex === index ? 'border-primary/40 shadow-soft' : 'border-border'"
          >
            <button
              @click="toggleAccordion(index)"
              class="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-secondary/40 transition-colors focus:outline-none"
            >
              <h3 class="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight pr-6" :class="{ 'text-primary': activeIndex === index }">
                {{ faq.q }}
              </h3>
              <ChevronDown
                class="size-5 shrink-0 text-muted-foreground transition-transform duration-300"
                :class="{ 'rotate-180 text-primary': activeIndex === index }"
              />
            </button>

            <div
              class="grid transition-all duration-300 ease-out"
              :class="activeIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
            >
              <div class="overflow-hidden">
                <div class="px-5 sm:px-6 pb-6 text-muted-foreground leading-relaxed text-sm sm:text-base border-t border-border/60 pt-4">
                  {{ faq.a }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <SiteSpotlightCard class="mt-14 p-7 sm:p-10 text-center bg-surface">
          <h4 class="font-display text-2xl font-extrabold mb-2">Still have questions?</h4>
          <p class="text-muted-foreground mb-6">Speak directly with our senior engineering founders about your product.</p>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 shadow-brand transition-all">
            Get in touch
            <ArrowRight class="size-4" />
          </NuxtLink>
        </SiteSpotlightCard>
      </div>
    </section>
  </div>
</template>
