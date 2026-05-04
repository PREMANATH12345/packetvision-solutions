<script setup lang="ts">
import { 
  Users, Zap, Eye, Layers, Rocket,
  CheckCircle2
} from "lucide-vue-next";

useHead({
  title: 'Our Process — From Concept to Scale',
  meta: [
    { name: 'description', content: 'Explore our 5-phase engineering delivery engine: Briefing, R&D, Demo, Stage-by-Stage, and Full Completion.' }
  ]
})

const processSteps = [
  {
    id: "client-details",
    title: "Phase 01: Client Briefing & Details",
    tag: "Day 1–3",
    icon: Users,
    color: "primary",
    description: "We start by gathering in-depth details from you. We listen to your vision, understand your target audience, and document every technical and business requirement to ensure a rock-solid foundation for the project.",
    outcomes: ["Project Specification Document", "User Requirement Mapping", "Functional Scope Definition"]
  },
  {
    id: "rnd",
    title: "Phase 02: Research & Development (R&D)",
    tag: "Week 1",
    icon: Zap,
    color: "brand-red",
    description: "Our team dived into deep research and development. We explore the best technology stacks, conduct competitive analysis, and prototype complex features to ensure technical excellence, security, and scalability.",
    outcomes: ["Technical Architecture Plan", "Technology Stack Selection", "Core Feature Prototyping"]
  },
  {
    id: "demo",
    title: "Phase 03: Interactive Demo",
    tag: "Week 2",
    icon: Eye,
    color: "brand-green",
    description: "Before full-scale development, we present an interactive demo. This allows you to visualize the user journey, experience the interface, and provide critical feedback on the design and flow before we proceed.",
    outcomes: ["Clickable Prototypes", "UI/UX Design Approval", "Visual Style Guide"]
  },
  {
    id: "milestones",
    title: "Phase 04: Stage-by-Stage Completion",
    tag: "Weeks 3–6",
    icon: Layers,
    color: "primary",
    description: "We build your product in transparent stages. Every milestone is a step toward completion, with regular builds shared for review. You see the product evolve week by week, from initial modules to the final launch-ready platform.",
    outcomes: ["Bi-Weekly Milestone Releases", "Continuous Feedback Integration", "Final QA Testing"]
  },
  {
    id: "completion",
    title: "Phase 05: Full Project Completion",
    tag: "Week 7+",
    icon: Rocket,
    color: "brand-red",
    description: "The final delivery of your fully completed project. We perform a comprehensive handover, providing you with full source code access, technical documentation, and a production-ready environment for your official launch.",
    outcomes: ["Full Source Code Handover", "Technical Documentation", "Production Deployment"]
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
            <SiteReveal 
              v-for="(step, index) in processSteps" 
              :key="step.id"
              :animation="index % 2 === 0 ? 'fade-left' : 'fade-right'"
              class="relative"
            >
              <div class="relative flex flex-col md:flex-row items-center gap-8 lg:gap-16 group">
                <!-- Center Node (Visible on Desktop) -->
                <div class="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background border-4 border-card shadow-elegant items-center justify-center z-10 transition-transform duration-500 group-hover:scale-125">
                  <div :class="['w-4 h-4 rounded-full', 'bg-' + step.color, 'shadow-[0_0_15px_rgba(0,0,0,0.5)]', 'shadow-' + step.color]"></div>
                </div>

                <!-- Left Side Content (Even indices) / Right Side Content (Odd indices) -->
                <div :class="['w-full md:w-1/2', index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12']">
                  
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
            </SiteReveal>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>
