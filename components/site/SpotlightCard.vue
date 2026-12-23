<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  spotlightColor?: string
  as?: string
}>(), {
  spotlightColor: 'hsl(var(--primary) / 0.14)',
  as: 'div',
})

const cardRef = ref<HTMLElement | null>(null)
const mouseX = ref(0)
const mouseY = ref(0)
const isHovered = ref(false)

const handleMouseMove = (e: MouseEvent) => {
  if (!cardRef.value) return
  const rect = cardRef.value.getBoundingClientRect()
  mouseX.value = e.clientX - rect.left
  mouseY.value = e.clientY - rect.top
}
</script>

<template>
  <component
    :is="props.as"
    ref="cardRef"
    @mousemove="handleMouseMove"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    class="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-elegant"
  >
    <!-- Cursor spotlight glow -->
    <div
      class="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500"
      :style="{
        opacity: isHovered ? 1 : 0,
        background: `radial-gradient(520px circle at ${mouseX}px ${mouseY}px, ${props.spotlightColor}, transparent 45%)`,
      }"
    />
    <!-- Content -->
    <div class="relative z-10 h-full">
      <slot />
    </div>
  </component>
</template>
