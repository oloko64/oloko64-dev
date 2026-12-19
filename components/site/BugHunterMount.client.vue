<template>
  <BugHunter v-if="ready" />
</template>

<script setup lang="ts">
const BugHunter = defineAsyncComponent(() => import('./BugHunter.vue'))
const ready = ref(false)

let cleanup = () => {}

onMounted(() => {
  const start = () => { ready.value = true }
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(start, { timeout: 2500 })
    cleanup = () => window.cancelIdleCallback(id)
  } else {
    const id = window.setTimeout(start, 1500)
    cleanup = () => window.clearTimeout(id)
  }
})

onBeforeUnmount(() => cleanup())
</script>
