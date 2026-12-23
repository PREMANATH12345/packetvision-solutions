<script setup lang="ts">
import { Smartphone, CheckCircle2, ArrowRight, Code2, Zap, Shield, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Native Android & iOS Mobile App Development | PacketVision',
  description: 'Build high-performance Android & iOS apps with React Native, Flutter, Swift, and Kotlin—integrated with WhatsApp OTP, Razorpay, Stripe, and Google Maps.',
  ogTitle: 'Native Android & iOS Mobile Apps — PacketVision',
  ogImage: '/images/mobile-app-showcase.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services/mobile' }]
})

const mobileBrands: { name: string; icon: BrandKey }[] = [
  { name: "Android", icon: "android" },
  { name: "Apple iOS", icon: "apple" },
  { name: "WhatsApp OTP", icon: "whatsapp" },
  { name: "Razorpay", icon: "razorpay" },
  { name: "Google Maps", icon: "google" },
]
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-brand-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-brand-green/10 mb-7 shadow-soft text-brand-green">
          <Smartphone class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Native <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-primary">Android &amp; iOS</span> Apps
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Engaging mobile experiences that live in your customers' pockets—built for 60fps fluidity, offline reliability, and Play Store &amp; App Store success.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div v-for="b in mobileBrands" :key="b.name" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold shadow-soft">
            <SiteBrandIcon :name="b.icon" size-class="size-4" />
            <span>{{ b.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SiteReveal animation="fade-right" class="lg:order-2">
            <SiteSpotlightCard spotlight-color="hsl(var(--brand-green) / 0.14)" class="p-2.5 shadow-elegant">
              <div class="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="/images/mobile-app-showcase.jpg"
                  alt="Hands holding smartphone running PacketVision mobile app"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-4 py-2 text-xs font-bold text-foreground">
                  <ShieldCheck class="size-4 text-brand-green" />
                  4.9★ Store-Ready Architecture
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>

          <SiteReveal animation="fade-left" class="lg:order-1">
            <div>
              <span class="inline-flex items-center rounded-full bg-brand-green/10 text-brand-green px-3.5 py-1 text-xs font-semibold mb-3">
                Mobile Craft
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">Your brand, everywhere.</h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                We engineer intuitive, high-performance mobile applications for both Android and iOS using React Native, Flutter, Swift, and Kotlin—delivering native polish and fast shipping.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-green shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Cross-platform efficiency</h4>
                    <p class="text-muted-foreground text-sm">Shared core logic with native UI responsiveness—cutting time-to-market in half.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-green shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Native Device APIs</h4>
                    <p class="text-muted-foreground text-sm">Biometric login, camera, GPS telemetry, WhatsApp OTP, and push notifications.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-brand-green shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">End-to-End Store Launch</h4>
                    <p class="text-muted-foreground text-sm">We handle Play Console &amp; App Store review compliance, metadata, and release pipelines.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-y border-border">
      <div class="container text-center">
        <h3 class="font-display text-2xl sm:text-3xl font-extrabold mb-10">Mobile Technologies</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          <SiteSpotlightCard class="p-6">
            <Code2 class="size-8 text-primary mx-auto mb-3" />
            <h4 class="font-display font-bold">React Native</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Zap class="size-8 text-brand-green mx-auto mb-3" />
            <h4 class="font-display font-bold">Flutter</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Smartphone class="size-8 text-brand-red mx-auto mb-3" />
            <h4 class="font-display font-bold">Swift / Kotlin</h4>
          </SiteSpotlightCard>
          <SiteSpotlightCard class="p-6">
            <Shield class="size-8 text-primary mx-auto mb-3" />
            <h4 class="font-display font-bold">Firebase &amp; Supabase</h4>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container max-w-5xl">
        <SiteReveal animation="fade-up">
          <div class="text-center mb-14">
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">Mobile App Packages</h2>
            <p class="text-muted-foreground text-base sm:text-lg">Transparent tiers tailored to your product stage.</p>
          </div>
        </SiteReveal>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          <SiteSpotlightCard class="p-7 sm:p-8 flex flex-col">
            <div class="text-xs font-bold uppercase tracking-wider text-brand-green mb-2">Standard Build</div>
            <div class="flex items-baseline gap-2 mb-6">
              <span class="font-display text-4xl font-extrabold text-brand-green">₹10,000</span>
              <span class="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">Starting from</span>
            </div>
            <ul class="space-y-3 mb-8 text-sm flex-1">
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Cross-platform Build</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Premium UI/UX Design</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Core API Integration</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Push Notifications</li>
            </ul>
            <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-brand-green text-brand-green rounded-full font-bold hover:bg-brand-green/5 transition-colors">Start Now</NuxtLink>
          </SiteSpotlightCard>

          <SiteSpotlightCard class="p-7 sm:p-8 border-2 border-primary shadow-brand flex flex-col relative">
            <div class="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">Recommended</div>
            <div class="text-xs font-bold uppercase tracking-wider text-primary mb-2">Full Release</div>
            <div class="flex items-baseline gap-2 mb-6">
              <span class="font-display text-4xl font-extrabold text-primary">₹20,000</span>
              <span class="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">Starting from</span>
            </div>
            <ul class="space-y-3 mb-8 text-sm flex-1">
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Everything in Standard</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> Play Store &amp; App Store Publishing</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> App Store Optimization</li>
              <li class="flex items-center gap-2"><CheckCircle2 class="size-4 text-brand-green shrink-0" /> 1 Year Maintenance</li>
            </ul>
            <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 shadow-brand transition-all">Go Live</NuxtLink>
          </SiteSpotlightCard>

          <SiteSpotlightCard class="p-7 sm:p-8 bg-surface flex flex-col">
            <div class="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Enterprise</div>
            <div class="font-display text-3xl font-extrabold mb-6">Custom Scale</div>
            <p class="text-sm text-muted-foreground mb-8 leading-relaxed flex-1">
              Complex apps with dedicated backends, real-time sockets, fintech payments, or hardware integrations scoped cleanly to requirement.
            </p>
            <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-border rounded-full font-bold hover:bg-secondary transition-colors">Book Consultation</NuxtLink>
          </SiteSpotlightCard>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-t border-border text-center">
      <div class="container">
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight">Ready to build your app?</h2>
        <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
          Start Your Project <ArrowRight class="ml-2 size-4" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
