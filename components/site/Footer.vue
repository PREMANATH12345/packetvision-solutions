<script setup lang="ts">
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  Send
} from 'lucide-vue-next'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Process', href: '/process' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  { label: 'Android Development', href: '/services/android' },
  { label: 'iOS Development', href: '/services/ios' },
  { label: 'Custom Software', href: '/services/custom' },
  { label: 'UI/UX Design', href: '/services/design' },
  { label: 'Cloud Solutions', href: '/services/cloud' },
]

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Facebook, href: '#', label: 'Facebook' },
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="relative border-t border-border bg-background pt-20 pb-10 overflow-hidden">
    <!-- Background Accents -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden -z-10">
      <div class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-[100px]"></div>
    </div>

    <div class="container relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        <!-- Company Info -->
        <div class="space-y-6">
          <NuxtLink to="/" class="flex items-center gap-2.5 group">
            <img src="/logo.png" alt="PacketVision logo" class="h-8 w-8 object-contain transition-transform group-hover:scale-110" />
            <span class="text-xl font-display font-bold tracking-tight">PacketVision</span>
          </NuxtLink>
          <p class="text-muted-foreground leading-relaxed max-w-xs">
            Empowering businesses with cutting-edge software solutions. We build digital experiences that matter.
          </p>
          <div class="flex items-center gap-4">
            <a 
              v-for="social in socials" 
              :key="social.label"
              :href="social.href"
              class="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
              :aria-label="social.label"
            >
              <component :is="social.icon" class="size-5" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-6">
          <h3 class="text-sm font-bold uppercase tracking-wider text-foreground">Company</h3>
          <ul class="space-y-4">
            <li v-for="link in quickLinks" :key="link.label">
              <NuxtLink 
                :to="link.href" 
                class="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <ArrowRight class="size-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div class="space-y-6">
          <h3 class="text-sm font-bold uppercase tracking-wider text-foreground">Services</h3>
          <ul class="space-y-4">
            <li v-for="service in services" :key="service.label">
              <NuxtLink 
                :to="service.href" 
                class="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <ArrowRight class="size-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                {{ service.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter & Contact -->
        <div class="space-y-6">
          <h3 class="text-sm font-bold uppercase tracking-wider text-foreground">Stay Updated</h3>
          <p class="text-sm text-muted-foreground">Subscribe to our newsletter for the latest tech insights.</p>
          <form class="relative group" @submit.prevent>
            <input 
              type="email" 
              placeholder="Your email" 
              class="w-full h-12 bg-secondary/50 border border-border rounded-xl px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <button 
              type="submit" 
              class="absolute right-1 top-1 bottom-1 w-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors shadow-brand"
            >
              <Send class="size-4" />
            </button>
          </form>

          <div class="pt-4 space-y-4">
            <div class="flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin class="size-5 text-primary shrink-0" />
              <span>123 Innovation Way, Tech Suite 500, Silicon Valley, CA</span>
            </div>
            <div class="flex items-center gap-3 text-sm text-muted-foreground">
              <Mail class="size-5 text-primary shrink-0" />
              <a href="mailto:hello@packetvision.io" class="hover:text-primary transition-colors">hello@packetvision.io</a>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="mt-20 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
        <p class="text-sm text-muted-foreground">
          © {{ currentYear }} <span class="font-bold text-foreground">PacketVision Solutions</span>. All rights reserved.
        </p>
        <div class="flex items-center gap-8">
          <NuxtLink to="/privacy" class="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/terms" class="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</NuxtLink>
          <NuxtLink to="/cookies" class="text-sm text-muted-foreground hover:text-primary transition-colors">Cookie Policy</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.container {
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}
</style>
