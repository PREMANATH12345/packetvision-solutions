<script setup lang="ts">
const stats = [
  { value: 50, suffix: "+", label: "Projects shipped", color: "text-primary" },
  { value: 30, suffix: "+", label: "Happy clients", color: "text-brand-red" },
  { value: 8, suffix: "+", label: "Tech stacks mastered", color: "text-brand-green" },
  { value: 99, suffix: "%", label: "Uptime delivered", color: "text-primary" },
];
</script>

<template>
  <section class="relative py-16 lg:py-20 border-y border-border bg-surface-muted/40">
    <div class="container grid grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="(s, i) in stats" :key="s.label" class="text-center animate-fade-in" :style="{ animationDelay: `${i * 100}ms` }">
        <div :class="['font-display text-5xl md:text-6xl font-bold tracking-tighter', s.color]">
          {{ s.value }}{{ s.suffix }}
        </div>
        <div class="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {{ s.label }}
        </div>
      </div>
    </div>
  </section>
</template>
