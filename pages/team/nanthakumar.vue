<script setup lang="ts">
import { Linkedin, ArrowLeft, Mail, Smartphone, Palette } from "lucide-vue-next";

useSeoMeta({
  title: 'Nanthakumar S — Co-Founder & Senior Engineer | PacketVision',
  description: 'Nanthakumar S leads mobile and frontend engineering across Android, iOS, React Native, Flutter, Vue, and Nuxt at PacketVision Solutions.',
  ogTitle: 'Nanthakumar S — Co-Founder & Senior Engineer',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/team/nanthakumar' }]
})
</script>

<template>
  <div class="overflow-hidden bg-background">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 border-b border-border bg-surface">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-50 pointer-events-none" />
      <div class="container max-w-5xl mx-auto relative z-10">
        <NuxtLink to="/about" class="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-10 transition-colors">
          <ArrowLeft class="size-4" />
          Back to About
        </NuxtLink>

        <div class="flex flex-col md:flex-row gap-8 sm:gap-10 items-center">
          <SiteReveal animation="fade-left" class="shrink-0">
            <div class="size-44 sm:size-48 md:size-60 rounded-3xl overflow-hidden border-4 border-brand-green/50 shadow-elegant relative group">
              <img src="/nantha.jpeg" alt="Nanthakumar S" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right" class="flex-1">
            <div class="text-center md:text-left">
              <h1 class="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">Nanthakumar S</h1>
              <p class="text-sm font-bold text-brand-green uppercase tracking-widest mb-6">Co-Founder &amp; Senior Engineer</p>
              <div class="flex flex-wrap justify-center md:justify-start gap-3">
                <a href="https://www.linkedin.com/in/nanthakumars016" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="p-3 rounded-xl bg-card border border-border hover:bg-brand-green hover:text-white transition-all"><Linkedin class="size-5" /></a>
                <a href="mailto:nam@packetvision.solutions" aria-label="Email Nanthakumar" class="p-3 rounded-xl bg-card border border-border hover:bg-brand-green hover:text-white transition-all"><Mail class="size-5" /></a>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <SiteReveal animation="fade-up" :delay="150">
      <section class="py-16 sm:py-20">
        <div class="container max-w-4xl mx-auto space-y-12">
          <div>
            <h2 class="font-display text-3xl font-extrabold mb-6">Professional Bio</h2>
            <div class="text-base sm:text-lg text-muted-foreground leading-relaxed space-y-5">
              <p>
                Nanthakumar is a creative engineer bridging complex product functionality with crisp, tactile design. As co-founder, he leads frontend and mobile engineering across PacketVision—ensuring every interaction feels effortless and responsive.
              </p>
              <p>
                With deep expertise in Android and iOS ecosystems, he has shipped dozens of cross-platform applications with native performance and polished user journeys.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SiteSpotlightCard class="p-7 sm:p-8">
              <h3 class="font-display font-bold text-xl mb-4 flex items-center gap-2">
                <Smartphone class="size-5 text-brand-green" /> Mobile Mastery
              </h3>
              <ul class="space-y-2.5 text-sm text-muted-foreground">
                <li>• Cross-Platform App Architecture</li>
                <li>• Native iOS &amp; Android Integrations</li>
                <li>• UI/UX Design Systems &amp; Motion</li>
                <li>• 60fps Mobile Performance Tuning</li>
              </ul>
            </SiteSpotlightCard>
            <SiteSpotlightCard class="p-7 sm:p-8">
              <h3 class="font-display font-bold text-xl mb-4 flex items-center gap-2">
                <Palette class="size-5 text-primary" /> Tech Stack
              </h3>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">React Native</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Flutter</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Vue / Nuxt</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Tailwind CSS</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Firebase</span>
              </div>
            </SiteSpotlightCard>
          </div>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
