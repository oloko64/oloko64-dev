<template>
  <section id="apps" class="section apps">
    <div class="container">
      <SectionTitle index="03" title="my apps" />

      <div class="apps__grid">
        <div v-for="(app, i) in apps" :key="app.slug" v-reveal="(i % 3) * 90">
          <NuxtLink v-tilt="8" class="app glass gradient-border" :to="`/apps/${app.slug}/`">
            <div class="app__head">
              <img class="app__icon" :src="`/img/apps/${app.slug}.webp`" alt="" width="64" height="64" loading="lazy">
              <h3 class="app__name">
                {{ app.name }}
              </h3>
            </div>
            <p class="app__description">
              {{ app.description }}
            </p>
            <div class="app__chips">
              <span class="chip">{{ app.platform }}</span>
              <span class="chip">{{ app.googlePlay ? 'On Google Play' : 'Coming soon' }}</span>
            </div>
            <span class="tilt-glare" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { apps } from '~/utils/apps'
</script>

<style scoped lang="scss">
.apps__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 22px;
}

.app {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px;
  color: var(--text);
  transition: border-color 0.3s, box-shadow 0.3s, background-color 0.3s, transform 0.6s var(--ease-out);

  &:hover,
  &:focus-visible {
    color: var(--text);
    border-color: transparent;
    background-color: rgba(var(--accent-rgb), 0.06);
    box-shadow: 0 24px 50px -20px rgba(var(--accent-rgb), 0.45);

    .app__name {
      color: var(--accent-bright);
    }
  }
}

.app__head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}

.app__icon {
  border-radius: 14px;
}

.app__name {
  font-size: 1.25rem;
  color: var(--accent);
  transition: color 0.3s;
}

.app__description {
  flex: 1;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.app__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
