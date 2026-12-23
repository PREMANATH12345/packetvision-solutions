<script setup lang="ts">
import { Zap, Shield, Headphones, Wallet, Sparkles, Cpu, Linkedin, ArrowRight, ShieldCheck } from "lucide-vue-next";

useSeoMeta({
  title: 'About PacketVision — Senior Software Engineering Studio',
  description: 'Meet the founders and senior engineering principles behind PacketVision Solutions—delivering high-speed apps, enterprise web platforms, and custom software.',
  ogTitle: 'About PacketVision — Meet the Engineers',
  ogImage: '/images/studio-collaboration.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/about' }]
})

const whyUsItems = [
  { icon: Zap, title: "Built for speed", desc: "We enforce strict performance budgets with SSR, Edge caching, CDN delivery, and lean asset pipelines for sub-second interactions.", color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: Shield, title: "Secure by default", desc: "Row-Level Security, encrypted databases, rotating secrets, and OWASP protections are baked in from commit zero.", color: "text-brand-green", bg: "bg-brand-green/10" },
  { icon: Headphones, title: "Direct engineer access", desc: "No frustrating account-manager layers. Collaborate directly in Slack and GitHub with the senior engineers writing your code.", color: "text-primary", bg: "bg-primary/10" },
  { icon: Wallet, title: "Transparent pricing", desc: "Fixed-scope milestones or predictable monthly retainers—never padded hourly estimates or surprise invoices.", color: "text-brand-red", bg: "bg-brand-red/10" },
  { icon: Sparkles, title: "Pixel-perfect systems", desc: "We bridge design and engineering with reusable UI systems that stay cohesive across mobile and desktop viewports.", color: "text-primary", bg: "bg-primary/10" },
  { icon: Cpu, title: "Scales with demand", desc: "Cloud-native architectures designed for your next 100,000 users—auto-scaling cleanly under load and staying cost-efficient.", color: "text-brand-green", bg: "bg-brand-green/10" },
];

const team = [
  {
    name: "Premanath S",
    slug: "premanath",
    role: "Founder & Lead Architect",
    img: "/prem.jpeg",
    accentBorder: "border-primary/40",
    roleColor: "text-primary",
    bio: "Premanath leads technical strategy and cloud architecture at PacketVision. With a decade of full-stack and distributed systems experience, he ensures every platform is engineered on a rock-solid, scalable foundation.",
    socials: [
      { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/premanath" }
    ]
  },
  {
    name: "Nanthakumar S",
    slug: "nanthakumar",
    role: "Co-Founder & Senior Engineer",
    img: "/nantha.jpeg",
    accentBorder: "border-brand-green/40",
    roleColor: "text-brand-green",
    bio: "Nanthakumar specializes in mobile and frontend engineering. He crafts intuitive, responsive experiences across Android, iOS, and modern web frameworks—turning complex workflows into effortless interfaces.",
    socials: [
      { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/nanthakumars016" }
    ]
  }
];
</script>

<template>
  <div class="overflow-hidden">
    <!-- Story Section -->
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-28">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-50 pointer-events-none" />
      <div class="container relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-4">
                Our Story
              </span>
              <h1 class="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.05]">
                We build software that <span class="text-brand-red">solves actual problems.</span>
              </h1>
              <div class="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  PacketVision started with a simple observation: the traditional agency model is broken. Too many ambitious businesses pay premium prices for slow, brittle templates masquerading as custom software.
                </p>
                <p>
                  We built a different kind of engineering studio—composed of senior practitioners who care deeply about clean architecture, speed, and measurable business outcomes.
                </p>
                <p class="font-medium text-foreground border-l-4 border-primary pl-4 py-1">
                  “Our mission is to arm ambitious companies with the same caliber of technology used by top-tier tech leaders, without enterprise bloat.”
                </p>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-brand-red/20 blur-2xl rounded-3xl opacity-60"></div>
              <div class="relative rounded-2xl sm:rounded-3xl border border-border bg-card p-2 shadow-elegant overflow-hidden">
                <img
                  src="/images/studio-collaboration.jpg"
                  alt="PacketVision engineering studio collaboration"
                  class="rounded-xl sm:rounded-2xl object-cover aspect-[16/11] w-full transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              <div class="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-card/95 backdrop-blur-xl border border-border p-4 sm:p-5 rounded-2xl shadow-elegant animate-float-slow">
                <div class="flex items-center gap-3">
                  <div class="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <ShieldCheck class="size-6" />
                  </div>
                  <div>
                    <div class="font-display text-2xl sm:text-3xl font-extrabold text-primary leading-none">
                      <SiteAnimatedCounter :target="50" suffix="+" />
                    </div>
                    <div class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                      Digital Products Shipped
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Why Us Section -->
    <section class="relative py-16 sm:py-20 lg:py-24 bg-surface border-y border-border">
      <div class="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none"></div>
      <div class="container relative z-10">
        <SiteReveal animation="fade-up">
          <div class="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
              Engineering Standards
            </span>
            <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              The technical advantage.
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground">
              We never cut corners. Every architectural choice prioritizes speed, security, and long-term maintainability.
            </p>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <SiteReveal v-for="(it, i) in whyUsItems" :key="it.title" animation="fade-up" :delay="i * 80">
            <SiteSpotlightCard class="p-6 sm:p-8 h-full">
              <div class="size-12 rounded-xl grid place-items-center mb-5 transition-transform duration-300 group-hover:scale-110" :class="it.bg">
                <component :is="it.icon" :class="['size-6', it.color]" />
              </div>
              <h3 class="font-display text-xl font-bold tracking-tight mb-2.5">{{ it.title }}</h3>
              <p class="text-muted-foreground leading-relaxed text-sm sm:text-base">{{ it.desc }}</p>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section id="team" class="relative py-16 sm:py-20 lg:py-24">
      <div class="container">
        <SiteReveal animation="fade-up">
          <div class="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              Leadership
            </span>
            <h2 class="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Led by engineering.
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground">
              No bloated management layers. You partner directly with the founders architecting your vision.
            </p>
          </div>
        </SiteReveal>

        <div class="flex flex-col items-center gap-7">
          <SiteReveal v-for="(member, i) in team" :key="member.name" animation="fade-up" :delay="i * 120" class="w-full max-w-4xl">
            <SiteSpotlightCard class="p-6 sm:p-8 md:p-10">
              <div class="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                <div :class="['shrink-0 relative size-36 sm:size-40 md:size-44 rounded-3xl overflow-hidden border-2 shadow-elegant group/img', member.accentBorder]">
                  <img :src="member.img" :alt="member.name" class="h-full w-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
                </div>

                <div class="text-center md:text-left flex-1">
                  <h3 class="font-display text-2xl font-bold tracking-tight mb-1">{{ member.name }}</h3>
                  <p :class="['text-xs font-bold uppercase tracking-widest mb-4', member.roleColor]">{{ member.role }}</p>
                  <p class="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">{{ member.bio }}</p>

                  <div class="flex flex-wrap items-center justify-center md:justify-start gap-4">
                    <NuxtLink :to="`/team/${member.slug}`" class="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline group/link">
                      View Detailed Profile
                      <ArrowRight class="size-4 transition-transform group-hover/link:translate-x-1" />
                    </NuxtLink>
                    <div class="h-4 w-px bg-border hidden sm:block"></div>
                    <div class="flex items-center gap-3">
                      <a
                        v-for="social in member.socials"
                        :key="social.name"
                        :href="social.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="p-2 rounded-xl bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                        :aria-label="social.name"
                      >
                        <component :is="social.icon" class="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>
  </div>
</template>
