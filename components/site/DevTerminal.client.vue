<template>
  <button
    v-if="!terminalOpen"
    class="dev-term__launcher"
    type="button"
    aria-label="Open terminal"
    title="Open terminal ( ` )"
    @click="open"
  >
    &gt;_
  </button>

  <DevTerminalPanel v-if="mounted" :open="terminalOpen" @close="close" />
</template>

<script setup lang="ts">
const DevTerminalPanel = defineAsyncComponent(() => import('./DevTerminalPanel.vue'))

const { terminalOpen } = useBugHunt()
const mounted = ref(false)

const open = () => {
  mounted.value = true
  terminalOpen.value = true
}

const close = () => {
  terminalOpen.value = false
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

const onKeydown = (e: KeyboardEvent) => {
  if (e.key !== '`' || e.ctrlKey || e.metaKey || e.altKey) return
  if (terminalOpen.value) {
    if (e.target instanceof HTMLElement && e.target.id === 'dev-term-input') {
      e.preventDefault()
      close()
    }
    return
  }
  if (isTyping(e.target)) return
  e.preventDefault()
  open()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  console.info('%c> psst, press ` (backtick) for a terminal.', 'color:#00b188;font-family:monospace')
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped lang="scss">
.dev-term__launcher {
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 40;
  width: 42px;
  height: 42px;
  font: inherit;
  font-size: 0.85rem;
  color: var(--accent);
  background: rgba(16, 18, 19, 0.8);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s var(--ease-out);

  &:hover {
    border-color: var(--accent);
    box-shadow: var(--glow);
    transform: translateY(-2px);
  }
}
</style>
