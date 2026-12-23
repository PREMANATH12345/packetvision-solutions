<script setup lang="ts">
import { Server, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-vue-next";
import type { BrandKey } from "~/components/site/BrandIcon.vue";

useSeoMeta({
  title: 'Cloud Infrastructure & DevOps (AWS & GCP) | PacketVision',
  description: 'Resilient AWS, Google Cloud, Docker, and automated CI/CD infrastructure with 99.98% uptime and Slack/GitHub deployment alerts.',
  ogTitle: 'Cloud Infrastructure & DevOps — PacketVision',
  ogImage: '/images/cloud-datacenter.jpg',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://packetvision.solutions/services/cloud' }]
})

const cloudBrands: { name: string; icon: BrandKey }[] = [
  { name: "Amazon Web Services", icon: "aws" },
  { name: "Google Cloud", icon: "google" },
  { name: "GitHub Actions", icon: "github" },
  { name: "Slack Telemetry", icon: "slack" },
]
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-surface border-b border-border overflow-hidden">
      <div class="absolute inset-0 grid-blueprint grid-blueprint-fade opacity-60 pointer-events-none"></div>
      <div class="absolute top-0 right-0 w-[560px] h-[560px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center size-16 rounded-2xl bg-primary/10 mb-7 shadow-soft text-primary">
          <Server class="size-8" />
        </div>
        <h1 class="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]">
          Cloud <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-brand-green">Infrastructure</span> &amp; DevOps
        </h1>
        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Resilient, auto-scaling cloud architecture and automated CI/CD pipelines engineered for mission-critical availability.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <div v-for="b in cloudBrands" :key="b.name" class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold shadow-soft">
            <SiteBrandIcon :name="b.icon" size-class="size-4" />
            <span>{{ b.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SiteReveal animation="fade-left">
            <div>
              <span class="inline-flex items-center rounded-full bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold mb-3">
                Zero-Downtime Ops
              </span>
              <h2 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">Built for reliability.</h2>
              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed mb-7">
                We provision, harden, and automate production infrastructure across AWS, Google Cloud, and DigitalOcean—keeping deployments repeatable and downtime near zero.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">AWS / GCP Architecture Design</h4>
                    <p class="text-muted-foreground text-sm">Multi-region VPCs, load balancers, and automated failover.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Docker &amp; Kubernetes</h4>
                    <p class="text-muted-foreground text-sm">Consistent containerized builds across development, staging, and production.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="size-5 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 class="font-bold">Automated CI/CD &amp; Slack Alerts</h4>
                    <p class="text-muted-foreground text-sm">Zero-downtime GitHub Actions releases, automated DB snapshots, and 24/7 telemetry.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-right">
            <SiteSpotlightCard class="p-2.5 shadow-elegant">
              <div class="relative rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src="/images/cloud-datacenter.jpg"
                  alt="Modern enterprise cloud server infrastructure"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-4 py-2 text-xs font-bold text-foreground">
                  <ShieldCheck class="size-4 text-brand-green" />
                  99.98% Uptime SLA
                </div>
              </div>
            </SiteSpotlightCard>
          </SiteReveal>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-20 bg-surface border-t border-border text-center">
      <div class="container max-w-3xl">
        <h2 class="font-display text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">Need scalable cloud infrastructure?</h2>
        <p class="text-muted-foreground text-base sm:text-lg mb-8">We right-size your servers for speed, security, and predictable cloud spend.</p>
        <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-13 px-9 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all">
          Consult Our DevOps Team <ArrowRight class="ml-2 size-4" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
