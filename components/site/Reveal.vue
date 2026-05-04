<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = defineProps<{
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale'
  delay?: number
}>()

const target = ref<HTMLElement | null>(null)
const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        observer.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  if (target.value) {
    observer.observe(target.value)
  }
})

const getRevealClass = () => {
  switch (props.animation) {
    case 'fade-left': return 'reveal-left'
    case 'fade-right': return 'reveal-right'
    case 'scale': return 'reveal-scale'
    default: return 'reveal'
  }
}
</script>

<template>
  <div 
    ref="target" 
    :class="[getRevealClass(), isVisible ? 'is-visible' : '']"
    :style="{ transitionDelay: delay ? `${delay}ms` : '0ms' }"
  >
    <slot />
  </div>
</template>
