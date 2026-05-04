<script setup lang="ts">
import { Github, Linkedin, Twitter, ArrowLeft, Mail, Smartphone, Layers, Palette } from "lucide-vue-next";

useHead({
  title: 'Nanthakumar S — Co-Founder & Senior Engineer'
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
            <div class="size-48 md:size-64 rounded-3xl overflow-hidden border-4 border-brand-green shadow-elegant relative group">
              <img src="/nantha.jpeg" alt="Nanthakumar S" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </SiteReveal>
          
          <SiteReveal animation="fade-right" class="flex-1">
            <div class="text-center md:text-left">
              <h1 class="font-display text-5xl font-bold tracking-tighter mb-2">Nanthakumar S</h1>
              <p class="text-xl font-bold text-brand-green uppercase tracking-widest mb-6">Co-Founder & Senior Engineer</p>
              <div class="flex flex-wrap justify-center md:justify-start gap-4">
                <a href="https://www.linkedin.com/in/nanthakumars016" class="p-3 rounded-xl bg-secondary hover:bg-brand-green hover:text-white transition-all"><Linkedin class="w-6 h-6" /></a>
                <a href="mailto:nam@packetvision.solutions" class="p-3 rounded-xl bg-secondary hover:bg-brand-green hover:text-white transition-all"><Mail class="w-6 h-6" /></a>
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
                  Nanthakumar is a creative engineer who bridges the gap between complex functionality and beautiful design. As a co-founder, he leads the frontend and mobile engineering efforts at PacketVision, ensuring that every interaction is smooth and every interface is intuitive.
                </p>
                <p>
                  He has a deep passion for mobile ecosystems and has built dozens of successful applications for both Android and iOS. His expertise in cross-platform development allows PacketVision to ship high-quality apps faster and more efficiently than traditional agencies.
                </p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="p-8 rounded-2xl border border-border bg-card">
                <h3 class="font-bold text-xl mb-4 flex items-center gap-2">
                  <Smartphone class="w-5 h-5 text-brand-green" /> Mobile Mastery
                </h3>
                <ul class="space-y-2 text-muted-foreground">
                  <li>• Cross-platform App Dev</li>
                  <li>• Native iOS/Android Integrations</li>
                  <li>• UI/UX Design Systems</li>
                  <li>• Mobile Performance Optimization</li>
                </ul>
              </div>
              <div class="p-8 rounded-2xl border border-border bg-card">
                <h3 class="font-bold text-xl mb-4 flex items-center gap-2">
                  <Palette class="w-5 h-5 text-primary" /> Tech Stack
                </h3>
                <div class="flex flex-wrap gap-2">
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">React Native</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Flutter</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Tailwind CSS</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Firebase</span>
                  <span class="px-3 py-1 rounded-full bg-secondary text-xs font-bold uppercase">Framer Motion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
