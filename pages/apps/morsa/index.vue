<template>
  <LegalPage command="cat ~/apps/morsa/README.md">
    <h1>Morsa</h1>
    <section>
      <p>
        Morsa is an Android app that creates and extracts archives. It works on your device,
        without internet access, ads or an account.
      </p>
      <p>Published by <strong>{{ COMPANY_NAME }}</strong>.</p>
      <ul>
        <li v-if="app?.googlePlay">
          <a :href="app.googlePlay" target="_blank" rel="noopener">Get it on Google Play</a>
        </li>
        <li><NuxtLink to="/apps/morsa/privacy/">Privacy policy</NuxtLink></li>
        <li><NuxtLink to="/apps/morsa/terms/">Terms of service</NuxtLink></li>
        <li>Support: <a :href="`mailto:${APPS_EMAIL}`">{{ APPS_EMAIL }}</a></li>
      </ul>
    </section>
  </LegalPage>
</template>

<script setup lang="ts">
import { apps } from '~/utils/apps'

const app = apps.find(({ slug }) => slug === 'morsa')

useSeoMeta({
  title: 'Morsa',
  description: 'Morsa is an Android app that creates and extracts archives on your device.'
})
</script>
