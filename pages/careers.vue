<script setup lang="ts">
import { ref } from "vue";
import { Code2, Send, Briefcase, CheckCircle2 } from "lucide-vue-next";

useSeoMeta({
  title: 'Careers — Join PacketVision Engineering Team',
  description: 'Apply for Vue, Nuxt, React Native, Flutter, and Node.js engineering roles at PacketVision Solutions.',
  ogTitle: 'Careers at PacketVision Solutions',
  ogImage: '/images/studio-collaboration.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/careers' }]
})

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const portfolio = ref('')
const stack = ref('')
const message = ref('')
const applied = ref(false)

const handleApply = () => {
  if (!firstName.value.trim() || !email.value.trim()) return
  applied.value = true
}
</script>

<template>
  <div class="overflow-hidden bg-background">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 border-b border-border bg-surface">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none" />
      <div class="container relative z-10 text-center max-w-3xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-brand-green/10 mb-6 shadow-soft text-brand-green">
          <Code2 class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Build the future.<br />
          <span class="text-primary">Join our engineering team.</span>
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed">
          We partner with builders who care deeply about clean Vue, React, Mobile, and Node.js systems. Zero bureaucracy—pure shipping.
        </p>
      </div>
    </section>

    <section class="relative py-16 sm:py-20 lg:py-28">
      <div class="container max-w-5xl">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <SiteReveal animation="fade-left" class="lg:col-span-5">
            <div>
              <h2 class="font-display text-3xl font-extrabold mb-4">Why engineer here?</h2>
              <p class="text-muted-foreground leading-relaxed mb-6">
                PacketVision is a boutique product studio. We build real mobile apps and enterprise platforms from clean modern foundations—no bloated templates.
              </p>

              <div class="rounded-2xl border border-border bg-card p-2 shadow-soft mb-6">
                <img
                  src="/images/studio-collaboration.jpg"
                  alt="PacketVision engineering culture"
                  class="w-full rounded-xl aspect-[16/10] object-cover"
                />
              </div>

              <ul class="space-y-3 text-sm text-muted-foreground mb-8">
                <li class="flex items-start gap-2.5">
                  <span class="size-2 rounded-full bg-primary mt-1.5 shrink-0"></span>
                  <span><strong class="text-foreground">Remote-First Culture:</strong> Asynchronous clarity and deep focus blocks.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="size-2 rounded-full bg-brand-red mt-1.5 shrink-0"></span>
                  <span><strong class="text-foreground">Modern Stack:</strong> Nuxt 3, React Native, TypeScript, Node.js, and AWS.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="size-2 rounded-full bg-brand-green mt-1.5 shrink-0"></span>
                  <span><strong class="text-foreground">High Ownership:</strong> Architect and ship real production features end-to-end.</span>
                </li>
              </ul>

              <SiteSpotlightCard class="p-5 bg-surface flex items-start gap-4">
                <Briefcase class="size-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 class="font-display font-bold text-base mb-1">Current Openings</h4>
                  <p class="text-xs text-muted-foreground">Frontend Engineer (Vue / Nuxt 3) — Full Time</p>
                  <p class="text-xs text-muted-foreground mt-1">Full-Stack / Mobile Engineer — Contract</p>
                </div>
              </SiteSpotlightCard>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right" class="lg:col-span-7">
            <SiteSpotlightCard class="p-6 sm:p-10 shadow-elegant">
              <div v-if="applied" class="py-12 text-center space-y-4">
                <div class="size-14 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto">
                  <CheckCircle2 class="size-8" />
                </div>
                <h3 class="font-display text-2xl font-extrabold">Application Submitted!</h3>
                <p class="text-sm text-muted-foreground max-w-md mx-auto">
                  Thanks, {{ firstName }}. Our engineering leads will review your GitHub/portfolio and reach out shortly.
                </p>
                <button
                  @click="applied = false; firstName = ''; lastName = ''; email = ''; portfolio = ''; stack = ''; message = ''"
                  class="inline-flex items-center justify-center rounded-full border border-border px-6 py-2 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  Submit Another
                </button>
              </div>

              <div v-else>
                <h3 class="font-display text-2xl font-extrabold mb-6">Developer Application Form</h3>
                <form class="space-y-5" @submit.prevent="handleApply">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div class="space-y-2">
                      <label for="firstName" class="text-sm font-semibold">First Name</label>
                      <input id="firstName" v-model="firstName" required type="text" class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" placeholder="Linus" />
                    </div>
                    <div class="space-y-2">
                      <label for="lastName" class="text-sm font-semibold">Last Name</label>
                      <input id="lastName" v-model="lastName" required type="text" class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" placeholder="Torvalds" />
                    </div>
                  </div>

                  <div class="space-y-2">
                    <label for="email" class="text-sm font-semibold">Email Address</label>
                    <input id="email" v-model="email" required type="email" class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" placeholder="linus@example.com" />
                  </div>

                  <div class="space-y-2">
                    <label for="portfolio" class="text-sm font-semibold">GitHub / Portfolio URL</label>
                    <input id="portfolio" v-model="portfolio" required type="url" class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" placeholder="https://github.com/username" />
                  </div>

                  <div class="space-y-2">
                    <label for="stack" class="text-sm font-semibold">Primary Tech Stack</label>
                    <select id="stack" v-model="stack" required class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
                      <option value="" disabled>Select your strongest skill</option>
                      <option value="vue">Vue.js / Nuxt 3</option>
                      <option value="react">React / Next.js</option>
                      <option value="node">Node.js / TypeScript</option>
                      <option value="python">Python / FastAPI / AI</option>
                      <option value="mobile">Mobile (React Native / Flutter / Swift / Kotlin)</option>
                    </select>
                  </div>

                  <div class="space-y-2">
                    <label for="message" class="text-sm font-semibold">What's a project you're proud of?</label>
                    <textarea id="message" v-model="message" required rows="4" class="flex min-h-[100px] w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30" placeholder="Share architecture highlights, scale, or links..."></textarea>
                  </div>

                  <button type="submit" class="w-full inline-flex items-center justify-center rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 group shadow-brand transition-all hover:-translate-y-0.5">
                    Submit Application
                    <Send class="ml-2 size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>
  </div>
</template>
