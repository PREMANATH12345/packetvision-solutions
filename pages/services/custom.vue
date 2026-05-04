<script setup lang="ts">
import { Database, CheckCircle2, ArrowRight, Code2, LayoutTemplate, Zap, Shield, Monitor, Clock, Users } from "lucide-vue-next";

useHead({
  title: 'Custom Software (Like CRM, Billing & Others) — PacketVision'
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
          <Database class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Custom <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary via-brand-green to-brand-red">Enterprise Software</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Tailor-made internal tools to automate and scale your operations. From CRM systems to automated billing and attendance tracking.
        </p>
      </div>
    </section>

    <!-- Deep Dive Section -->
    <section class="py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <h2 class="font-display text-4xl font-bold mb-6">Software that fits your workflow.</h2>
              <p class="text-lg text-muted-foreground leading-relaxed mb-8">
                Off-the-shelf software forces you to adapt your business to its limitations. We build custom ERPs, CRM systems, and automated billing engines designed specifically around your unique workflows.
              </p>
              <div class="space-y-6">
                <div class="flex items-start gap-4 p-4 rounded-xl border border-border bg-surface-muted/50">
                  <Users class="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 class="font-bold">Custom CRM Systems</h4>
                    <p class="text-muted-foreground text-sm">Manage your leads, customers, and sales pipeline exactly the way you want.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 p-4 rounded-xl border border-border bg-surface-muted/50">
                  <Zap class="w-6 h-6 text-brand-green shrink-0" />
                  <div>
                    <h4 class="font-bold">Automated Billing & Invoicing</h4>
                    <p class="text-muted-foreground text-sm">Automate your subscription billing, recurring payments, and tax calculations.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4 p-4 rounded-xl border border-border bg-surface-muted/50">
                  <Clock class="w-6 h-6 text-brand-red shrink-0" />
                  <div>
                    <h4 class="font-bold">Attendance & HR Management</h4>
                    <p class="text-muted-foreground text-sm">Track employee attendance, leaves, and payroll with custom-built HR portals.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
          
          <SiteReveal animation="fade-right">
            <div class="relative h-[550px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
               <div class="absolute inset-0 bg-gradient-to-tr from-primary/10 via-brand-green/10 to-brand-red/10"></div>
               <div class="absolute inset-0 grid-blueprint opacity-20"></div>
               <div class="absolute inset-0 flex items-center justify-center p-8">
                  <div class="w-full max-w-md space-y-4 bg-background/80 backdrop-blur-md p-8 rounded-2xl border border-border shadow-2xl animate-float">
                     <h4 class="font-display font-bold text-lg border-b border-border pb-4">Admin Dashboard</h4>
                     <div class="grid grid-cols-2 gap-4">
                        <div class="h-20 bg-secondary/50 rounded-xl p-3 flex flex-col justify-between">
                           <div class="w-1/2 h-2 bg-primary rounded"></div>
                           <div class="w-3/4 h-4 bg-foreground rounded"></div>
                        </div>
                        <div class="h-20 bg-secondary/50 rounded-xl p-3 flex flex-col justify-between">
                           <div class="w-1/2 h-2 bg-brand-green rounded"></div>
                           <div class="w-3/4 h-4 bg-foreground rounded"></div>
                        </div>
                     </div>
                     <div class="space-y-3 pt-2">
                        <div class="h-10 w-full bg-secondary/30 rounded-lg flex items-center px-4">
                           <div class="w-4 h-4 rounded-full bg-brand-red mr-3"></div>
                           <div class="w-1/2 h-2 bg-muted-foreground rounded"></div>
                        </div>
                        <div class="h-10 w-full bg-secondary/30 rounded-lg flex items-center px-4">
                           <div class="w-4 h-4 rounded-full bg-brand-green mr-3"></div>
                           <div class="w-1/2 h-2 bg-muted-foreground rounded"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Detailed Features -->
    <SiteReveal animation="scale">
      <section class="py-24 bg-surface border-y border-border">
        <div class="container">
          <div class="text-center max-w-2xl mx-auto mb-16">
            <h2 class="font-display text-3xl font-bold mb-4">Enterprise-grade features</h2>
            <p class="text-muted-foreground">We build software that scales with your organization's growth.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div class="p-8 bg-card border border-border rounded-2xl hover-lift">
                <Shield class="w-10 h-10 text-primary mb-6" />
                <h4 class="font-bold text-xl mb-4">RBAC Security</h4>
                <p class="text-muted-foreground text-sm leading-relaxed">Role-Based Access Control to ensure every user sees exactly what they need, and nothing they shouldn't.</p>
             </div>
             <div class="p-8 bg-card border border-border rounded-2xl hover-lift">
                <Code2 class="w-10 h-10 text-brand-green mb-6" />
                <h4 class="font-bold text-xl mb-4">API First Architecture</h4>
                <p class="text-muted-foreground text-sm leading-relaxed">Integrate your custom tools with existing services via secure, well-documented REST or GraphQL APIs.</p>
             </div>
             <div class="p-8 bg-card border border-border rounded-2xl hover-lift">
                <LayoutTemplate class="w-10 h-10 text-brand-red mb-6" />
                <h4 class="font-bold text-xl mb-4">Custom Reporting</h4>
                <p class="text-muted-foreground text-sm leading-relaxed">Beautiful, data-rich dashboards that give you real-time insights into your business operations.</p>
             </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- Pricing -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-background">
        <div class="container max-w-4xl text-center">
          <h2 class="font-display text-4xl font-bold tracking-tighter mb-8">Flexible Pricing Strategy</h2>
          <div class="p-12 rounded-[2rem] border-2 border-dashed border-border bg-surface-muted relative overflow-hidden group">
             <div class="relative z-10">
                <Database class="size-16 text-brand-green mx-auto mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
                <h3 class="text-3xl font-bold mb-4">Based on Requirement</h3>
                <p class="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
                   Custom software solutions vary greatly in complexity and scope. We provide a detailed technical quote after a thorough requirement analysis phase to ensure you get exactly what your business needs.
                </p>
                <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-lg font-bold bg-primary text-primary-foreground h-14 px-10 shadow-brand hover:-translate-y-1 transition-all">
                   Request a Custom Quote
                </NuxtLink>
             </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- CTA -->
    <section class="py-24 text-center">
       <div class="container">
          <h2 class="font-display text-4xl font-bold mb-6">Need a custom tool for your business?</h2>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
             Get a Free Consultation <ArrowRight class="ml-2 w-5 h-5" />
          </NuxtLink>
       </div>
    </section>
  </div>
</template>
