<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-vue-next'

const open = ref(false)
const scrolled = ref(false)
const isDark = ref(false)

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
  scrolled.value = window.scrollY > 16
}

const applyTheme = (dark: boolean) => {
  isDark.value = dark
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('pv-theme', dark ? 'dark' : 'light')
  }
}

const toggleTheme = () => {
  applyTheme(!isDark.value)
}

onMounted(() => {
  onScroll()
  window.addEventListener("scroll", onScroll, { passive: true })
  const saved = localStorage.getItem('pv-theme')
  if (saved === 'dark') {
    applyTheme(true)
  }
})

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll)
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground overflow-x-clip flex flex-col">
    <SiteScrollProgress />

    <header
      :class="[
        'fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full transition-all duration-500',
        scrolled ? 'max-w-7xl px-4 pt-3' : 'max-w-none px-0 pt-0'
      ]"
    >
      <div 
        :class="[
          'mx-auto flex h-16 items-center justify-between px-5 lg:px-8 transition-all duration-500',
          scrolled 
            ? 'rounded-full border border-border/80 bg-background/80 backdrop-blur-xl shadow-elegant' 
            : 'rounded-none border-b border-border/40 bg-background/60 backdrop-blur-md'
        ]"
      >
        <NuxtLink to="/" class="flex items-center gap-2.5 group shrink-0">
          <div class="relative overflow-hidden rounded-lg">
            <img src="/logo.png" alt="PacketVision logo" class="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div class="flex flex-col leading-none">
            <span class="font-display font-bold text-base tracking-tight text-foreground">PacketVision</span>
            <span class="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Engineering Studio</span>
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-1 lg:flex">
          <NuxtLink
            v-for="l in links"
            :key="l.href"
            :to="l.href"
            class="px-3.5 py-2 rounded-full text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground hover:bg-secondary/70"
            active-class="!text-primary !bg-primary/10 font-semibold"
          >
            {{ l.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2.5">
          <button
            @click="toggleTheme"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            class="size-9 rounded-full border border-border bg-card/80 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-200"
          >
            <Sun v-if="isDark" class="size-4" />
            <Moon v-else class="size-4" />
          </button>

          <div class="hidden md:block">
            <NuxtLink
              to="/contact"
              class="group inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-5 transition-all duration-300 shadow-brand hover:-translate-y-0.5"
            >
              Start a Project
              <ArrowUpRight class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </NuxtLink>
          </div>

          <button
            aria-label="Toggle menu"
            class="lg:hidden p-2 rounded-full border border-border bg-card/80 hover:bg-secondary transition-colors"
            @click="open = !open"
          >
            <Menu v-if="!open" class="size-5" />
            <X v-else class="size-5" />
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
        <div v-if="open" class="lg:hidden mt-3 mx-4 rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-elegant p-4">
          <nav class="flex flex-col gap-1">
            <NuxtLink
              v-for="l in links"
              :key="l.href"
              :to="l.href"
              @click="open = false"
              class="rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              active-class="bg-primary/10 text-primary font-semibold"
            >
              {{ l.label }}
            </NuxtLink>
            <NuxtLink
              to="/contact"
              @click="open = false"
              class="mt-3 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 shadow-brand"
            >
              Start a Project
              <ArrowUpRight class="size-4" />
            </NuxtLink>
          </nav>
        </div>
      </transition>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <SiteFooter />
    <SiteChatBot />
  </div>
</template>
