<script setup lang="ts">
import { Code2, Send, Briefcase } from "lucide-vue-next";

useHead({
  title: 'Careers — Join PacketVision'
})
</script>

<template>
  <div class="overflow-hidden bg-background">
    <!-- Header -->
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-border bg-surface">
      <div class="container text-center max-w-3xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-6 shadow-soft text-brand-green">
          <Code2 class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-6">
          Build the future.<br/>
          <span class="text-primary">Join our engineering team.</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed">
          We are always looking for incredibly talented Vue, React, and Node.js developers who care deeply about building fast, scalable software. No bureaucracy, just pure engineering.
        </p>
      </div>
    </section>

    <!-- Form Section -->
    <section class="relative py-20 lg:py-28">
      <div class="container max-w-5xl">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div class="animate-fade-in-left">
            <h2 class="font-display text-3xl font-bold mb-4">Why work with us?</h2>
            <div class="space-y-6 text-muted-foreground leading-relaxed mb-8">
              <p>
                PacketVision isn't a factory. We are a boutique engineering studio that takes pride in the craft of coding. We don't use page builders or shortcut tools. We build native applications and complex web platforms from the ground up.
              </p>
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <span class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                  <span><strong>Remote-First Culture:</strong> Work from anywhere. We care about your commits, not your location.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-red mt-2 shrink-0"></span>
                  <span><strong>Modern Tech Stack:</strong> Write Nuxt 3, React, Tailwind, and Node.js. Say goodbye to legacy jQuery codebases.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 shrink-0"></span>
                  <span><strong>Direct Impact:</strong> You aren't just a gear in a machine. You will architect and own the features you build.</span>
                </li>
              </ul>
            </div>
            
            <div class="p-6 rounded-xl bg-surface-muted border border-border flex items-center gap-4">
              <Briefcase class="w-8 h-8 text-primary" />
              <div>
                <h4 class="font-bold">Current Openings</h4>
                <p class="text-sm text-muted-foreground">Frontend Engineer (Vue/Nuxt) — Full Time</p>
                <p class="text-sm text-muted-foreground">Full Stack Developer (Node.js) — Contract</p>
              </div>
            </div>
          </div>

          <div class="bg-card border border-border p-8 rounded-2xl shadow-elegant animate-fade-in-right">
            <h3 class="font-display text-2xl font-bold mb-6">Developer Application Form</h3>
            <form class="space-y-5" @submit.prevent>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="space-y-2">
                  <label for="firstName" class="text-sm font-medium">First Name</label>
                  <input id="firstName" type="text" class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="Linus" />
                </div>
                <div class="space-y-2">
                  <label for="lastName" class="text-sm font-medium">Last Name</label>
                  <input id="lastName" type="text" class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="Torvalds" />
                </div>
              </div>
              
              <div class="space-y-2">
                <label for="email" class="text-sm font-medium">Email Address</label>
                <input id="email" type="email" class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="linus@example.com" />
              </div>

              <div class="space-y-2">
                <label for="portfolio" class="text-sm font-medium">GitHub / Portfolio URL</label>
                <input id="portfolio" type="url" class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="https://github.com/username" />
              </div>

              <div class="space-y-2">
                <label for="stack" class="text-sm font-medium">Primary Tech Stack</label>
                <select id="stack" class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <option value="" disabled selected>Select your strongest skill</option>
                  <option value="vue">Vue.js / Nuxt</option>
                  <option value="react">React / Next.js</option>
                  <option value="node">Node.js / Express</option>
                  <option value="python">Python / Django / FastAPI</option>
                  <option value="mobile">Mobile (React Native / Swift / Kotlin)</option>
                </select>
              </div>

              <div class="space-y-2">
                <label for="message" class="text-sm font-medium">Why do you want to join us?</label>
                <textarea id="message" rows="4" class="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" placeholder="Tell us about your favorite project..."></textarea>
              </div>

              <button type="submit" class="w-full inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 py-2 mt-2 group shadow-brand">
                Submit Application
                <Send class="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  </div>
</template>
