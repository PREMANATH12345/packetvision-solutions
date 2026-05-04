<script setup lang="ts">
import { Send } from "lucide-vue-next";

useHead({
  title: 'Contact Us — PacketVision'
})
</script>

<template>
  <section id="contact" class="relative py-20 lg:py-28 bg-surface">
    <div class="container max-w-4xl">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
        <SiteReveal animation="fade-left">
          <div class="flex flex-col justify-center">
            <div class="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              // Let's talk
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Ready to <span class="text-brand-green">build something</span>?
            </h2>
            <p class="text-lg text-muted-foreground mb-8">
              Fill out the form to request a quote, or email us directly at
              <a href="mailto:hello@packetvision.solutions" class="text-foreground hover:text-primary transition-colors font-medium"> hello@packetvision.solutions</a>
            </p>
            <div class="p-6 bg-card border border-border rounded-lg shadow-sm">
              <h3 class="font-display font-semibold mb-2">What happens next?</h3>
              <ul class="space-y-3 text-sm text-muted-foreground mt-4">
                <li class="flex gap-2">
                  <span class="text-primary font-bold">1.</span> We review your requirements within 24 hours.
                </li>
                <li class="flex gap-2">
                  <span class="text-primary font-bold">2.</span> We schedule a brief discovery call.
                </li>
                <li class="flex gap-2">
                  <span class="text-primary font-bold">3.</span> We send a detailed proposal and timeline.
                </li>
              </ul>
            </div>
          </div>
        </SiteReveal>

        <SiteReveal animation="fade-right">
          <div class="bg-card border border-border p-8 rounded-xl shadow-elegant">
            <form class="space-y-6" @submit.prevent>
              <div class="space-y-2">
                <label for="name" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                <input id="name" type="text" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="John Doe" />
              </div>
              
              <div class="space-y-2">
                <label for="email" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                <input id="email" type="email" class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="john@example.com" />
              </div>

              <div class="space-y-2">
                <label for="message" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Message</label>
                <textarea id="message" rows="4" class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Tell us about your project..."></textarea>
              </div>

              <button type="submit" class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full group">
                Send Message
                <Send class="ml-2 size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>
        </SiteReveal>
      </div>
    </div>
  </section>
</template>
