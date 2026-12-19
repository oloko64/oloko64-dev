// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,
  compatibilityDate: '2026-10-01',
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'oloko64-dev',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Reinaldo Rozato Junior — software engineer specialized in Go, Rust and TypeScript, based in São Paulo, Brazil.'
        },
        { name: 'theme-color', content: '#181a1b' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/dm-mono-400.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/dm-mono-500.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/space-grotesk-700.woff2', crossorigin: '' }
      ]
    }
  },
  hooks: {
    'build:manifest' (manifest) {
      for (const [id, chunk] of Object.entries(manifest)) {
        const name = `${id} ${chunk.src ?? ''} ${chunk.file ?? ''}`
        if (['HeroScene', 'DevTerminalPanel', 'BugHunter', 'terminal-games'].some(part => name.includes(part))) {
          chunk.prefetch = false
        }
      }
    }
  },
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  css: [
    '~/assets/css/fonts.scss',
    '~/assets/css/global.scss'
  ],
  modules: [
    '@nuxt/eslint'
  ],
  vue: {
    compilerOptions: {
      // TresJS elements are handled by its own custom renderer
      isCustomElement: tag => (tag.startsWith('Tres') && tag !== 'TresCanvas') || tag === 'primitive'
    }
  }
})
