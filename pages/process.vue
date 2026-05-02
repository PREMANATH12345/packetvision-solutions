<script setup lang="ts">
import { 
  Lightbulb, PenTool, Code2, Rocket, LineChart,
  CheckCircle2
} from "lucide-vue-next";

useHead({
  title: 'Our Process — From Concept to Scale',
  meta: [
    { name: 'description', content: 'Explore our 5-phase engineering delivery engine: Discovery, Design, Build, Launch, and Growth.' }
  ]
})

const processSteps = [
  {
    id: "discover",
    title: "Phase 01: Discovery & Strategy",
    tag: "Week 1",
    icon: Lightbulb,
    color: "primary",
    description: "We don't write a single line of code until we intimately understand your business model. In this phase, we map out the absolute smallest version of your product that proves value to your end-users. We strip away the nice-to-haves and focus on the core mechanics of your growth.",
    outcomes: ["Product Requirements Document (PRD)", "Technical Architecture Map", "Sprint Timeline & Milestones"]
  },
  {
    id: "design",
    title: "Phase 02: UX/UI Design",
    tag: "Weeks 1–2",
    icon: PenTool,
    color: "brand-red",
    description: "Great design isn't just about looking good; it's about reducing friction. We create high-fidelity wireframes and interactive prototypes that establish your brand's visual language. We ensure the user journey is intuitive, accessible, and primed for high conversion rates.",
    outcomes: ["Interactive Figma Prototypes", "Custom Design System & Token Set", "User Journey Maps"]
  },
  {
    id: "build",
    title: "Phase 03: Engineering & Build",
    tag: "Weeks 2–6",
    icon: Code2,
    color: "brand-green",
    description: "This is where the magic happens. We build your platform using a modern, scalable tech stack (Vue/Nuxt or React/Next). We operate in weekly sprints, meaning you get a staging link every Friday to see actual progress, click around, and provide feedback. No black boxes.",
    outcomes: ["Weekly Staging Releases", "Clean, Documented Codebase", "Integrated Automated Testing"]
  },
  {
    id: "launch",
    title: "Phase 04: QA & Go-Live",
    tag: "Week 6",
    icon: Rocket,
    color: "primary",
    description: "Deploying shouldn't be stressful. We handle the entire go-live process, including domain configuration, SSL setup, server provisioning, and rigorous cross-browser performance audits. We ensure your product scores 90+ on Lighthouse before the world sees it.",
    outcomes: ["Production Deployment", "Performance & Security Audit", "Post-Launch Monitoring Setup"]
  },
  {
    id: "grow",
    title: "Phase 05: Growth & Iteration",
    tag: "Ongoing",
    icon: LineChart,
    color: "brand-red",
    description: "Software is a living thing. After launch, we shift our focus to data. We analyze user behavior, run A/B tests, and deploy highly targeted Meta Ads and WhatsApp automations to aggressively scale your user base and optimize your Return on Ad Spend (ROAS).",
    outcomes: ["Monthly Growth & Analytics Reports", "Continuous Feature Iteration", "Performance Marketing Management"]
  }
];
</script>

<template>
  <div class="overflow-hidden bg-background">
    <!-- Header -->
    <section class="relative pt-32 pb-20 lg:pt-40 lg:pb-24 border-b border-border">
      <div class="container text-center max-w-3xl mx-auto animate-fade-up">
        <div class="font-mono text-xs uppercase tracking-widest text-primary mb-4">
          // How We Operate
        </div>
        <h1 class="font-display text-5xl md:text-6xl font-bold tracking-tighter mb-6">
          A calm, predictable <br/>
          <span class="text-brand-green">delivery engine.</span>
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed">
          We replaced chaotic agency guesswork with a rigid, transparent framework. You always know what is being built, when it ships, and exactly how much it costs.
        </p>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="relative py-20 lg:py-32">
      <div class="container max-w-5xl">
        
        <div class="relative">
          <!-- Vertical Line -->
          <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2"></div>
          
          <div class="space-y-24">
            <div 
              v-for="(step, index) in processSteps" 
              :key="step.id"
              class="relative flex flex-col md:flex-row items-center gap-8 lg:gap-16 group"
            >
              
              <!-- Center Node (Visible on Desktop) -->
              <div class="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background border-4 border-card shadow-elegant items-center justify-center z-10 transition-transform duration-500 group-hover:scale-125">
                <div :class="['w-4 h-4 rounded-full', 'bg-' + step.color, 'shadow-[0_0_15px_rgba(0,0,0,0.5)]', 'shadow-' + step.color]"></div>
              </div>

              <!-- Left Side Content (Even indices) / Right Side Content (Odd indices) -->
              <div :class="['w-full md:w-1/2 animate-fade-in-left', index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12 animate-fade-in-right']">
                
                <!-- Mobile Node / Tag -->
                <div :class="['inline-flex items-center gap-2 mb-4', index % 2 === 0 ? 'md:flex-row-reverse' : '']">
                  <span :class="['inline-block font-mono text-[10px] uppercase tracking-widest border px-3 py-1.5 rounded-full', 
                    step.color === 'primary' ? 'text-primary border-primary/30 bg-primary/5' : 
                    step.color === 'brand-red' ? 'text-brand-red border-brand-red/30 bg-brand-red/5' : 
                    'text-brand-green border-brand-green/30 bg-brand-green/5'
                  ]">
                    {{ step.tag }}
                  </span>
                  <div :class="['w-10 h-10 rounded-lg flex items-center justify-center bg-secondary', 'text-' + step.color]">
                    <component :is="step.icon" class="w-5 h-5" />
                  </div>
                </div>

                <h3 class="font-display text-3xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors">
                  {{ step.title }}
                </h3>
                <p class="text-lg text-muted-foreground leading-relaxed mb-6">
                  {{ step.description }}
                </p>

                <!-- Outcomes Box -->
                <div :class="['p-5 rounded-xl border border-border bg-surface-muted text-left', index % 2 === 0 ? 'md:ml-auto' : '']">
                  <h4 class="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Key Deliverables</h4>
                  <ul class="space-y-2">
                    <li v-for="outcome in step.outcomes" :key="outcome" class="flex items-start gap-2 text-sm font-medium">
                      <CheckCircle2 :class="['w-4 h-4 shrink-0 mt-0.5', 'text-' + step.color]" />
                      {{ outcome }}
                    </li>
                  </ul>
                </div>

              </div>

              <!-- Empty spacer for layout -->
              <div :class="['hidden md:block w-1/2', index % 2 === 0 ? 'md:order-2' : '']"></div>

            </div>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>
