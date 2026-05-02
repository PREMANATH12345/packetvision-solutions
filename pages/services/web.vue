<script setup lang="ts">
import { Globe, CheckCircle2, ArrowRight, Code2, LayoutTemplate, Database, Zap, Shield, Monitor } from "lucide-vue-next";

useHead({
  title: 'Enterprise Web Development — PacketVision'
})
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Header -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-surface overflow-hidden">
      <div class="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-8 shadow-soft text-brand-red">
          <Globe class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Enterprise <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-red">Web Development</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          High-performance websites and web applications built for scale. We engineer digital platforms that load in milliseconds and rank at the top.
        </p>
      </div>
    </section>

    <!-- Deep Dive Section -->
    <section class="py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="animate-fade-in-left">
            <h2 class="font-display text-4xl font-bold mb-6">Built for the modern web.</h2>
            <p class="text-lg text-muted-foreground leading-relaxed mb-8">
              We don't just build websites; we engineer digital platforms. Our web development process focuses on creating lightning-fast, SEO-optimized, and highly secure web experiences. Whether you need a corporate marketing site, a complex SaaS dashboard, or a content-heavy portal, we leverage modern frameworks like Vue, Nuxt, React, and Next.js.
            </p>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">Custom Frontend Architecture</h4>
                  <p class="text-muted-foreground text-sm">We build with Vue 3 or React 18, ensuring a reactive and fluid user interface.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">Server-Side Rendering (SSR)</h4>
                  <p class="text-muted-foreground text-sm">Maximized SEO and performance with Nuxt.js or Next.js.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">Headless CMS Integration</h4>
                  <p class="text-muted-foreground text-sm">Empower your team with content management while maintaining performance.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden animate-scale-in">
             <div class="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-brand-red/10"></div>
             <div class="absolute inset-0 grid-blueprint opacity-20"></div>
             <div class="absolute inset-0 flex items-center justify-center p-8">
                <div class="w-full max-w-md space-y-4 bg-background/50 backdrop-blur p-6 rounded-xl border border-border animate-float">
                   <div class="flex gap-2 border-b border-border pb-4">
                      <div class="w-3 h-3 rounded-full bg-brand-red"></div>
                      <div class="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div class="w-3 h-3 rounded-full bg-brand-green"></div>
                   </div>
                   <div class="space-y-3">
                      <div class="h-4 w-3/4 bg-secondary rounded"></div>
                      <div class="h-4 w-1/2 bg-secondary rounded"></div>
                      <div class="h-32 w-full bg-secondary/50 rounded flex items-center justify-center">
                         <Monitor class="w-12 h-12 text-muted-foreground" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technical Stack -->
    <section class="py-24 bg-surface border-y border-border">
      <div class="container text-center">
        <h3 class="font-display text-3xl font-bold mb-12">Our Web Tech Stack</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
           <div class="p-6 bg-card border border-border rounded-xl">
              <Zap class="w-8 h-8 text-amber-400 mx-auto mb-4" />
              <h4 class="font-bold">Vue / Nuxt</h4>
           </div>
           <div class="p-6 bg-card border border-border rounded-xl">
              <Shield class="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 class="font-bold">TypeScript</h4>
           </div>
           <div class="p-6 bg-card border border-border rounded-xl">
              <Globe class="w-8 h-8 text-brand-red mx-auto mb-4" />
              <h4 class="font-bold">Tailwind CSS</h4>
           </div>
           <div class="p-6 bg-card border border-border rounded-xl">
              <Database class="w-8 h-8 text-brand-green mx-auto mb-4" />
              <h4 class="font-bold">Node.js</h4>
           </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 text-center">
       <div class="container">
          <h2 class="font-display text-4xl font-bold mb-6">Ready to launch your platform?</h2>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
             Start a Conversation <ArrowRight class="ml-2 w-5 h-5" />
          </NuxtLink>
       </div>
    </section>
  </div>
</template>
