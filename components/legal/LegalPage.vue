<template>
  <article class="section legal">
    <div class="container legal__container">
      <p class="legal__path">
        <span class="legal__prompt">$</span> {{ command }}
      </p>
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  command: string
}>()
</script>

<style scoped lang="scss">
.legal {
  min-height: calc(100vh - var(--nav-h));
  padding-top: 56px;
}

.legal__container {
  max-width: 820px;
}

.legal__path {
  color: var(--text-dim);
}

.legal__prompt {
  color: var(--accent);
}

:slotted(h1) {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin-bottom: 20px;
}

:slotted(section) {
  margin-bottom: 72px;
}

.legal :deep(h2) {
  font-size: 1.8rem;
  margin-bottom: 16px;
}

.legal :deep(h3) {
  font-size: 1.2rem;
  margin: 32px 0 12px;
}

.legal :deep(ul) {
  margin: 0 0 1em;
  padding-left: 1.4em;
}

.legal :deep(li) {
  margin-bottom: 0.5em;
}

.legal :deep(table) {
  width: 100%;
  border-collapse: collapse;
}

.legal :deep(th),
.legal :deep(td) {
  padding: 10px 12px;
  border: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}

.legal :deep(th) {
  color: var(--heading);
  font-weight: 500;
  background: var(--surface);
}
</style>
