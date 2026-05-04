<script setup lang="ts">
import { Zap, Shield, Headphones, Wallet, Sparkles, Cpu, Github, Twitter, Linkedin, ArrowRight } from "lucide-vue-next";

useHead({
  title: 'About Us — Meet the Engineers',
  meta: [
    { name: 'description', content: 'Learn about PacketVision, our mission, and the senior engineers building your next big product.' }
  ]
})

const whyUsItems = [
  { icon: Zap, title: "Built for speed", desc: "We don't tolerate sluggish interfaces. We enforce ruthless performance budgets, utilizing Edge caching, CDN delivery, and optimized asset loading to ensure sub-second interaction times globally.", color: "text-amber-400" },
  { icon: Shield, title: "Secure by default", desc: "Security is not an afterthought. We implement strict Row Level Security (RLS), encrypted at-rest databases, rotating keys, and OWASP top 10 protections on every project from day one.", color: "text-brand-green" },
  { icon: Headphones, title: "Direct engineer access", desc: "No frustrating account managers or ticket queues. You get direct Slack/WhatsApp access to the senior engineers actively writing the code for your product.", color: "text-primary" },
  { icon: Wallet, title: "Transparent pricing", desc: "Agencies notoriously pad estimates. We work on strict fixed-scope bids or transparent month-to-month retainers. You will never receive a surprise invoice from us.", color: "text-brand-red" },
  { icon: Sparkles, title: "Pixel-perfect engineering", desc: "We bridge the gap between design and development. We build custom, reusable token-based design systems so your brand remains cohesive across every viewport and device.", color: "text-primary" },
  { icon: Cpu, title: "Scales with you", desc: "We build for your next 10,000 users. Our cloud-native architectures automatically scale up during traffic spikes and scale down to save costs during off-hours.", color: "text-brand-green" },
];

const team = [
  {
    name: "Premanath S",
    role: "Founder & Lead Architect",
    img: "/prem.jpeg",
    bio: "Premanath leads the technical vision at PacketVision. With a decade of experience in full-stack engineering and cloud architecture, he ensures that every product we ship is built on a solid, scalable foundation. He is obsessed with clean code and high-performance systems.",
    socials: [
      { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/premanath" }
    ]
  },
  {
    name: "Nanthakumar S",
    role: "Co-Founder & Senior Engineer",
    img: "/nantha.jpeg",
    bio: "Nanthakumar is a specialist in mobile and frontend engineering. He has a track record of building intuitive, responsive interfaces for both web and mobile platforms. He leads our mobile development efforts, ensuring a seamless user experience across Android and iOS.",
    socials: [
      { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/nanthakumars016" }
    ]
  }
];
</script>

<template>
  <div class="overflow-hidden">
    <!-- Story Section -->
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <div class="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                // Our Story
              </div>
              <h1 class="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                We build software that <span class="text-brand-red">solves actual problems.</span>
              </h1>
              <div class="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  PacketVision started with a simple observation: the digital agency model is broken. Too many businesses pay premium prices for outsourced, slow, and unmaintainable WordPress templates masquerading as custom software.
                </p>
                <p>
                  We decided to build a different kind of studio. A studio composed entirely of senior practitioners who care deeply about the craft of engineering. We don't use bloated page builders. We write clean, performant, modern code that acts as a scalable foundation for your business.
                </p>
                <p class="font-medium text-foreground border-l-4 border-primary pl-4">
                  "Our mission is to arm ambitious companies with the same caliber of technology used by top-tier tech giants, without the enterprise overhead."
                </p>
              </div>
            </div>
          </SiteReveal>
          
          <SiteReveal animation="fade-right">
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-brand-red/20 blur-2xl rounded-full opacity-50"></div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" alt="Team working" class="relative rounded-2xl shadow-elegant border border-border object-cover aspect-[4/3] grayscale hover:grayscale-0 transition-all duration-700" />
              
              <!-- Floating stat card -->
              <div class="absolute -bottom-8 -left-8 bg-card border border-border p-6 rounded-xl shadow-elegant animate-float hidden md:block">
                <div class="font-display text-4xl font-bold text-primary mb-1">50+</div>
                <div class="font-mono text-xs uppercase tracking-widest text-muted-foreground">Digital Products Shipped</div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Why Us Section -->
    <SiteReveal animation="fade-up" :delay="200">
      <section class="relative py-24 bg-surface border-y border-border">
        <div class="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]"></div>
        <div class="container relative z-10">
          <div class="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
            <h2 class="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              The technical advantage.
            </h2>
            <p class="text-lg text-muted-foreground">
              We don't cut corners. Every decision we make prioritizes performance, security, and developer experience.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="(it, i) in whyUsItems" :key="it.title" class="animate-fade-up" :style="{ animationDelay: `${i * 100}ms` }">
              <div class="group relative rounded-2xl border border-border bg-card p-8 h-full overflow-hidden hover-lift transition-all duration-300 hover:shadow-brand">
                <div class="absolute -top-24 -right-24 size-48 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
                
                <div class="size-12 rounded-xl bg-secondary grid place-items-center mb-6 transition-transform group-hover:-translate-y-2 group-hover:scale-110">
                  <component :is="it.icon" :class="['size-6', it.color]" />
                </div>
                
                <h3 class="font-display text-xl font-bold tracking-tight mb-3">{{ it.title }}</h3>
                <p class="text-muted-foreground leading-relaxed">{{ it.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- Team Section -->
    <SiteReveal animation="scale">
      <section id="team" class="relative py-24">
        <div class="container">
          <div class="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
            <h2 class="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Led by engineering
            </h2>
            <p class="text-lg text-muted-foreground">
              No bloated management layers. You partner directly with the architects building your vision.
            </p>
          </div>

          <div class="flex flex-col items-center gap-12">
            <div v-for="(member, i) in team" :key="member.name" class="w-full max-w-3xl animate-scale-in" :style="{ animationDelay: `${i * 100}ms` }">
              <div class="rounded-3xl border border-border bg-card overflow-hidden hover-lift flex flex-col md:flex-row items-center p-8 md:p-12 gap-8 shadow-soft">
                
                <div class="shrink-0 relative mx-auto size-40 md:size-48 rounded-full overflow-hidden border-4 border-secondary shadow-lg group">
                  <img :src="member.img" :alt="member.name" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                
                <div class="text-center md:text-left flex-1">
                  <h3 class="font-display text-2xl font-bold tracking-tight mb-1">{{ member.name }}</h3>
                  <p class="text-sm font-bold uppercase tracking-wider text-primary mb-4">{{ member.role }}</p>
                  <p class="text-lg text-muted-foreground leading-relaxed mb-6">{{ member.bio }}</p>
                  
                  <div class="flex flex-wrap items-center justify-center md:justify-start gap-4">
                    <NuxtLink :to="'/team/' + member.name.split(' ')[0].toLowerCase()" class="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline group/link">
                      View Detailed Profile
                      <ArrowRight class="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </NuxtLink>
                    <div class="h-4 w-px bg-border mx-2 hidden sm:block"></div>
                    <div class="flex items-center gap-4">
                      <a v-for="social in member.socials" :key="social.name" :href="social.url" class="p-2 rounded-md bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" :aria-label="social.name">
                        <component :is="social.icon" class="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
