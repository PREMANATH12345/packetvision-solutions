<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { 
  X, Smartphone, Globe, ArrowRight, Database, 
  Zap, Shield, Clock, LineChart, Code2, Users,
  MessageSquare, Search, Play, Layers, Rocket,
  ChevronDown, ChevronUp, Check
} from 'lucide-vue-next'
import Hero from '~/components/site/Hero.vue'
import Stats from '~/components/site/Stats.vue'

useHead({
  title: 'PacketVision — Android & iOS Apps and Enterprise Web Platforms',
  meta: [
    {
      name: 'description',
      content: 'PacketVision builds high-performance Android & iOS applications, enterprise web platforms, and custom software like CRM, Billing, and Attendance systems.'
    }
  ]
})

// Modal Logic
const showModal = ref(false)

onMounted(() => {
  // Show popup after 5 seconds
  setTimeout(() => {
    showModal.value = true
  }, 5000)
})

const closeModal = () => {
  showModal.value = false
}

// FAQ Logic
const activeFaq = ref<number | null>(null)
const faqs = [
  {
    q: "How long does it take to build a custom application?",
    a: "Timeline varies by complexity. A typical MVP (Minimum Viable Product) takes between 6-10 weeks. Enterprise platforms may take 4-6 months of focused engineering."
  },
  {
    q: "Will I own the source code after the project is complete?",
    a: "Absolutely. Once the final payment is settled, 100% ownership of the source code and intellectual property is transferred to you."
  },
  {
    q: "Do you provide post-launch maintenance and support?",
    a: "Yes, we offer ongoing maintenance retainers to ensure your software stays updated, secure, and compatible with new OS versions (Android/iOS)."
  },
  {
    q: "Can you integrate with my existing CRM or database?",
    a: "We are experts at API integrations. We can connect your new software to almost any modern platform, including Salesforce, HubSpot, or legacy SQL databases."
  }
]

// Process Steps
const processSteps = [
  {
    title: "Discovery & Requirements",
    desc: "We dive deep into your business logic, user personas, and core objectives to gather every technical detail.",
    icon: MessageSquare,
    color: "text-primary"
  },
  {
    title: "R&D & Architecture",
    desc: "Our architects design the engine. We select the right stack and plan for high-scale database performance.",
    icon: Search,
    color: "text-brand-red"
  },
  {
    title: "Interactive Prototype",
    desc: "We build a functional demo so you can see the UX/UI and core flow before we commit to full-scale engineering.",
    icon: Play,
    color: "text-amber-500"
  },
  {
    title: "Sprint-Based Development",
    desc: "We ship code every week. You get a staging link every Friday to review actual progress stage-by-stage.",
    icon: Layers,
    color: "text-brand-green"
  },
  {
    title: "Full Project Launch",
    desc: "Final QA, penetration testing, and a coordinated high-scale launch on App Stores or Cloud Infrastructure.",
    icon: Rocket,
    color: "text-primary"
  }
]

// Tech Stack
const techStack = [
  "Nuxt.js", "Vue 3", "Node.js", "TypeScript", "Flutter", 
  "React Native", "PostgreSQL", "AWS", "Docker", "Python"
]
</script>

<template>
  <div class="relative">
    <Hero />
    
    <!-- What We Do Section -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-surface border-y border-border relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]"></div>
        <div class="container relative z-10">
          <div class="text-center max-w-3xl mx-auto mb-16 animate-fade-up">
            <div class="font-mono text-xs uppercase tracking-widest text-brand-red mb-3">
              // Our Core Expertise
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Everything your business needs to <span class="text-brand-green">scale digitally.</span>
            </h2>
            <p class="text-lg text-muted-foreground">
              We don't just build software. We engineer revenue-generating ecosystems for ambitious companies. Here is how we help you win:
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <!-- Android Apps Card -->
            <div class="group bg-card border border-border p-8 rounded-2xl shadow-soft hover-lift transition-all duration-500 hover:border-primary/50 relative overflow-hidden flex flex-col">
              <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <Smartphone class="w-32 h-32 text-primary" />
              </div>
              <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Smartphone class="w-7 h-7" />
              </div>
              <h3 class="font-display text-2xl font-bold mb-3">Native Android & iOS Apps</h3>
              <p class="text-muted-foreground leading-relaxed mb-6">
                We design and develop high-performance mobile applications for both Android and Apple devices. From sleek UI/UX to complex backend API integrations, we handle the entire Google Play and App Store lifecycle.
              </p>
              <NuxtLink to="/services/mobile" class="inline-flex items-center text-primary font-semibold hover:underline mt-auto">
                Explore Mobile Development <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </NuxtLink>
            </div>

            <!-- Web Platforms Card -->
            <div class="group bg-card border border-border p-8 rounded-2xl shadow-soft hover-lift transition-all duration-500 hover:border-brand-red/50 relative overflow-hidden flex flex-col">
              <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <Globe class="w-32 h-32 text-brand-red" />
              </div>
              <div class="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6 text-brand-red">
                <Globe class="w-7 h-7" />
              </div>
              <h3 class="font-display text-2xl font-bold mb-3">Enterprise Web Platforms</h3>
              <p class="text-muted-foreground leading-relaxed mb-6">
                Corporate websites, SaaS dashboards, and highly scalable E-commerce systems. We utilize modern frameworks (Vue, Nuxt, React) to deliver ultra-fast, SEO-optimized web experiences that convert.
              </p>
              <NuxtLink to="/services/web" class="inline-flex items-center text-brand-red font-semibold hover:underline mt-auto">
                Explore Web Development <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </NuxtLink>
            </div>

            <!-- Custom Software Card -->
            <div class="group bg-card border border-border p-8 rounded-2xl shadow-soft hover-lift transition-all duration-500 hover:border-brand-green/50 relative overflow-hidden flex flex-col">
              <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <Database class="w-32 h-32 text-brand-green" />
              </div>
              <div class="w-14 h-14 bg-brand-green/10 rounded-xl flex items-center justify-center mb-6 text-brand-green">
                <Database class="w-7 h-7" />
              </div>
              <h3 class="font-display text-2xl font-bold mb-3">Custom Software (Like CRM, Billing & Others)</h3>
              <p class="text-muted-foreground leading-relaxed mb-6">
                Stop using off-the-shelf software that doesn't fit your workflow. We build custom ERPs, CRM systems, automated billing engines, and attendance management platforms perfectly tailored to your business operations.
              </p>
              <NuxtLink to="/services/custom" class="inline-flex items-center text-brand-green font-semibold hover:underline mt-auto">
                Explore Custom Software <ArrowRight class="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>    <!-- Detailed "Why Choose Us" Section -->
    <section class="py-24 bg-background border-b border-border relative">
      <div class="container max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <h2 class="font-display text-4xl font-bold tracking-tighter mb-6">
                Why partner with PacketVision?
              </h2>
              <p class="text-lg text-muted-foreground leading-relaxed mb-8">
                We are not just another outsourced dev shop. We act as your fractional CTO and dedicated engineering team. We don't write cheap code—we build secure, scalable infrastructure that handles millions of requests without breaking a sweat.
              </p>
              
              <div class="space-y-6">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-amber-400/10 rounded-lg flex items-center justify-center shrink-0">
                    <Zap class="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 class="font-bold text-lg mb-1">Ruthless Performance</h4>
                    <p class="text-muted-foreground">Every app and site we build is heavily optimized for sub-second load times. Speed directly equals higher conversion rates.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                    <Shield class="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 class="font-bold text-lg mb-1">Bank-Grade Security</h4>
                    <p class="text-muted-foreground">We implement best-practice authentication, encrypted databases, and robust APIs to ensure your customer data is bulletproof.</p>
                  </div>
                </div>
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Clock class="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 class="font-bold text-lg mb-1">Transparent Timelines</h4>
                    <p class="text-muted-foreground">We operate on strict weekly sprints. You will receive a staging link every Friday to see actual progress and provide feedback.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <div class="relative">
               <div class="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-brand-green/10 rounded-3xl blur-2xl"></div>
               <div class="relative bg-surface-muted border border-border p-8 rounded-3xl shadow-elegant">
                  <div class="flex items-center gap-4 mb-8 pb-8 border-b border-border">
                    <div class="w-16 h-16 bg-card border border-border rounded-xl flex items-center justify-center shadow-sm">
                      <Code2 class="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <h3 class="font-display font-bold text-xl">Clean Architecture</h3>
                      <p class="text-sm text-muted-foreground">Maintainable codebases</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-4 mb-8 pb-8 border-b border-border">
                    <div class="w-16 h-16 bg-card border border-border rounded-xl flex items-center justify-center shadow-sm">
                      <Users class="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <h3 class="font-display font-bold text-xl">Direct Communication</h3>
                      <p class="text-sm text-muted-foreground">Talk directly to engineers</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="w-16 h-16 bg-card border border-border rounded-xl flex items-center justify-center shadow-sm">
                      <LineChart class="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <h3 class="font-display font-bold text-xl">Growth Focused</h3>
                      <p class="text-sm text-muted-foreground">Built to scale your MRR</p>
                    </div>
                  </div>
               </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>>

    <SiteReveal animation="scale">
      <Stats />
    </SiteReveal>

    <!-- Our Process Section -->
    <section class="py-24 bg-surface border-y border-border overflow-hidden">
      <div class="container relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-20">
          <div class="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            // The Roadmap
          </div>
          <h2 class="font-display text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            How we bring your <span class="text-brand-red">vision to life.</span>
          </h2>
          <p class="text-lg text-muted-foreground">
            A battle-tested 5-phase engineering cycle designed for speed and reliability.
          </p>
        </div>

        <div class="relative max-w-5xl mx-auto">
          <!-- Connector Line (Desktop) -->
          <div class="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden lg:block"></div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <SiteReveal v-for="(step, i) in processSteps" :key="step.title" animation="fade-up" :delay="i * 100">
              <div class="relative group">
                <!-- Step Circle -->
                <div class="relative z-10 w-16 h-16 bg-card border border-border rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-soft group-hover:border-primary/50 transition-colors duration-500">
                  <component :is="step.icon" :class="['w-8 h-8', step.color]" />
                  <div class="absolute -top-3 -right-3 w-7 h-7 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg">0{{ i + 1 }}</div>
                </div>
                
                <div class="text-center">
                  <h3 class="font-display font-bold text-lg mb-3">{{ step.title }}</h3>
                  <p class="text-sm text-muted-foreground leading-relaxed">{{ step.desc }}</p>
                </div>
              </div>
            </SiteReveal>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack Section -->
    <section class="py-24 bg-background border-b border-border overflow-hidden">
      <div class="container">
        <div class="text-center mb-12">
          <h3 class="font-display text-2xl font-bold text-muted-foreground/50 uppercase tracking-widest">Our Trusted Tech Stack</h3>
        </div>
        <div class="flex flex-wrap justify-center gap-6 md:gap-12 opacity-40 hover:opacity-100 transition-opacity duration-500">
          <div v-for="tech in techStack" :key="tech" class="flex items-center gap-2 grayscale hover:grayscale-0 transition-all">
            <Check class="w-4 h-4 text-primary" />
            <span class="font-mono text-sm font-bold">{{ tech }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-24 bg-surface">
      <div class="container max-w-4xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="font-display text-4xl font-bold tracking-tighter mb-4">Frequently Asked Questions</h2>
          <p class="text-muted-foreground">Everything you need to know before we start your project.</p>
        </div>

        <div class="space-y-4">
          <div v-for="(faq, i) in faqs" :key="i" class="bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300">
            <button 
              @click="activeFaq = activeFaq === i ? null : i"
              class="w-full p-6 text-left flex items-center justify-between hover:bg-secondary/50 transition-colors"
            >
              <span class="font-bold text-lg">{{ faq.q }}</span>
              <component :is="activeFaq === i ? ChevronUp : ChevronDown" class="w-5 h-5 text-muted-foreground" />
            </button>
            <div 
              v-show="activeFaq === i"
              class="px-6 pb-6 text-muted-foreground leading-relaxed animate-fade-in"
            >
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="py-24 bg-background relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-brand-green/5"></div>
      <div class="container relative z-10 text-center">
        <SiteReveal animation="scale">
          <div class="max-w-3xl mx-auto">
            <h2 class="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-8">
              Ready to ship your <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-green">next big thing?</span>
            </h2>
            <p class="text-xl text-muted-foreground mb-12">
              Join the ambitious companies scaling their revenue with PacketVision engineering.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <NuxtLink to="/contact" class="w-full sm:w-auto inline-flex items-center justify-center rounded-xl text-lg font-bold bg-primary text-primary-foreground h-14 px-10 shadow-brand hover:-translate-y-1 transition-all">
                Get a Free Consultation
              </NuxtLink>
              <NuxtLink to="/services" class="w-full sm:w-auto inline-flex items-center justify-center rounded-xl text-lg font-bold border border-border bg-card h-14 px-10 hover:bg-secondary transition-all">
                Explore Services
              </NuxtLink>
            </div>
          </div>
        </SiteReveal>
      </div>
    </section>

    <!-- 5 Second Popup Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-300 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <!-- Backdrop -->
          <div class="absolute inset-0 bg-background/80 backdrop-blur-sm" @click="closeModal"></div>
          
          <!-- Modal Content -->
          <div class="relative w-full max-w-lg bg-card border border-border shadow-2xl rounded-2xl overflow-hidden animate-fade-up">
            
            <!-- Modal Header image / gradient -->
            <div class="h-32 bg-gradient-to-tr from-primary via-brand-red to-brand-green p-6 flex items-start justify-end relative">
              <div class="absolute inset-0 grid-blueprint opacity-20"></div>
              <button @click="closeModal" class="relative z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors" aria-label="Close modal">
                <X class="w-5 h-5" />
              </button>
            </div>
            
            <!-- Floating Icon -->
            <div class="absolute top-20 left-8 w-16 h-16 bg-card border-4 border-background rounded-2xl shadow-elegant flex items-center justify-center text-primary">
              <Smartphone class="w-8 h-8" />
            </div>

            <!-- Content -->
            <div class="p-8 pt-10">
              <h3 class="font-display text-2xl font-bold tracking-tight mb-2">Ready to launch your App?</h3>
              <p class="text-muted-foreground mb-6">
                Get a free technical consultation and architecture roadmap for your mobile application (iOS or Android) idea. No commitment required.
              </p>
              
              <div class="flex flex-col sm:flex-row gap-3">
                <NuxtLink to="/contact" @click="closeModal" class="flex-1 inline-flex items-center justify-center rounded-md text-sm font-semibold ring-offset-background transition-colors focus-visible:outline-none bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 py-2">
                  Get a Free Quote
                </NuxtLink>
                <button @click="closeModal" class="flex-1 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none border border-border bg-transparent hover:bg-secondary h-11 px-4 py-2">
                  Maybe Later
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
