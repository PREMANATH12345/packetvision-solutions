<script setup lang="ts">
import { Megaphone, CheckCircle2, ArrowRight, Code2, LayoutTemplate, Database, Zap, Shield, Monitor, LineChart, MessageSquare } from "lucide-vue-next";

useHead({
  title: 'Growth Automation & Meta Ads — PacketVision'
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
          <Megaphone class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Growth <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-400">Automation</span> & Meta Ads
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Data-driven marketing engines that convert traffic into revenue. We build automated funnels that turn visitors into loyal customers.
        </p>
      </div>
    </section>

    <!-- Deep Dive Section -->
    <section class="py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="animate-fade-in-left">
            <h2 class="font-display text-4xl font-bold mb-6">Marketing backed by engineering.</h2>
            <p class="text-lg text-muted-foreground leading-relaxed mb-8">
              Building the product is only half the battle. Our growth engineering team leverages data analytics, WhatsApp Business API automation, and highly targeted Meta ad campaigns to drive measurable ROI.
            </p>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">WhatsApp Business Automation</h4>
                  <p class="text-muted-foreground text-sm">Automated customer support and lead nurturing via the WhatsApp API.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">High-ROAS Meta Ads</h4>
                  <p class="text-muted-foreground text-sm">Data-driven Facebook and Instagram campaigns that scale with your budget.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <CheckCircle2 class="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-bold">Payment Gateway Integration</h4>
                  <p class="text-muted-foreground text-sm">Seamless checkout experiences with Razorpay, Stripe, and more.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden animate-scale-in">
             <div class="absolute inset-0 bg-gradient-to-tr from-brand-red/20 via-orange-400/10 to-transparent"></div>
             <div class="absolute inset-0 grid-blueprint opacity-20"></div>
             <div class="absolute inset-0 flex items-center justify-center p-8">
                <div class="w-full max-w-sm bg-background border border-border rounded-2xl shadow-2xl p-6 animate-float">
                   <div class="flex items-center justify-between mb-8">
                      <h4 class="font-bold">Conversion Rate</h4>
                      <span class="text-brand-green font-bold text-xl">+24.5%</span>
                   </div>
                   <div class="h-32 flex items-end gap-2">
                      <div class="flex-1 bg-brand-red/10 h-[40%] rounded-t-md"></div>
                      <div class="flex-1 bg-brand-red/20 h-[60%] rounded-t-md"></div>
                      <div class="flex-1 bg-brand-red/30 h-[50%] rounded-t-md"></div>
                      <div class="flex-1 bg-brand-red/50 h-[80%] rounded-t-md"></div>
                      <div class="flex-1 bg-brand-red h-[100%] rounded-t-md"></div>
                   </div>
                   <div class="mt-8 flex gap-4">
                      <div class="p-3 bg-secondary rounded-lg flex-1 text-center">
                         <LineChart class="w-5 h-5 mx-auto mb-1 text-brand-red" />
                         <span class="text-[10px] uppercase font-bold">Analytics</span>
                      </div>
                      <div class="p-3 bg-secondary rounded-lg flex-1 text-center">
                         <MessageSquare class="w-5 h-5 mx-auto mb-1 text-primary" />
                         <span class="text-[10px] uppercase font-bold">WhatsApp</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 text-center">
       <div class="container">
          <h2 class="font-display text-4xl font-bold mb-6">Ready to scale your business?</h2>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
             Start Your Growth Engine <ArrowRight class="ml-2 w-5 h-5" />
          </NuxtLink>
       </div>
    </section>
  </div>
</template>
