<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown, MessageCircleQuestion } from 'lucide-vue-next'

useHead({
  title: 'FAQ — PacketVision'
})

const categories = ["Process & Timeline", "Pricing & Engagement", "Technology & Stack"]
const activeCategory = ref(categories[0])

const faqs = [
  // Process & Timeline
  { 
    category: "Process & Timeline",
    q: "How long does a typical project take to launch?", 
    a: "It depends heavily on the scope, but we pride ourselves on velocity. An MVP (Minimum Viable Product) or Marketing Site typically takes 3–5 weeks. Complex web applications or custom e-commerce platforms can take 6–10 weeks. We mitigate waiting times by delivering weekly interactive staging builds, so you see progress every 7 days." 
  },
  { 
    category: "Process & Timeline",
    q: "How involved do I need to be during development?", 
    a: "We respect your time. We require a deep dive during the 'Discovery' phase (typically a 2-hour workshop), followed by 30-minute weekly syncs to review the Friday staging releases. We handle all the heavy lifting, engineering, and project management internally." 
  },
  { 
    category: "Process & Timeline",
    q: "What happens after the project goes live?", 
    a: "A launch is just the beginning. We offer ongoing Monthly Retainers covering managed hosting, server maintenance, security patching, and dedicated hours for feature iterations or growth marketing (Meta Ads/SEO). If you prefer to self-manage, we provide a smooth 14-day handover period." 
  },
  
  // Pricing & Engagement
  { 
    category: "Pricing & Engagement",
    q: "How do you price your projects?", 
    a: "We offer two models: Fixed-Scope Bids and Monthly Retainers. For defined projects (like a new website or app), we provide a fixed price based on the scope, typically starting at $3,000. For ongoing product development or marketing, we operate on a flat monthly retainer so you have predictable burn rates with no surprise hourly invoices." 
  },
  { 
    category: "Pricing & Engagement",
    q: "Do you offer equity-based partnerships for startups?", 
    a: "We occasionally take on equity + cash hybrid deals for early-stage startups if we strongly believe in the founders and the market. However, this is highly selective. Our standard engagement is purely cash-based." 
  },

  // Technology & Stack
  { 
    category: "Technology & Stack",
    q: "What technologies do you use to build platforms?", 
    a: "We are framework-agnostic but highly opinionated. For frontend, we heavily utilize Vue/Nuxt and React/Next.js. For backend architecture, we default to Node.js, Python, or PHP depending on the specific use case. Everything is deployed on scalable cloud providers like AWS or DigitalOcean." 
  },
  { 
    category: "Technology & Stack",
    q: "Are the websites you build SEO optimized?", 
    a: "Yes. Technical SEO is baked into our engineering process, not an afterthought. We utilize Server-Side Rendering (SSR) via Nuxt/Next.js, optimize Web Core Vitals, enforce proper semantic HTML, and ensure sub-second page loads. You get a platform that Google loves out of the box." 
  },
  { 
    category: "Technology & Stack",
    q: "Who owns the code once the project is finished?", 
    a: "You do. Upon final payment, full Intellectual Property (IP) rights and the complete source code repository are transferred to your company. There is zero vendor lock-in." 
  }
];

const activeIndex = ref<number | null>(0)

const toggleAccordion = (index: number) => {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<template>
  <div class="overflow-hidden bg-background">
    <!-- Header -->
    <section class="relative pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-border bg-surface">
      <div class="container text-center max-w-3xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-6 shadow-soft text-primary">
          <MessageCircleQuestion class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-6">
          Clear answers to <br/>
          <span class="text-brand-red">complex questions.</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed">
          Everything you need to know about our engineering standards, pricing models, and how we deliver world-class digital products.
        </p>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="relative py-20 lg:py-28">
      <div class="container max-w-4xl">
        
        <!-- Category Tabs -->
        <div class="flex flex-wrap items-center justify-center gap-2 mb-12 animate-fade-in">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="activeCategory = cat"
            :class="['px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border', 
              activeCategory === cat 
                ? 'bg-primary text-primary-foreground border-primary shadow-brand' 
                : 'bg-surface text-muted-foreground border-border hover:border-primary/50 hover:text-foreground'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Accordion -->
        <div class="space-y-4 animate-fade-up">
          <div 
            v-for="(faq, index) in faqs.filter(f => f.category === activeCategory)" 
            :key="faq.q" 
            class="border border-border rounded-xl bg-card overflow-hidden transition-all duration-300"
            :class="{ 'border-primary/50 shadow-elegant': activeIndex === index }"
          >
            <button 
              @click="toggleAccordion(index)"
              class="w-full flex items-center justify-between p-6 text-left hover:bg-surface-muted transition-colors focus:outline-none"
            >
              <h3 class="font-display text-lg md:text-xl font-bold tracking-tight pr-8" :class="{ 'text-primary': activeIndex === index }">
                {{ faq.q }}
              </h3>
              <ChevronDown 
                class="w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-300"
                :class="{ 'rotate-180 text-primary': activeIndex === index }"
              />
            </button>
            
            <div 
              class="grid transition-all duration-300 ease-in-out"
              :class="activeIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
            >
              <div class="overflow-hidden">
                <div class="p-6 pt-0 text-muted-foreground leading-relaxed text-lg border-t border-border mt-2 pt-4">
                  {{ faq.a }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Support CTA -->
        <div class="mt-20 p-8 rounded-2xl bg-surface border border-border text-center animate-fade-up" style="animation-delay: 200ms">
          <h4 class="font-display text-2xl font-bold mb-3">Still have questions?</h4>
          <p class="text-muted-foreground mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 py-2">
            Get in touch
          </NuxtLink>
        </div>

      </div>
    </section>
  </div>
</template>
