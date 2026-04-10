<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  delay?: number
}>()

const el = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible.value = true

          if (observer && el.value) {
            observer.unobserve(el.value)
          }
        }
      },
      {
        threshold: 0.18,
      }
  )

  if (el.value) {
    observer.observe(el.value)
  }
})

onBeforeUnmount(() => {
  if (observer && el.value) {
    observer.unobserve(el.value)
  }
})
</script>

<template>
  <div
      ref="el"
      class="fade-in-section"
      :class="{ visible: isVisible }"
      :style="{ transitionDelay: `${props.delay || 0}ms` }"
  >
    <slot />
  </div>
</template>

<style scoped>
.fade-in-section {
  opacity: 0;
  transform: translateY(38px) scale(0.985);
  filter: blur(6px);
  will-change: opacity, transform, filter;
  transition:
      opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.8s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.fade-in-section.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .fade-in-section,
  .fade-in-section.visible {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
</style>