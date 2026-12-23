<script setup lang="ts">
import { Linkedin, ArrowLeft, Mail, Code2, Cpu } from "lucide-vue-next";

useSeoMeta({
  title: 'Premanath S — Founder & Lead Architect | PacketVision',
  description: 'Premanath S leads full-stack architecture, cloud infrastructure, and enterprise engineering strategy at PacketVision Solutions.',
  ogTitle: 'Premanath S — Founder & Lead Architect',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/team/premanath' }]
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
            <div class="size-44 sm:size-48 md:size-60 rounded-3xl overflow-hidden border-4 border-primary/50 shadow-elegant relative group">
              <img src="/prem.jpeg" alt="Premanath S" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right" class="flex-1">
            <div class="text-center md:text-left">
              <h1 class="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">Premanath S</h1>
              <p class="text-sm font-bold text-primary uppercase tracking-widest mb-6">Founder &amp; Lead Architect</p>
              <div class="flex flex-wrap justify-center md:justify-start gap-3">
                <a href="https://www.linkedin.com/in/premanath" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="p-3 rounded-xl bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-all"><Linkedin class="size-5" /></a>
                <a href="mailto:prem@packetvision.solutions" aria-label="Email Premanath" class="p-3 rounded-xl bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-all"><Mail class="size-5" /></a>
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
                Premanath is the founder and lead architect behind PacketVision. With over 10 years of experience engineering enterprise-grade systems, he specializes in distributed backends, cloud-native infrastructure, and scalable database design.
              </p>
              <p>
                Rooted in an “Engineering First” philosophy, he oversees technical architecture across every engagement—ensuring clean, maintainable codebases built to evolve alongside growing businesses.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SiteSpotlightCard class="p-7 sm:p-8">
              <h3 class="font-display font-bold text-xl mb-4 flex items-center gap-2">
                <Code2 class="size-5 text-primary" /> Core Expertise
              </h3>
              <ul class="space-y-2.5 text-sm text-muted-foreground">
                <li>• Enterprise System Architecture</li>
                <li>• Cloud Infrastructure (AWS / GCP)</li>
                <li>• Backend Engineering (Node.js / Go / Python)</li>
                <li>• PostgreSQL Design &amp; Query Optimization</li>
              </ul>
            </SiteSpotlightCard>
            <SiteSpotlightCard class="p-7 sm:p-8">
              <h3 class="font-display font-bold text-xl mb-4 flex items-center gap-2">
                <Cpu class="size-5 text-brand-green" /> Tech Stack
              </h3>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Nuxt 3</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Node.js</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">AWS</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">PostgreSQL</span>
                <span class="px-3 py-1.5 rounded-full bg-secondary text-xs font-bold uppercase">Docker</span>
              </div>
            </SiteSpotlightCard>
          </div>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
