<script setup lang="ts">
import { ref } from 'vue'
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-vue-next'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Studio', href: '/about' },
  { label: 'Delivery Process', href: '/process' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  { label: 'Android & iOS Apps', href: '/services/mobile' },
  { label: 'Enterprise Web Platforms', href: '/services/web' },
  { label: 'Custom CRM & Billing', href: '/services/custom' },
  { label: 'Cloud & DevOps', href: '/services/cloud' },
  { label: 'Growth & Meta API', href: '/services/growth' },
]

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/premanath', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
]

const newsletterEmail = ref('')
const subscribed = ref(false)

const handleSubscribe = () => {
  if (!newsletterEmail.value.trim()) return
  subscribed.value = true
  newsletterEmail.value = ''
}

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="relative border-t border-border bg-background pt-20 pb-10 overflow-hidden">
    <!-- Subtle Background Accents -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden -z-10">
      <div class="absolute top-0 left-1/4 w-[480px] h-[480px] bg-primary/5 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-0 right-1/4 w-[380px] h-[380px] bg-brand-red/5 rounded-full blur-[100px]"></div>
    </div>

    <div class="container relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        <!-- Company Info -->
        <div class="space-y-5">
          <NuxtLink to="/" class="flex items-center gap-3 group w-fit">
            <img src="/logo.png" alt="PacketVision logo" class="h-10 w-10 object-contain transition-transform group-hover:scale-110" />
            <div>
              <span class="text-xl font-display font-bold tracking-tight block leading-none">PacketVision</span>
              <span class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Develop. Deploy. Grow.</span>
            </div>
          </NuxtLink>
          <p class="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Senior-led software engineering studio crafting native mobile apps, enterprise web platforms, and custom business systems.
          </p>
          <div class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground">
            <ShieldCheck class="size-3.5 text-brand-green" />
            <span>100% IP &amp; Source Code Ownership</span>
          </div>
          <div class="flex items-center gap-3 pt-1">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="size-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
              :aria-label="social.label"
            >
              <component :is="social.icon" class="size-4" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Company</h3>
          <ul class="space-y-3.5">
            <li v-for="link in quickLinks" :key="link.label">
              <NuxtLink
                :to="link.href"
                class="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <ArrowRight class="size-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div class="space-y-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Capabilities</h3>
          <ul class="space-y-3.5">
            <li v-for="service in services" :key="service.label">
              <NuxtLink
                :to="service.href"
                class="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <ArrowRight class="size-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                {{ service.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter & Contact -->
        <div class="space-y-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-foreground">Engineering Dispatch</h3>
          <p class="text-sm text-muted-foreground">Architecture notes and release updates—no spam.</p>

          <div v-if="subscribed" class="flex items-center gap-2.5 rounded-xl border border-brand-green/30 bg-brand-green/10 p-3.5 text-sm text-brand-green font-medium">
            <CheckCircle2 class="size-4 shrink-0" />
            <span>You're subscribed to our engineering dispatch.</span>
          </div>

          <form v-else class="relative group" @submit.prevent="handleSubscribe">
            <input
              v-model="newsletterEmail"
              type="email"
              required
              placeholder="founder@company.com"
              class="w-full h-11 bg-surface border border-border rounded-xl px-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              class="absolute right-1.5 top-1.5 bottom-1.5 w-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
            >
              <Send class="size-3.5" />
            </button>
          </form>

          <div class="pt-2 space-y-3">
            <div class="flex items-start gap-2.5 text-sm text-muted-foreground">
              <MapPin class="size-4 text-primary shrink-0 mt-0.5" />
              <span>Remote-First Global Studio • India &amp; US</span>
            </div>
            <div class="flex items-center gap-2.5 text-sm text-muted-foreground">
              <Mail class="size-4 text-primary shrink-0" />
              <a href="mailto:hello@packetvision.solutions" class="hover:text-primary transition-colors">hello@packetvision.solutions</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-xs text-muted-foreground">
          © {{ currentYear }} <span class="font-semibold text-foreground">PacketVision Solutions</span>. All rights reserved.
        </p>
        <div class="flex items-center gap-6 text-xs text-muted-foreground">
          <NuxtLink to="/process" class="hover:text-primary transition-colors">Delivery SLA</NuxtLink>
          <NuxtLink to="/faq" class="hover:text-primary transition-colors">IP &amp; Security</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-primary transition-colors">Book Discovery</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
