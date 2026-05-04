<script setup lang="ts">
import { 
  Globe, Smartphone, Server, Megaphone, 
  CheckCircle2, ArrowRight, Code2, Database, LayoutTemplate 
} from "lucide-vue-next";

useHead({
  title: 'Our Services — Android, iOS & Web Solutions',
  meta: [
    { name: 'description', content: 'Explore our full range of engineering services, from native mobile apps to enterprise web platforms and custom software.' }
  ]
})

const detailedServices = [
  {
    id: "web-dev",
    title: "Enterprise Web Development",
    subtitle: "High-performance websites and web applications built for scale.",
    description: "We don't just build websites; we engineer digital platforms. Our web development process focuses on creating lightning-fast, SEO-optimized, and highly secure web experiences. Whether you need a corporate marketing site, a complex SaaS dashboard, or a content-heavy portal, we leverage modern frameworks like Vue, Nuxt, React, and Next.js to deliver scalable solutions that load in milliseconds.",
    icon: Globe,
    features: [
      "Custom Frontend Architecture (Vue/React)",
      "Server-Side Rendering for maximum SEO",
      "Headless CMS Integration",
      "Progressive Web App (PWA) Capabilities",
      "Advanced Web Core Vitals optimization"
    ],
    accent: "brand-red",
    reversed: false
  },
  {
    id: "mobile-dev",
    title: "Native & Cross-Platform Mobile Apps",
    subtitle: "Engaging mobile experiences that live in your customers' pockets.",
    description: "Your business needs to be where your customers are. We build intuitive, high-performance mobile applications for both iOS and Android. Using cutting-edge cross-platform technologies like React Native and Flutter, we deliver native-like performance from a single codebase, drastically reducing time-to-market while ensuring a flawless, crash-free user experience.",
    icon: Smartphone,
    features: [
      "Cross-platform iOS & Android development",
      "Native device API integration (Camera, GPS)",
      "Offline-first architecture & sync",
      "Push notification strategies",
      "App Store & Google Play deployment"
    ],
    accent: "brand-green",
    reversed: true
  },
  {
    id: "cloud-infra",
    title: "Cloud Infrastructure & DevOps",
    subtitle: "Resilient, auto-scaling architecture for mission-critical applications.",
    description: "A great application is nothing without a robust foundation. We design, provision, and manage production-grade cloud infrastructure on AWS, DigitalOcean, and GCP. Our DevOps approach ensures automated testing, continuous integration, and zero-downtime deployments. We monitor your systems 24/7 so you never have to worry about scalability or security breaches.",
    icon: Server,
    features: [
      "AWS / GCP Architecture Design",
      "Docker Containerization & Kubernetes",
      "Automated CI/CD Pipelines",
      "Database High Availability & Backups",
      "Real-time Monitoring & Alerting"
    ],
    accent: "primary",
    reversed: false
  },
  {
    id: "growth",
    title: "Growth Automation & Meta Ads",
    subtitle: "Data-driven marketing engines that convert traffic into revenue.",
    description: "Building the product is only half the battle. Our growth engineering team leverages data analytics, WhatsApp Business API automation, and highly targeted Meta ad campaigns to drive measurable ROI. We build automated funnels that capture leads, nurture them through conversational AI, and convert them seamlessly via integrated payment gateways like Razorpay and Stripe.",
    icon: Megaphone,
    features: [
      "WhatsApp Business API integrations",
      "Automated customer support bots",
      "High-ROAS Facebook & Instagram campaigns",
      "E-commerce funnel optimization",
      "Custom analytics & attribution dashboards"
    ],
    accent: "brand-red",
    reversed: true
  },
  {
    id: "custom-software",
    title: "Custom Software (CRM & Billing)",
    subtitle: "Tailor-made internal tools to automate and scale your operations.",
    description: "Off-the-shelf software forces you to adapt your business to its limitations. We build custom Enterprise Resource Planning (ERP) systems, Customer Relationship Managers (CRM), and complex automated billing engines designed specifically around your unique workflows. Stop using spreadsheets and start operating with precision software.",
    icon: Database,
    features: [
      "Automated Subscription Billing Engines",
      "Custom CRM & Lead Management tools",
      "Multi-tenant SaaS Architecture",
      "Legacy System Migration & Modernization",
      "API Development for 3rd Party Integrations"
    ],
    accent: "brand-green",
    reversed: false
  }
]
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Header -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-surface overflow-hidden">
      <div class="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary text-sm font-medium mb-6">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Comprehensive Capabilities
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Engineering solutions that <br class="hidden md:block"/>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary via-brand-red to-brand-green">drive absolute growth.</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          From the first line of code to the thousandth daily active user, we handle the entire technical lifecycle of your digital products.
        </p>
      </div>
    </section>

    <!-- Detailed Service Sections -->
    <div class="flex flex-col gap-0">
      <section 
        v-for="(service, index) in detailedServices" 
        :key="service.id"
        :id="service.id"
        :class="[
          'relative py-24 lg:py-32',
          index % 2 !== 0 ? 'bg-surface-muted/30 border-y border-border' : 'bg-background'
        ]"
      >
        <div class="container">
          <div :class="['grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center', service.reversed ? '' : '']">
            
            <!-- Content Side -->
            <SiteReveal :animation="service.reversed ? 'fade-right' : 'fade-left'" :class="['flex flex-col', service.reversed ? 'lg:order-2' : 'lg:order-1']">
              <div>
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-8 shadow-soft relative group">
                  <div :class="['absolute inset-0 bg-' + service.accent + '/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500']"></div>
                  <component :is="service.icon" :class="['w-8 h-8 text-' + service.accent]" />
                </div>
                
                <h2 class="font-display text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {{ service.title }}
                </h2>
                <p class="text-xl font-medium text-muted-foreground mb-6">
                  {{ service.subtitle }}
                </p>
                <p class="text-lg text-muted-foreground leading-relaxed mb-8">
                  {{ service.description }}
                </p>
                
                <div class="space-y-4 mb-10">
                  <div v-for="feat in service.features" :key="feat" class="flex items-start gap-3">
                    <CheckCircle2 :class="['w-6 h-6 shrink-0 mt-0.5 text-' + service.accent]" />
                    <span class="text-foreground font-medium">{{ feat }}</span>
                  </div>
                </div>
                
                <div>
                  <NuxtLink :to="'/services/' + service.id.split('-')[0]" :class="['inline-flex items-center font-semibold transition-colors hover:text-' + service.accent, 'text-' + service.accent]">
                    View Detailed Service
                    <ArrowRight class="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </NuxtLink>
                </div>
              </div>
            </SiteReveal>

            <!-- Visual Abstract Side -->
            <SiteReveal :animation="service.reversed ? 'fade-left' : 'fade-right'" :class="['relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden group', service.reversed ? 'lg:order-1' : 'lg:order-2']">
              <!-- Animated Background Gradient -->
              <div :class="['absolute -inset-20 bg-gradient-to-tr opacity-20 blur-3xl transition-transform duration-1000 group-hover:scale-110', 
                service.accent === 'primary' ? 'from-primary via-blue-400 to-transparent' : 
                service.accent === 'brand-red' ? 'from-brand-red via-orange-400 to-transparent' : 
                'from-brand-green via-emerald-400 to-transparent'
              ]"></div>
              
              <!-- Abstract Wireframe Graphic -->
              <div class="absolute inset-0 grid-blueprint opacity-20"></div>
              
              <!-- Floating UI Elements -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="relative w-full max-w-sm">
                  <div class="absolute inset-0 bg-background/50 backdrop-blur-sm rounded-xl border border-border"></div>
                  <div class="relative p-6 flex flex-col gap-4 animate-float">
                    <div class="flex items-center gap-3 border-b border-border pb-4">
                      <div class="w-3 h-3 rounded-full bg-brand-red"></div>
                      <div class="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div class="w-3 h-3 rounded-full bg-brand-green"></div>
                      <div class="ml-auto w-24 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <div class="space-y-3">
                      <div class="flex items-center gap-3">
                        <Code2 class="w-5 h-5 text-muted-foreground" />
                        <div class="flex-1 h-3 bg-secondary rounded-full"></div>
                      </div>
                      <div class="flex items-center gap-3">
                        <LayoutTemplate class="w-5 h-5 text-muted-foreground" />
                        <div class="w-3/4 h-3 bg-secondary rounded-full"></div>
                      </div>
                      <div class="flex items-center gap-3">
                        <Database class="w-5 h-5 text-muted-foreground" />
                        <div class="w-1/2 h-3 bg-secondary rounded-full"></div>
                      </div>
                    </div>
                    <div class="mt-4 pt-4 border-t border-border flex justify-between items-center">
                      <div class="w-16 h-8 bg-secondary rounded-md"></div>
                      <div :class="['w-24 h-8 rounded-md', 'bg-' + service.accent]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </SiteReveal>

          </div>
        </div>
      </section>
    </div>

    <!-- CTA Section -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-primary text-primary-foreground text-center relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('/grid.svg')] opacity-10 mix-blend-overlay"></div>
        <div class="container relative z-10 max-w-3xl mx-auto">
          <h2 class="font-display text-4xl md:text-5xl font-bold mb-6">Ready to scale your digital presence?</h2>
          <p class="text-xl opacity-90 mb-10">We bring the engineering firepower so you can focus on leading your market.</p>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-background text-primary hover:bg-surface transition-colors h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
            Start a Conversation
          </NuxtLink>
        </div>
      </section>
    </SiteReveal>
  </div>
</template>
