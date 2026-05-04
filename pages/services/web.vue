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
          <SiteReveal animation="fade-left">
            <div>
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
          </SiteReveal>
          
          <SiteReveal animation="fade-right">
            <div class="relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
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
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Technical Stack -->
    <SiteReveal animation="scale">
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
    </SiteReveal>

    <!-- Pricing Options -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-background">
        <div class="container max-w-4xl">
          <div class="text-center mb-16 animate-fade-up">
            <h2 class="font-display text-4xl font-bold tracking-tighter mb-4">Transparent Pricing</h2>
            <p class="text-muted-foreground text-lg">High-quality web development that fits your budget.</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-2xl mx-auto">
            <div class="p-8 rounded-3xl border-2 border-primary bg-card shadow-brand relative overflow-hidden group hover-lift transition-all">
              <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Globe class="w-16 h-16 text-primary" />
              </div>
              <div class="font-mono text-xs uppercase tracking-widest text-primary mb-2">Web Platform</div>
              <div class="flex items-baseline gap-2 mb-6">
                <span class="text-4xl font-bold text-primary">₹5,000</span>
                <span class="text-muted-foreground text-sm uppercase tracking-widest font-bold">Starting from</span>
              </div>
              <ul class="space-y-3 mb-8 text-sm">
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Custom Design</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> SEO Optimized</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Responsive Layout</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Fast Performance</li>
              </ul>
              <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 shadow-lg transition-all">Get Started</NuxtLink>
            </div>
            
            <div class="p-8 rounded-3xl border border-border bg-surface-muted relative overflow-hidden group hover-lift transition-all">
              <div class="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Custom Requirement</div>
              <div class="text-2xl font-bold mb-6">Flexible Pricing</div>
              <p class="text-sm text-muted-foreground mb-8 leading-relaxed">
                Have a complex project? We offer custom quotes tailored to your specific business logic, integrations, and scale requirements.
              </p>
              <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-border rounded-xl font-bold hover:bg-secondary transition-colors">Consult Us</NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>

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
