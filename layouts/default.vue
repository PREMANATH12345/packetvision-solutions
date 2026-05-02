<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const open = ref(false)
const scrolled = ref(false)

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener("scroll", onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll)
})
</script>

<template>
  <div class="min-h-screen bg-background overflow-x-clip flex flex-col">
    <header
      :class="[
        'fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full transition-all duration-500',
        scrolled ? 'max-w-7xl px-4 pt-4' : 'max-w-none px-0 pt-0'
      ]"
    >
      <div 
        :class="[
          'mx-auto flex h-16 items-center justify-between px-6 transition-all duration-500',
          scrolled 
            ? 'rounded-full border border-border bg-background/80 backdrop-blur-xl shadow-elegant' 
            : 'rounded-none border-b border-transparent bg-transparent'
        ]"
      >
        <NuxtLink to="/" class="flex items-center gap-2.5 group">
          <div class="relative overflow-hidden rounded-lg">
             <img src="/logo.png" alt="PacketVision logo" class="h-8 w-8 object-contain transition-transform group-hover:scale-110" />
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-6 lg:flex">
          <NuxtLink
            v-for="l in links"
            :key="l.href"
            :to="l.href"
            class="text-sm font-semibold text-muted-foreground transition-all hover:text-primary relative group/link"
            active-class="text-primary"
          >
            {{ l.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover/link:w-full"></span>
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-4">
          <div class="hidden md:block">
            <NuxtLink to="/contact" class="inline-flex items-center justify-center rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 transition-all hover:shadow-brand hover:-translate-y-0.5">
              Start a Project
            </NuxtLink>
          </div>

          <button
            aria-label="Toggle menu"
            class="lg:hidden p-2 rounded-full hover:bg-secondary transition-colors"
            @click="open = !open"
          >
            <svg v-if="!open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      </div>

      <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div v-if="open" class="lg:hidden mt-4 rounded-3xl border border-border bg-background/95 backdrop-blur-xl shadow-elegant p-4">
          <nav class="flex flex-col gap-1">
            <NuxtLink
              v-for="l in links"
              :key="l.href"
              :to="l.href"
              @click="open = false"
              class="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              active-class="bg-secondary text-primary font-bold"
            >
              {{ l.label }}
            </NuxtLink>
            <NuxtLink to="/contact" @click="open = false" class="mt-4 inline-flex items-center justify-center rounded-xl text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-4 shadow-brand">
              Start a Project
            </NuxtLink>
          </nav>
        </div>
      </transition>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-border bg-muted/20 py-12">
      <div class="container text-center">
        <p class="text-sm text-muted-foreground">© 2026 PacketVision. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
