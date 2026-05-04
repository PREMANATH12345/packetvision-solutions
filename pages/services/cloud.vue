<script setup lang="ts">
import { Server, CheckCircle2, ArrowRight, Code2, LayoutTemplate, Database, Zap, Shield, Monitor, Lock, Cpu } from "lucide-vue-next";

useHead({
  title: 'Cloud Infrastructure & DevOps — PacketVision'
})
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Header -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-surface overflow-hidden">
      <div class="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-8 shadow-soft text-primary">
          <Server class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Cloud <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Infrastructure</span> & DevOps
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Resilient, auto-scaling architecture for mission-critical applications. We build the engine that powers your digital growth.
        </p>
      </div>
    </section>

    <!-- Deep Dive Section -->
    <section class="py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <h2 class="font-display text-4xl font-bold mb-6">Built for reliability.</h2>
              <p class="text-lg text-muted-foreground leading-relaxed mb-8">
                A great application is nothing without a robust foundation. We design, provision, and manage production-grade cloud infrastructure on AWS, DigitalOcean, and GCP. Our DevOps approach ensures automated testing and continuous integration.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">AWS / GCP Architecture Design</h4>
                    <p class="text-muted-foreground text-sm">Scalable, multi-region setups for maximum availability.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Docker & Kubernetes</h4>
                    <p class="text-muted-foreground text-sm">Containerization for consistent environments across dev, staging, and prod.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">CI/CD Pipelines</h4>
                    <p class="text-muted-foreground text-sm">Automated deployment pipelines for zero-downtime shipping.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
          
          <SiteReveal animation="fade-right">
            <div class="relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
               <div class="absolute inset-0 bg-gradient-to-tr from-primary/20 via-blue-400/10 to-transparent"></div>
               <div class="absolute inset-0 grid-blueprint opacity-20"></div>
               <div class="absolute inset-0 flex items-center justify-center">
                  <div class="grid grid-cols-2 gap-4 animate-float">
                     <div class="size-24 bg-background border border-border rounded-xl flex items-center justify-center shadow-lg">
                        <Cpu class="w-10 h-10 text-primary" />
                     </div>
                     <div class="size-24 bg-background border border-border rounded-xl flex items-center justify-center shadow-lg translate-y-8">
                        <Database class="w-10 h-10 text-brand-green" />
                     </div>
                     <div class="size-24 bg-background border border-border rounded-xl flex items-center justify-center shadow-lg -translate-y-4">
                        <Shield class="w-10 h-10 text-brand-red" />
                     </div>
                     <div class="size-24 bg-background border border-border rounded-xl flex items-center justify-center shadow-lg translate-y-4">
                        <Lock class="w-10 h-10 text-amber-400" />
                     </div>
                  </div>
               </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Technical Partners -->
    <SiteReveal animation="scale">
      <section class="py-24 bg-surface border-y border-border">
        <div class="container text-center">
          <h3 class="font-display text-3xl font-bold mb-12">Cloud Technologies</h3>
          <div class="flex flex-wrap justify-center gap-8 md:gap-16">
             <div class="flex flex-col items-center gap-2">
                <div class="size-16 rounded-full bg-card border border-border flex items-center justify-center shadow-soft">
                   <span class="font-bold text-xl">AWS</span>
                </div>
                <span class="text-sm text-muted-foreground">Amazon Web Services</span>
             </div>
             <div class="flex flex-col items-center gap-2">
                <div class="size-16 rounded-full bg-card border border-border flex items-center justify-center shadow-soft">
                   <span class="font-bold text-xl">DO</span>
                </div>
                <span class="text-sm text-muted-foreground">Digital Ocean</span>
             </div>
             <div class="flex flex-col items-center gap-2">
                <div class="size-16 rounded-full bg-card border border-border flex items-center justify-center shadow-soft">
                   <span class="font-bold text-xl">GC</span>
                </div>
                <span class="text-sm text-muted-foreground">Google Cloud</span>
             </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- Pricing -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-background">
        <div class="container max-w-4xl text-center">
          <h2 class="font-display text-4xl font-bold tracking-tighter mb-8">Infrastructure Pricing</h2>
          <div class="p-12 rounded-[2rem] border-2 border-dashed border-border bg-surface-muted relative overflow-hidden group">
             <div class="relative z-10">
                <Server class="size-16 text-primary mx-auto mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
                <h3 class="text-3xl font-bold mb-4">Based on Requirement</h3>
                <p class="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
                   Cloud setups are tailored to your application's traffic and reliability needs. We provide custom quotes based on server resources, maintenance requirements, and scaling complexity.
                </p>
                <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-lg font-bold bg-primary text-primary-foreground h-14 px-10 shadow-brand hover:-translate-y-1 transition-all">
                   Request Infrastructure Quote
                </NuxtLink>
             </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- CTA -->
    <section class="py-24 text-center">
       <div class="container">
          <h2 class="font-display text-4xl font-bold mb-6">Need a scalable cloud infrastructure?</h2>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
             Consult Our DevOps Team <ArrowRight class="ml-2 w-5 h-5" />
          </NuxtLink>
       </div>
    </section>
  </div>
</template>
