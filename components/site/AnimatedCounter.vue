<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  target: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
}>(), {
  suffix: '',
  prefix: '',
  decimals: 0,
  duration: 1600,
})

const elRef = ref<HTMLElement | null>(null)
const displayValue = ref(0)
let hasAnimated = false
let observer: IntersectionObserver | null = null
let rafId: number | null = null

const animateCount = () => {
  if (hasAnimated) return
  hasAnimated = true
  const start = performance.now()
  const end = props.target

  const step = (now: number) => {
    const elapsed = now - start
    const progress = Math.min(elapsed / props.duration, 1)
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
    displayValue.value = end * eased
    if (progress < 1) {
      rafId = requestAnimationFrame(step)
    } else {
      displayValue.value = end
    }
  }

  rafId = requestAnimationFrame(step)
}

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    displayValue.value = props.target
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        animateCount()
        observer?.disconnect()
      }
    },
    { threshold: 0.25 }
  )

  if (elRef.value) {
    observer.observe(elRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
  <span ref="elRef">
    {{ prefix }}{{ decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue) }}{{ suffix }}
  </span>
</template>
