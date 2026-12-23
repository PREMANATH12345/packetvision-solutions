<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { Send, CheckCircle2, Mail, Clock, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Contact PacketVision — Start Your App, Web, or Integration Project',
  description: 'Request a free architecture roadmap and quote for Android & iOS apps, custom CRM/ERP software, or WhatsApp, Meta, Facebook, and Gmail integrations.',
  ogTitle: 'Contact PacketVision Solutions',
  ogImage: '/images/enterprise-operations.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/contact' }]
})

const route = useRoute()
const name = ref('')
const email = ref('')
const projectType = ref('Mobile App (Android & iOS)')
const message = ref('')
const submitted = ref(false)

onMounted(() => {
  if (typeof route.query.type === 'string' && route.query.type) {
    projectType.value = route.query.type
  }
  if (typeof route.query.contact === 'string' && route.query.contact) {
    const val = route.query.contact.trim()
    if (val.includes('@')) {
      email.value = val
    } else {
      message.value = `Please reach me at: ${val}\n\n`
    }
  }
})

const integrationOptions: { label: string; icon: BrandKey }[] = [
  { label: 'WhatsApp', icon: 'whatsapp' },
  { label: 'Meta', icon: 'meta' },
  { label: 'Facebook', icon: 'facebook' },
  { label: 'Gmail', icon: 'gmail' },
  { label: 'Razorpay', icon: 'razorpay' },
  { label: 'AWS', icon: 'aws' },
]

const handleSubmit = () => {
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) return
  submitted.value = true
}
</script>

<template>
  <section id="contact" class="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 bg-surface min-h-[85vh]">
    <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-50 pointer-events-none" />
    <div class="container max-w-5xl relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <SiteReveal animation="fade-left" class="lg:col-span-5">
          <div class="flex flex-col">
            <span class="inline-flex w-fit items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
              Let's Talk
            </span>
            <h1 class="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Ready to <span class="text-brand-green">build something</span> remarkable?
            </h1>
            <p class="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
              Share your project goals below, or reach us directly via
              <a href="mailto:hello@packetvision.solutions" class="text-foreground hover:text-primary transition-colors font-semibold underline decoration-border underline-offset-4">hello@packetvision.solutions</a>.
            </p>

            <!-- Direct Software & Channel Integration Strip -->
            <div class="mb-6">
              <div class="text-xs font-semibold text-muted-foreground mb-2.5">Popular integrations we set up for clients:</div>
              <div class="flex flex-wrap gap-2">
                <div v-for="opt in integrationOptions" :key="opt.label" class="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold shadow-soft">
                  <SiteBrandIcon :name="opt.icon" size-class="size-4" />
                  <span>{{ opt.label }}</span>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-border bg-card p-2 shadow-soft mb-6">
              <img
                src="/images/enterprise-operations.jpg"
                alt="PacketVision engineering discovery consultation"
                class="w-full rounded-xl aspect-[16/10] object-cover"
              />
            </div>

            <div class="p-6 bg-card border border-border rounded-2xl shadow-soft space-y-4">
              <h3 class="font-display font-bold text-base">What happens next?</h3>
              <ul class="space-y-3 text-sm text-muted-foreground">
                <li class="flex items-start gap-2.5">
                  <Clock class="size-4 text-primary shrink-0 mt-0.5" />
                  <span><strong class="text-foreground">Within 24h:</strong> A senior architect reviews your requirements.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <Mail class="size-4 text-brand-red shrink-0 mt-0.5" />
                  <span><strong class="text-foreground">Discovery Call:</strong> We align on scope, UX, and integrations.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <ShieldCheck class="size-4 text-brand-green shrink-0 mt-0.5" />
                  <span><strong class="text-foreground">Clear Proposal:</strong> Fixed-scope roadmap &amp; Friday sprint schedule.</span>
                </li>
              </ul>
            </div>
          </div>
        </SiteReveal>

        <SiteReveal animation="fade-right" class="lg:col-span-7">
          <SiteSpotlightCard class="p-6 sm:p-10 shadow-elegant">
            <div v-if="submitted" class="py-12 text-center space-y-5">
              <div class="size-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto">
                <CheckCircle2 class="size-9" />
              </div>
              <h2 class="font-display text-3xl font-extrabold tracking-tight">Inquiry Received!</h2>
              <p class="text-muted-foreground max-w-md mx-auto">
                Thanks, <span class="font-semibold text-foreground">{{ name }}</span>. Our lead architect will review your {{ projectType }} brief and reply within 24 hours.
              </p>
              <button
                @click="submitted = false; name = ''; email = ''; message = ''"
                class="inline-flex items-center justify-center rounded-full border border-border px-6 py-2.5 text-sm font-semibold hover:bg-secondary transition-colors"
              >
                Send Another Message
              </button>
            </div>

            <form v-else class="space-y-5 sm:space-y-6" @submit.prevent="handleSubmit">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="space-y-2">
                  <label for="name" class="text-sm font-semibold">Full Name</label>
                  <input
                    id="name"
                    v-model="name"
                    type="text"
                    required
                    class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                    placeholder="Alex Morgan"
                  />
                </div>

                <div class="space-y-2">
                  <label for="email" class="text-sm font-semibold">Work Email (Gmail / Corporate)</label>
                  <input
                    id="email"
                    v-model="email"
                    type="email"
                    required
                    class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                    placeholder="alex@company.com"
                  />
                </div>
              </div>

              <div class="space-y-2">
                <label for="projectType" class="text-sm font-semibold">What are we building?</label>
                <select
                  id="projectType"
                  v-model="projectType"
                  class="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                >
                  <option>Mobile App (Android &amp; iOS)</option>
                  <option>Enterprise Web Platform / SaaS</option>
                  <option>Custom Software (CRM / Billing / ERP)</option>
                  <option>WhatsApp, Meta, Facebook &amp; Gmail Integration</option>
                  <option>Cloud Infrastructure &amp; DevOps</option>
                </select>
              </div>

              <div class="space-y-2">
                <label for="message" class="text-sm font-semibold">Project Brief &amp; Timeline</label>
                <textarea
                  id="message"
                  v-model="message"
                  required
                  rows="5"
                  class="flex min-h-[120px] w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                  placeholder="Tell us what you want to launch, integrations needed (WhatsApp, Meta, Gmail, Razorpay), and your target timeline..."
                ></textarea>
              </div>

              <button
                type="submit"
                class="inline-flex items-center justify-center rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 w-full group shadow-brand transition-all hover:-translate-y-0.5"
              >
                Send Project Brief
                <Send class="ml-2 size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </SiteSpotlightCard>
        </SiteReveal>
      </div>
    </div>
  </section>
</template>
