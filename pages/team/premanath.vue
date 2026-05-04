<script setup lang="ts">
import { Github, Linkedin, Twitter, ArrowLeft, Mail, Code2, Cpu, Globe } from "lucide-vue-next";

useHead({
  title: 'Premanath S — Founder & Lead Architect'
})
</script>

<template>
  <div class="overflow-hidden bg-background">
    <!-- Header -->
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-border bg-surface">
      <div class="container max-w-5xl mx-auto">
        <NuxtLink to="/about" class="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12 transition-colors">
          <ArrowLeft class="w-4 h-4" />
          Back to About
        </NuxtLink>
        
        <div class="flex flex-col md:flex-row gap-12 items-center">
          <SiteReveal animation="fade-left" class="shrink-0">
            <div class="size-48 md:size-64 rounded-3xl overflow-hidden border-4 border-primary shadow-elegant relative group">
              <img src="/prem.jpeg" alt="Premanath S" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </SiteReveal>
          
          <SiteReveal animation="fade-right" class="flex-1">
            <div class="text-center md:text-left">
              <h1 class="font-display text-5xl font-bold tracking-tighter mb-2">Premanath S</h1>
              <p class="text-xl font-bold text-primary uppercase tracking-widest mb-6">Founder & Lead Architect</p>
              <div class="flex flex-wrap justify-center md:justify-start gap-4">
                <a href="https://www.linkedin.com/in/premanath" class="p-3 rounded-xl bg-secondary hover:bg-primary hover:text-white transition-all"><Linkedin class="w-6 h-6" /></a>
                <a href="mailto:prem@packetvision.solutions" class="p-3 rounded-xl bg-secondary hover:bg-primary hover:text-white transition-all"><Mail class="w-6 h-6" /></a>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Bio -->
    <SiteReveal animation="fade-up" :delay="200">
      <section class="py-24">
        <div class="container max-w-4xl mx-auto">
          <div class="space-y-12">
            <div>
              <h2 class="font-display text-3xl font-bold mb-6">Professional Bio</h2>
              <div class="text-lg text-muted-foreground leading-relaxed space-y-6">
                <p>
                  Premanasth is a visionary architect and the driving force behind PacketVision. With over 10 years of experience in building enterprise-grade systems, he specializes in distributed systems, cloud-native architectures, and highly scalable database designs.
                </p>
                <p>
                  His philosophy is rooted in "Engineering First." He believes that great products are built on top of clean, maintainable codebases that can evolve as quickly as the businesses they serve. At PacketVision, he oversees all technical strategy and ensures that every project meets our rigorous standards for performance and security.
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="p-8 rounded-2xl border border-border bg-card">
                <h3 class="font-bold text-xl mb-4 flex items-center gap-2">
                  <Code2 class="w-5 h-5 text-primary" /> Core Expertise
                </h3>
                <ul class="space-y-2 text-muted-foreground">
                  <li>• Enterprise Architecture</li>
                  <li>• Cloud Infrastructure (AWS/GCP)</li>
                  <li>• Backend Engineering (Node.js/Go)</li>
                  <li>• Database Design & Optimization</li>
                </ul>
              </div>
              <div class="p-8 rounded-2xl border border-border bg-card">
                <h3 class="font-bold text-xl mb-4 flex items-center gap-2">
                  <Cpu class="w-5 h-5 text-brand-green" /> Tech Stack
                </h3>
                <div class="flex flex-wrap gap-2">
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Nuxt.js</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Node.js</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">AWS</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">PostgreSQL</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Docker</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
