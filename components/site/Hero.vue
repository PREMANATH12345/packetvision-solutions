<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  BellRing,
} from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

const router = useRouter();
const quickContact = ref("");

const handleQuickStart = () => {
  const val = quickContact.value.trim();
  router.push(val ? `/contact?contact=${encodeURIComponent(val)}` : "/contact");
};

const tickerBrands: { name: string; icon: BrandKey }[] = [
  { name: "WhatsApp Business API", icon: "whatsapp" },
  { name: "Meta Platforms", icon: "meta" },
  { name: "Facebook Lead Ads", icon: "facebook" },
  { name: "Instagram Graph", icon: "instagram" },
  { name: "Gmail & Workspace", icon: "gmail" },
  { name: "Google Cloud", icon: "google" },
  { name: "Android Native", icon: "android" },
  { name: "Apple iOS", icon: "apple" },
  { name: "AWS Cloud", icon: "aws" },
  { name: "Razorpay", icon: "razorpay" },
  { name: "Stripe Billing", icon: "stripe" },
  { name: "HubSpot CRM", icon: "hubspot" },
];

const features = [
  "Native Android & iOS Apps",
  "Custom CRM & Billing",
  "100% Source Ownership",
];

const clientAvatars = [
  { src: "/images/client-1.jpg", alt: "Arjun Mehta, FinTech Founder" },
  { src: "/images/client-2.jpg", alt: "Elena Vance, SaaS Product Director" },
  { src: "/images/client-3.jpg", alt: "David Chen, Enterprise CTO" },
];

const heroSubjects = [
  {
    id: "commerce",
    label: "Mobile & POS",
    image: "/images/retail-pos-app.jpg",
    alt: "Business owner using PacketVision custom order and billing tablet app",
    phoneImage: "/images/mobile-app-showcase.jpg",
    phoneAlt: "Enterprise analytics mobile app on smartphone",
    badgeTop: "WhatsApp & Meta Synced",
    badgeTopSub: "42 leads captured today",
    badgeBottom: "4.9★ Play & App Store",
    badgeBottomSub: "60fps Native Delivery",
  },
  {
    id: "studio",
    label: "Web & SaaS",
    image: "/images/hero-team-product.jpg",
    alt: "PacketVision senior product team shipping web and mobile apps",
    phoneImage: "/images/web-platform-workspace.jpg",
    phoneAlt: "Enterprise SaaS web platform workstation",
    badgeTop: "Gmail & Billing Live",
    badgeTopSub: "Automated GST invoices",
    badgeBottom: "99 / 100 Core Vitals",
    badgeBottomSub: "42ms Edge Speed",
  },
  {
    id: "crm",
    label: "CRM & Growth",
    image: "/images/crm-messaging-desk.jpg",
    alt: "Operations specialist managing WhatsApp and Gmail CRM inbox",
    phoneImage: "/images/enterprise-operations.jpg",
    phoneAlt: "Enterprise operations and billing dashboard",
    badgeTop: "Meta CAPI Active",
    badgeTopSub: "+34% conversion lift",
    badgeBottom: "99.98% Cloud Uptime",
    badgeBottomSub: "Weekly Friday Builds",
  },
];

const activeSubject = ref(0);
const isPaused = ref(false);
let interval: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  interval = setInterval(() => {
    if (!isPaused.value) {
      activeSubject.value = (activeSubject.value + 1) % heroSubjects.length;
    }
  }, 5500);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});
</script>

<template>
  <section id="home" class="relative overflow-hidden pt-20 sm:pt-24 lg:pt-28 bg-background">
    <!-- Clean Shiprocket/Zoho inspired ambient canvas -->
    <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-50 pointer-events-none" />
    <div class="absolute inset-0 pointer-events-none" style="background: var(--gradient-radial)" />
    <div class="absolute -top-32 -left-32 size-[22rem] sm:size-[28rem] rounded-full bg-primary/15 aurora animate-blob" />
    <div class="absolute top-10 right-0 size-[20rem] sm:size-[26rem] rounded-full bg-brand-green/12 aurora animate-blob" style="animation-delay: 4s" />

    <div
      class="container relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-8 sm:py-12 lg:py-16"
      @mouseenter="isPaused = true"
      @mouseleave="isPaused = false"
    >
      <!-- Left Column: High-Conversion Value Prop + Inline Quick-Start -->
      <div class="lg:col-span-6 flex flex-col gap-5 sm:gap-6 z-10">
        <div class="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/95 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-soft">
          <span class="relative flex size-2">
            <span class="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-65 animate-ping-soft" />
            <span class="relative inline-flex size-2 rounded-full bg-brand-green" />
          </span>
          All-in-One Engineering &amp; Automation Studio
        </div>

        <h1 class="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.06] tracking-tight text-balance">
          Build <span class="text-primary">Mobile Apps</span>,
          <span class="text-brand-red">Web Platforms</span> &amp;
          <span class="text-shimmer">Smart Software</span> that scale.
        </h1>

        <p class="text-base sm:text-lg text-muted-foreground max-w-[54ch] leading-relaxed">
          From native Android &amp; iOS apps and custom CRM/billing systems to official WhatsApp, Meta, Facebook, and Gmail integrations—shipped weekly by senior engineers.
        </p>

        <!-- Shiprocket-Style Inline Quick Start Conversion Bar -->
        <form
          @submit.prevent="handleQuickStart"
          class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl sm:rounded-full border border-border bg-card shadow-elegant max-w-xl"
        >
          <input
            v-model="quickContact"
            type="text"
            placeholder="Enter your work email or WhatsApp number..."
            class="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            class="group inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6 shadow-brand transition-all duration-300 shrink-0"
          >
            Get Free Roadmap
            <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>

        <!-- Connected Real Brand Ecosystem Strip -->
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold text-muted-foreground mr-1">Built-in integrations:</span>
          <div class="flex flex-wrap items-center gap-1.5">
            <div
              v-for="b in (['whatsapp', 'meta', 'facebook', 'instagram', 'gmail', 'razorpay', 'android', 'apple'] as BrandKey[])"
              :key="b"
              :title="b"
              class="size-8 rounded-xl border border-border bg-card flex items-center justify-center p-1.5 shadow-soft hover:scale-110 transition-transform"
            >
              <SiteBrandIcon :name="b" size-class="size-4" />
            </div>
          </div>
        </div>

        <!-- Client Proof Row -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 pt-3 border-t border-border/70">
          <div class="flex items-center -space-x-2.5 shrink-0">
            <img
              v-for="avatar in clientAvatars"
              :key="avatar.src"
              :src="avatar.src"
              :alt="avatar.alt"
              class="size-10 rounded-full object-cover ring-2 ring-background shadow-sm"
            />
            <div class="size-10 rounded-full bg-primary/10 text-primary ring-2 ring-background flex items-center justify-center text-xs font-bold">
              30+
            </div>
          </div>
          <div class="flex flex-col">
            <div class="flex items-center gap-1 text-amber-500">
              <Star v-for="n in 5" :key="n" class="size-3.5 fill-current" />
              <span class="ml-1.5 text-xs font-bold text-foreground">5.0 Verified Delivery</span>
            </div>
            <p class="text-xs text-muted-foreground">
              Trusted by 30+ startups &amp; enterprise teams across India &amp; globally
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <div v-for="f in features" :key="f" class="flex items-center gap-1.5">
            <CheckCircle2 class="size-3.5 text-brand-green shrink-0" />
            <span class="font-medium text-foreground/90">{{ f }}</span>
          </div>
        </div>
      </div>

      <!-- Right Column: Shiprocket-Style Frameless Cutout / Organic Floating Visual Composition -->
      <div class="lg:col-span-6 relative flex flex-col items-center justify-center pt-4 lg:pt-0">
        <!-- Orbital SVG Rings & Soft Radial Aura behind PNG-style Subject -->
        <div class="relative w-full max-w-[540px] mx-auto flex items-center justify-center py-6 sm:py-8">
          <!-- Rotating subtle dashed ring (Shiprocket signature backdrop) -->
          <div class="absolute size-[300px] sm:size-[420px] rounded-full border border-dashed border-primary/25 animate-spin-slow pointer-events-none" />
          <div class="absolute size-[240px] sm:size-[340px] rounded-full bg-gradient-to-tr from-primary/15 via-brand-green/10 to-brand-red/15 blur-2xl pointer-events-none" />

          <!-- Frameless Organic Arch Subject (No boxy browser window!) -->
          <transition
            mode="out-in"
            enter-active-class="transition duration-500 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
            leave-active-class="transition duration-250 ease-in"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="opacity-0 scale-95"
          >
            <div :key="heroSubjects[activeSubject].id" class="relative w-[270px] sm:w-[350px] md:w-[380px]">
              <!-- Arch / PNG-like Seamless Cutout Mask with Bottom Background Fade -->
              <div class="relative aspect-[4/4.6] rounded-t-[11rem] rounded-b-[2.5rem] overflow-hidden shadow-[0_28px_60px_-15px_rgba(29,78,216,0.22)]">
                <img
                  :src="heroSubjects[activeSubject].image"
                  :alt="heroSubjects[activeSubject].alt"
                  class="w-full h-full object-cover object-top"
                />
                <!-- Seamless bottom gradient fade into page canvas (gives floating cutout look!) -->
                <div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />
              </div>

              <!-- Floating Device Mockup Overlapping Bottom-Right (like PNG product render) -->
              <div class="hidden sm:block absolute -bottom-3 -right-8 md:-right-12 w-[155px] md:w-[175px] rounded-[1.6rem] border-[5px] border-foreground/90 bg-card shadow-elegant overflow-hidden animate-float">
                <div class="aspect-[4/4.8] relative overflow-hidden">
                  <img
                    :src="heroSubjects[activeSubject].phoneImage"
                    :alt="heroSubjects[activeSubject].phoneAlt"
                    class="w-full h-full object-cover"
                  />
                  <div class="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] font-bold flex items-center justify-between">
                    <span>Live UI</span>
                    <span class="size-1.5 rounded-full bg-brand-green animate-pulse"></span>
                  </div>
                </div>
              </div>

              <!-- Floating Telemetry Card 1 (Top Left) -->
              <div class="absolute top-6 -left-3 sm:-left-12 z-20 rounded-2xl border border-border/90 bg-card/95 backdrop-blur-xl px-3.5 py-2.5 shadow-elegant animate-float-slow max-w-[210px]">
                <div class="flex items-center gap-2.5">
                  <div class="flex items-center -space-x-1 shrink-0">
                    <SiteBrandIcon name="whatsapp" size-class="size-5" />
                    <SiteBrandIcon name="meta" size-class="size-5" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-foreground truncate">{{ heroSubjects[activeSubject].badgeTop }}</div>
                    <div class="text-[10px] text-brand-green font-semibold flex items-center gap-1">
                      <BellRing class="size-3" />
                      {{ heroSubjects[activeSubject].badgeTopSub }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Floating Telemetry Card 2 (Bottom Left) -->
              <div class="absolute bottom-5 -left-2 sm:-left-10 z-20 rounded-2xl border border-border/90 bg-card/95 backdrop-blur-xl px-3.5 py-2.5 shadow-elegant animate-float max-w-[215px]">
                <div class="flex items-center gap-2.5">
                  <div class="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <TrendingUp class="size-4" />
                  </div>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-foreground truncate">{{ heroSubjects[activeSubject].badgeBottom }}</div>
                    <div class="text-[10px] text-muted-foreground font-medium">{{ heroSubjects[activeSubject].badgeBottomSub }}</div>
                  </div>
                </div>
              </div>

              <!-- Floating Gmail + Security Pill (Top Right) -->
              <div class="hidden sm:flex absolute top-14 -right-6 md:-right-10 z-20 items-center gap-2 rounded-full border border-border bg-card/95 backdrop-blur-xl px-3 py-1.5 shadow-elegant animate-float-slow">
                <SiteBrandIcon name="gmail" size-class="size-4" />
                <ShieldCheck class="size-3.5 text-brand-green" />
                <span class="text-[11px] font-bold text-foreground">100% Verified</span>
              </div>
            </div>
          </transition>
        </div>

        <!-- Interactive Subject Switcher Pills Below Hero Visual -->
        <div class="flex items-center gap-2 p-1.5 rounded-full border border-border bg-card/90 backdrop-blur shadow-soft mt-2 z-20">
          <button
            v-for="(subj, idx) in heroSubjects"
            :key="subj.id"
            @click="activeSubject = idx"
            :class="[
              'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300',
              activeSubject === idx
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            ]"
          >
            {{ subj.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- Real Brand Icon Infinite Marquee Ticker -->
    <div class="border-y border-border bg-surface/90 backdrop-blur-sm overflow-hidden mt-6 marquee-pause">
      <div class="flex w-max animate-marquee py-3.5 text-xs font-semibold text-muted-foreground">
        <span
          v-for="(item, i) in [...tickerBrands, ...tickerBrands]"
          :key="i"
          class="flex items-center gap-2.5 px-5 sm:px-7 shrink-0 hover:text-foreground transition-colors"
        >
          <SiteBrandIcon :name="item.icon" size-class="size-5" />
          <span>{{ item.name }}</span>
        </span>
      </div>
    </div>
  </section>
</template>
