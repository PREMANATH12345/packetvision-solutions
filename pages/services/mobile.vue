<script setup lang="ts">
import { Smartphone, CheckCircle2, ArrowRight, Code2, LayoutTemplate, Database, Zap, Shield, Monitor } from "lucide-vue-next";

useHead({
  title: 'Native Android & iOS Apps — PacketVision'
})
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Header -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-surface overflow-hidden">
      <div class="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>
      <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div class="container relative z-10 text-center max-w-4xl mx-auto animate-fade-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-8 shadow-soft text-brand-green">
          <Smartphone class="w-8 h-8" />
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          Native <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-primary">Android & iOS</span> Apps
        </h1>
        <p class="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Engaging mobile experiences that live in your customers' pockets. We build intuitive, high-performance applications for both platforms with a single codebase.
        </p>
      </div>
    </section>

    <!-- Deep Dive Section -->
    <section class="py-24 bg-background">
      <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <SiteReveal animation="fade-right" :delay="0" class="lg:order-2">
            <div class="relative h-[500px] rounded-3xl border border-border bg-card shadow-elegant overflow-hidden">
               <div class="absolute inset-0 bg-gradient-to-tr from-brand-green/10 via-transparent to-primary/10"></div>
               <div class="absolute inset-0 grid-blueprint opacity-20"></div>
               <div class="absolute inset-0 flex items-center justify-center p-8">
                  <div class="w-[260px] h-[520px] rounded-[3rem] border-[8px] border-surface-muted bg-background shadow-2xl relative overflow-hidden animate-float">
                     <div class="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-surface-muted rounded-b-2xl z-20"></div>
                     <div class="p-6 pt-12 space-y-6">
                        <div class="h-8 w-1/2 bg-secondary rounded-full"></div>
                        <div class="h-32 w-full bg-gradient-to-br from-brand-green/20 to-primary/20 rounded-2xl"></div>
                        <div class="space-y-3">
                           <div class="h-4 w-full bg-secondary rounded"></div>
                           <div class="h-4 w-3/4 bg-secondary rounded"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </SiteReveal>

          <SiteReveal animation="fade-left" :delay="0" class="lg:order-1">
            <div>
              <h2 class="font-display text-4xl font-bold mb-6">Your brand, everywhere.</h2>
              <p class="text-lg text-muted-foreground leading-relaxed mb-8">
                Your business needs to be where your customers are. We build intuitive, high-performance mobile applications for both Android and iOS. Using cutting-edge cross-platform technologies like React Native and Flutter, we deliver native-like performance from a single codebase.
              </p>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Cross-platform development</h4>
                    <p class="text-muted-foreground text-sm">One codebase, two platforms. Lower cost, faster shipping, same high quality.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">Native Device APIs</h4>
                    <p class="text-muted-foreground text-sm">Full access to Camera, GPS, Notifications, and biometrics.</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 class="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <h4 class="font-bold">App Store Optimization</h4>
                    <p class="text-muted-foreground text-sm">We handle the submission and optimization for both major app stores.</p>
                  </div>
                </div>
              </div>
            </div>
          </SiteReveal>
        </div>
      </div>
    </section>

    <!-- Technical Stack -->
    <SiteReveal animation="scale">
      <section class="py-24 bg-surface border-y border-border">
        <div class="container text-center">
          <h3 class="font-display text-3xl font-bold mb-12">Mobile Technologies</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
             <div class="p-6 bg-card border border-border rounded-xl">
                <Code2 class="w-8 h-8 text-primary mx-auto mb-4" />
                <h4 class="font-bold">React Native</h4>
             </div>
             <div class="p-6 bg-card border border-border rounded-xl">
                <Zap class="w-8 h-8 text-brand-green mx-auto mb-4" />
                <h4 class="font-bold">Flutter</h4>
             </div>
             <div class="p-6 bg-card border border-border rounded-xl">
                <Smartphone class="w-8 h-8 text-brand-red mx-auto mb-4" />
                <h4 class="font-bold">Swift / Kotlin</h4>
             </div>
             <div class="p-6 bg-card border border-border rounded-xl">
                <Shield class="w-8 h-8 text-primary mx-auto mb-4" />
                <h4 class="font-bold">Firebase</h4>
             </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- Pricing Options -->
    <SiteReveal animation="fade-up">
      <section class="py-24 bg-background">
        <div class="container max-w-5xl">
          <div class="text-center mb-16 animate-fade-up">
            <h2 class="font-display text-4xl font-bold tracking-tighter mb-4">Mobile App Packages</h2>
            <p class="text-muted-foreground text-lg">Choose the right plan for your mobile journey.</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Standard App -->
            <div class="p-8 rounded-3xl border border-border bg-card shadow-soft hover-lift transition-all group">
              <div class="font-mono text-xs uppercase tracking-widest text-brand-green mb-2">Standard Build</div>
              <div class="flex items-baseline gap-2 mb-6">
                <span class="text-3xl font-bold text-brand-green">₹10,000</span>
                <span class="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">Starting from</span>
              </div>
              <ul class="space-y-3 mb-8 text-sm">
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Cross-platform Build</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Premium UI/UX Design</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Basic API Integration</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Push Notifications</li>
              </ul>
              <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-brand-green text-brand-green rounded-xl font-bold hover:bg-brand-green/5 transition-colors">Start Now</NuxtLink>
            </div>
            
            <!-- Published App -->
            <div class="p-8 rounded-3xl border-2 border-primary bg-card shadow-brand relative overflow-hidden group hover-lift transition-all md:scale-105">
              <div class="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">Recommended</div>
              <div class="font-mono text-xs uppercase tracking-widest text-primary mb-2">Full Release</div>
              <div class="flex items-baseline gap-2 mb-6">
                <span class="text-3xl font-bold text-primary">₹20,000</span>
                <span class="text-muted-foreground text-[10px] uppercase tracking-widest font-bold">Starting from</span>
              </div>
              <ul class="space-y-3 mb-8 text-sm">
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Everything in Standard</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> Play Store Publishing</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> App Store Optimization</li>
                <li class="flex items-center gap-2"><CheckCircle2 class="w-4 h-4 text-brand-green" /> 1 Year Maintenance</li>
              </ul>
              <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 shadow-lg transition-all">Go Live</NuxtLink>
            </div>
            
            <!-- Custom App -->
            <div class="p-8 rounded-3xl border border-border bg-surface-muted hover-lift transition-all">
              <div class="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Enterprise</div>
              <div class="text-2xl font-bold mb-6">Custom Scale</div>
              <p class="text-sm text-muted-foreground mb-8 leading-relaxed">
                Complex apps with extensive backends, real-time features, or third-party integrations are priced based on requirement.
              </p>
              <NuxtLink to="/contact" class="flex items-center justify-center w-full h-12 border border-border rounded-xl font-bold hover:bg-secondary transition-colors">Consultation</NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </SiteReveal>

    <!-- CTA -->
    <section class="py-24 text-center">
       <div class="container">
          <h2 class="font-display text-4xl font-bold mb-6">Ready to build your app?</h2>
          <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-md text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-4 shadow-lg hover:-translate-y-1 duration-300">
             Start Your Project <ArrowRight class="ml-2 w-5 h-5" />
          </NuxtLink>
       </div>
    </section>
  </div>
</template>
