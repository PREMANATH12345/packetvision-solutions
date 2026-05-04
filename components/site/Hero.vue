<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { ArrowRight, CheckCircle2, Smartphone, Monitor, Database, Globe, Zap, Shield, LayoutTemplate, Brain, ChevronLeft, ChevronRight } from "lucide-vue-next";

const stacks = ["React", "Vue", "Nuxt", "Swift", "Kotlin", "React Native", "Node.js", "Python", "AWS", "Razorpay"];
const features = ["Native Android & iOS Apps", "Custom Web Platforms", "End-to-End Delivery"];

const slides = [
  {
    id: 'web',
    badge: 'Enterprise Web Solutions',
    title: 'Web',
    titleSuffix: 'Platforms',
    highlight: 'text-brand-red',
    description: 'Custom, scalable web applications built with Vue, Nuxt, and React. Optimized for performance, SEO, and conversion from day one.',
    cta: 'Build Your Platform',
    icon: Globe
  },
  {
    id: 'custom',
    badge: 'Custom Business Software',
    title: 'Enterprise',
    titleSuffix: 'Software',
    highlight: 'text-brand-green',
    description: 'Tailor-made internal tools to automate and scale your operations. From complex CRM systems to automated billing and attendance tracking.',
    cta: 'Consult Our Engineers',
    icon: Database
  },
  {
    id: 'meta',
    badge: 'Advanced API Integration',
    title: 'Meta',
    titleSuffix: 'Integration',
    highlight: 'text-primary',
    description: 'Seamless integration with Meta ecosystems. Automate your marketing, social interactions, and data synchronization across Facebook and Instagram.',
    cta: 'Integrate Now',
    icon: Zap
  },
  {
    id: 'ai',
    badge: 'Next-Gen AI Solutions',
    title: 'AI',
    titleSuffix: 'Integration',
    highlight: 'text-brand-green',
    description: 'Harness the power of Artificial Intelligence. We integrate custom LLMs, predictive analytics, and automated decision-making into your existing platforms.',
    cta: 'Explore AI Solutions',
    icon: Brain
  },
  {
    id: 'mobile',
    badge: 'Premier Mobile Engineering',
    title: 'Android & iOS',
    titleSuffix: 'Apps',
    highlight: 'text-primary',
    description: 'We turn complex business ideas into stunning cross-platform mobile applications for Android & iOS. High performance, native feel, single codebase.',
    cta: 'Start Your App Project',
    icon: Smartphone
  }
];

const currentSlide = ref(0);
let interval: any;

const startInterval = () => {
  interval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length;
  }, 5000);
};

const resetInterval = () => {
  clearInterval(interval);
  startInterval();
};

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length;
  resetInterval();
};

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length;
  resetInterval();
};

onMounted(() => {
  startInterval();
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<template>
  <section id="home" class="relative overflow-hidden">
    <!-- layered backgrounds -->
    <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
    <div class="absolute inset-0 pointer-events-none" style="background: var(--gradient-radial)" />
    <div class="absolute -top-32 -left-32 size-[28rem] rounded-full bg-primary/30 aurora animate-blob" />
    <div class="absolute -top-10 right-0 size-[22rem] rounded-full bg-brand-red/20 aurora animate-blob" style="animation-delay: 4s" />
    <div class="absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-brand-green/20 aurora animate-blob" style="animation-delay: 8s" />

    <div class="container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-20 lg:py-28">
      <div class="lg:col-span-7 flex flex-col gap-8 min-h-[550px] justify-center">
        <transition mode="out-in" enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 translate-y-4" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-300 ease-in" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-4">
          <div :key="currentSlide" class="flex flex-col gap-8">
            <div class="inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-background/70 backdrop-blur px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-primary">
              <span class="relative flex size-2">
                <span class="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60 animate-ping-soft" />
                <span class="relative inline-flex size-2 rounded-full bg-brand-green" />
              </span>
              {{ slides[currentSlide].badge }}
            </div>

            <h1 class="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter text-balance">
              We build <span :class="slides[currentSlide].highlight">{{ slides[currentSlide].title }}</span>
              <br />
              and <span class="text-foreground">{{ slides[currentSlide].titleSuffix }}</span>
              <br />
              <span class="text-shimmer">that dominate.</span>
            </h1>

            <p class="text-lg md:text-xl text-muted-foreground max-w-[58ch] leading-relaxed">
              {{ slides[currentSlide].description }}
            </p>

            <div class="flex flex-wrap items-center gap-4">
              <NuxtLink to="/contact" class="group inline-flex items-center justify-center rounded-full text-sm font-bold h-12 px-8 relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand transition-all hover:-translate-y-0.5">
                {{ slides[currentSlide].cta }}
                <ArrowRight class="transition-transform group-hover:translate-x-1 ml-2 size-4" />
              </NuxtLink>
              <NuxtLink to="/services" class="inline-flex items-center justify-center rounded-full text-sm font-bold h-12 px-8 border-2 border-primary/20 bg-transparent hover:bg-primary/5 text-primary transition-all">
                See Our Work
              </NuxtLink>
            </div>
            
            <!-- Navigation Buttons -->
            <div class="flex items-center gap-3 pt-4">
              <button @click="prevSlide" class="size-10 rounded-full border border-border bg-background/50 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <ChevronLeft class="size-5" />
              </button>
              <div class="flex gap-1.5">
                <div v-for="(_, i) in slides" :key="i" class="h-1.5 rounded-full transition-all duration-300" :class="i === currentSlide ? 'w-6 bg-primary' : 'w-1.5 bg-border'"></div>
              </div>
              <button @click="nextSlide" class="size-10 rounded-full border border-border bg-background/50 backdrop-blur flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <ChevronRight class="size-5" />
              </button>
            </div>
          </div>
        </transition>

        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
          <div v-for="f in features" :key="f" class="flex items-center gap-2">
            <CheckCircle2 class="size-4 text-brand-green" />
            <span class="font-medium text-foreground">{{ f }}</span>
          </div>
        </div>
      </div>

      <!-- Rotating Visual Side -->
      <div class="lg:col-span-5 relative flex justify-center items-center h-[600px]">
        <transition mode="out-in" enter-active-class="transition duration-700 ease-out" enter-from-class="opacity-0 scale-90 rotate-2" enter-to-class="opacity-100 scale-100 rotate-0" leave-active-class="transition duration-400 ease-in" leave-from-class="opacity-100 scale-100 rotate-0" leave-to-class="opacity-0 scale-110 -rotate-2">
          <div :key="currentSlide" class="relative w-full">
            
            <!-- Mobile Visual -->
            <div v-if="slides[currentSlide].id === 'mobile'" class="relative mx-auto w-[300px] h-[600px] rounded-[3rem] border-[8px] border-surface-muted bg-card shadow-elegant overflow-hidden hover-lift group">
              <div class="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-surface-muted rounded-b-2xl z-20"></div>
              <div class="relative w-full h-full bg-background overflow-hidden flex flex-col p-6 pt-12 space-y-6">
                <div class="h-8 w-1/2 bg-secondary rounded-full"></div>
                <div class="h-40 w-full bg-gradient-to-tr from-primary to-brand-green rounded-2xl flex items-center justify-center">
                  <Smartphone class="size-16 text-white" />
                </div>
                <div class="space-y-3">
                  <div class="h-4 w-full bg-secondary rounded"></div>
                  <div class="h-4 w-3/4 bg-secondary rounded"></div>
                  <div class="h-20 w-full bg-secondary/50 rounded-xl"></div>
                </div>
              </div>
            </div>

            <!-- Web Visual -->
            <div v-else-if="slides[currentSlide].id === 'web'" class="relative mx-auto w-full max-w-md aspect-[4/3] rounded-2xl border-4 border-surface-muted bg-card shadow-elegant overflow-hidden hover-lift group">
              <div class="absolute top-0 inset-x-0 h-8 bg-surface-muted flex items-center px-4 gap-2">
                 <div class="size-2 rounded-full bg-brand-red"></div>
                 <div class="size-2 rounded-full bg-amber-400"></div>
                 <div class="size-2 rounded-full bg-brand-green"></div>
                 <div class="mx-auto w-32 h-3 bg-background/50 rounded-full"></div>
              </div>
              <div class="mt-8 p-6 space-y-4">
                 <div class="flex gap-4">
                    <div class="size-20 rounded-xl bg-primary/10 flex items-center justify-center"><Globe class="size-10 text-primary" /></div>
                    <div class="flex-1 space-y-2">
                       <div class="h-4 w-1/2 bg-secondary rounded"></div>
                       <div class="h-4 w-full bg-secondary rounded"></div>
                    </div>
                 </div>
                 <div class="grid grid-cols-3 gap-2">
                    <div class="h-16 bg-secondary rounded-lg"></div>
                    <div class="h-16 bg-secondary rounded-lg"></div>
                    <div class="h-16 bg-secondary rounded-lg"></div>
                 </div>
              </div>
            </div>

            <!-- Custom Visual -->
            <div v-else-if="slides[currentSlide].id === 'custom'" class="relative mx-auto w-full max-w-sm aspect-square rounded-3xl border-4 border-surface-muted bg-card shadow-elegant overflow-hidden hover-lift group p-8 space-y-6">
               <div class="flex items-center justify-between">
                  <div class="p-3 rounded-2xl bg-brand-green/10 text-brand-green"><Database class="size-8" /></div>
                  <div class="text-right">
                     <div class="text-xs font-bold uppercase opacity-50">Database Status</div>
                     <div class="text-brand-green font-bold">Synchronized</div>
                  </div>
               </div>
               <div class="space-y-4">
                  <div v-for="i in 3" :key="i" class="flex items-center gap-4 p-3 rounded-xl bg-secondary/50 border border-border">
                     <div class="size-8 rounded-lg bg-background flex items-center justify-center"><Shield class="size-4 text-primary" /></div>
                     <div class="h-2 w-1/2 bg-muted-foreground/30 rounded"></div>
                     <div class="ml-auto size-2 rounded-full bg-brand-green"></div>
                  </div>
               </div>
               <div class="h-12 w-full bg-primary rounded-xl flex items-center justify-center font-bold text-white text-sm">Generate Report</div>
            </div>

            <!-- Meta Integration Visual -->
            <div v-else-if="slides[currentSlide].id === 'meta'" class="relative mx-auto w-full max-w-sm aspect-square rounded-3xl border-4 border-surface-muted bg-card shadow-elegant overflow-hidden hover-lift group p-8">
               <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
               <div class="relative z-10 space-y-8">
                  <div class="flex justify-center">
                     <div class="relative">
                        <div class="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse"></div>
                        <div class="relative size-24 rounded-full bg-primary flex items-center justify-center shadow-brand">
                           <Zap class="size-12 text-white" />
                        </div>
                     </div>
                  </div>
                  <div class="space-y-4">
                     <div class="flex items-center justify-between p-4 rounded-2xl bg-secondary/80 border border-border backdrop-blur">
                        <div class="flex items-center gap-3">
                           <div class="size-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500"><Facebook class="size-6" /></div>
                           <span class="text-sm font-bold">Facebook Ads</span>
                        </div>
                        <div class="size-2 rounded-full bg-brand-green animate-pulse"></div>
                     </div>
                     <div class="flex items-center justify-between p-4 rounded-2xl bg-secondary/80 border border-border backdrop-blur">
                        <div class="flex items-center gap-3">
                           <div class="size-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-500"><Smartphone class="size-6" /></div>
                           <span class="text-sm font-bold">Instagram API</span>
                        </div>
                        <div class="size-2 rounded-full bg-brand-green animate-pulse"></div>
                     </div>
                  </div>
               </div>
            </div>

            <!-- AI Integration Visual -->
            <div v-else class="relative mx-auto w-full max-w-sm aspect-square rounded-3xl border-4 border-surface-muted bg-card shadow-elegant overflow-hidden hover-lift group p-8 overflow-hidden">
               <div class="absolute inset-0 bg-gradient-to-tr from-brand-green/10 via-transparent to-primary/10"></div>
               <div class="relative z-10 h-full flex flex-col justify-center gap-6">
                  <div class="flex items-center gap-4 animate-fade-in">
                     <div class="size-12 rounded-xl bg-brand-green/20 flex items-center justify-center"><Brain class="size-6 text-brand-green" /></div>
                     <div class="flex-1 space-y-2">
                        <div class="h-2 w-3/4 bg-brand-green/40 rounded"></div>
                        <div class="h-2 w-full bg-brand-green/20 rounded"></div>
                     </div>
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                     <div v-for="i in 4" :key="i" class="p-4 rounded-2xl bg-background/60 border border-border backdrop-blur flex flex-col gap-2">
                        <div class="size-3 rounded-full bg-brand-green/40"></div>
                        <div class="h-1.5 w-full bg-muted-foreground/20 rounded"></div>
                        <div class="h-1.5 w-2/3 bg-muted-foreground/10 rounded"></div>
                     </div>
                  </div>
                  <div class="p-4 rounded-2xl bg-primary text-white font-bold text-center text-xs tracking-widest shadow-brand">
                     RUNNING NEURAL ENGINE...
                  </div>
               </div>
            </div>
          </div>
        </transition>
        
        <!-- Glowing background -->
        <div class="absolute inset-0 -z-10 bg-gradient-to-tr from-primary/20 via-brand-red/10 to-brand-green/20 blur-[80px] rounded-full scale-110 animate-pulse"></div>
      </div>
    </div>

    <!-- infinite marquee tech ticker -->
    <div class="border-y border-border bg-surface-muted/60 overflow-hidden mt-8">
      <div class="flex w-max animate-marquee py-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span v-for="(s, i) in [...stacks, ...stacks]" :key="i" class="flex items-center gap-6 px-6 shrink-0">
          <span class="size-1 rounded-full bg-primary" />
          {{ s }}
        </span>
      </div>
    </div>
  </section>
</template>
