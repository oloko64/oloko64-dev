# oloko64-dev — Project Index

Quick reference for maintaining the site: what exists, where things live, how data flows, and what to check when changing things.

## Overview

Personal portfolio of Reinaldo Rozato Junior — bio, tech stack, projects, contact form, and a timeline of posts. Built with Nuxt 4, Vue 3, TypeScript, and TresJS/three.js. Prerendered to static HTML for Netlify.

- **Runtime:** Node.js `24.22.0` (`.nvmrc`), pnpm `12.30.1` (`packageManager` in `package.json`)
- **Framework:** Nuxt `4.7.1`, Vue `3.5.48`, TypeScript `6.0.3`
- **3D:** `@tresjs/core` + `three`
- **Styling:** Sass/SCSS with CSS variables in `assets/css/global.scss`; no UI framework
- **HTTP:** `axios` (data fetching and contact form)
- **Linting/typechecking:** ESLint 10 via `@nuxt/eslint`, `vue-tsc`
- **Deploy:** Netlify (`netlify.toml`); CI via GitHub Actions (`.github/workflows/ci.yml`)

## Quick start

```bash
nvm use              # Node 24.22.0
pnpm install         # also runs nuxt prepare and husky
pnpm dev             # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm generate        # static HTML in .output/public/
```

`pnpm build` builds the Node server variant; `pnpm preview` serves the latest build/generate output. On Netlify, Nuxt's static preset writes generated files to `dist/`; locally `pnpm generate` writes to `.output/public/`.

## Routes

| Route | Page file | Description |
| --- | --- | --- |
| `/` | `pages/index.vue` | Home: hero → about → stack → apps → projects → contact |
| `/timeline/` | `pages/timeline.vue` | Timeline of expandable posts with scroll-filled progress line |
| `/apps/morsa/` | `pages/apps/morsa/index.vue` | Morsa app: publisher, support email, links to the pages below |
| `/apps/morsa/privacy/` | `pages/apps/morsa/privacy.vue` | Privacy policy of Morsa (English and Portuguese) |
| `/apps/morsa/terms/` | `pages/apps/morsa/terms.vue` | Terms of service of Morsa (English and Portuguese) |
| `/404`, `/200` | Nuxt defaults | Prerendered fallback pages |

Navigation links live in `components/site/NavBar.vue`; footer links in `components/site/SiteFooter.vue`.

## Repository map

```text
app.vue                              Root layout + NuxtPage; inline critical script adds html.motion
nuxt.config.ts                       Head/meta, icons, font preloads, CSS entrypoints, build:manifest hook, Tres config
layouts/default.vue                  Shared layout: CursorGlow, NavBar, main slot, SiteFooter, BugHunterMount, DevTerminal
pages/
  index.vue                          Home page assembly
  timeline.vue                       Timeline page; loading/error/list states + scroll progress
  apps/morsa/                        Morsa app page, privacy policy and terms of service
components/
  ContactForm.vue                    Contact form and send/success/error state
  hero/
    HeroSection.vue                  Hero copy, animated title/caret, WebGL capability check, LazyHeroScene gate
    HeroScene.client.vue             Client-only TresCanvas wrapper; DPR cap; visibility/offscreen loop control
    HeroSceneContent.vue             three.js objects (icosahedron, rings, stars, grid) + render loop
  sections/
    AboutSection.vue                 Portrait + terminal bio window
    StackSection.vue                 Keycap grid of tech stack icons (WebP)
    AppsSection.vue                  Cards of the published apps, from utils/apps.ts
    ProjectsSection.vue              Project cards fetched at runtime; skeleton/error states
    ContactSection.vue               Contact links + ContactForm inside terminal window
  site/
    NavBar.vue                       Sticky nav, active section highlighting, scroll progress bar
    SiteFooter.vue                   Footer links and back-to-top button
    CursorGlow.vue                   Pointer-following glow (fine pointer + motion only)
    DevTerminal.client.vue           Lightweight shell: launcher button + backtick shortcut; lazy-loads panel
    DevTerminalPanel.vue             Interactive command terminal; lazy-loads games and game UI
    TerminalGame.vue                 Canvas game runner (keyboard/pointer/pause/restart/high scores)
    BugHunterMount.client.vue        Defers loading BugHunter until idle (requestIdleCallback fallback)
    BugHunter.vue                    Background canvas bug-hunting easter egg + HUD
  legal/LegalPage.vue                Text layout of the app pages
  timeline/TimelineItem.vue          Expandable timeline post (grid-row transition, links, read more)
  ui/
    AppAlert.vue                     Inline success/error alert
    AppSpinner.vue                   Loading spinner
    SectionTitle.vue                 Numbered section heading with animated/accessible label
    TerminalWindow.vue               Shared terminal-window chrome
    TypedText.vue                    Typewriter text with IntersectionObserver + reduced-motion handling
composables/
  useData.ts                         Shared useState + fetchers for projects and timeline
  useBugHunt.ts                      Shared bug hunter/terminal state + localStorage persistence
  useReducedMotion.ts                Reactive prefers-reduced-motion helper
plugins/motion.ts                    Global directives: v-reveal, v-tilt, v-magnetic
utils/
  api.ts                             axios requests, raw JSON → camelCase mapping, contact endpoint
  terminal-games/
    types.ts                         Shared terminal-game types, colors, font, canvas helpers
    catalog.ts                       Lazy-safe game metadata list + TerminalGameId type
    index.ts                         Game loader map, high-score storage, exports
    snake.ts / pong.ts / asteroids.ts Individual GameDefinition implementations
dynamic-data/files/
  projects/projects.json             Runtime project list content
  timeline/timeline.json             Runtime timeline post content
assets/css/
  fonts.scss                         Self-hosted @font-face declarations
  global.scss                        Design tokens, base styles, utilities, animations, reduced-motion rules
public/
  favicon.svg / favicon.ico           Terminal `>_` favicon (SVG primary, ICO fallback)
  fonts/                             Self-hosted WOFF2 files (DM Mono 400/500, Space Grotesk 700)
  img/profile.webp                   Portrait
  img/icons/                         Contact icons (36px PNG)
  img/tech_stack/                    Tech stack icons (128px WebP; rust 160x83)
```

## Key flows

### Content loading

Projects and timeline posts are **not bundled**. On mount:

- `pages/index.vue` calls `fetchProjects()`; `ProjectsSection` renders cards, skeleton placeholders, or an error message.
- `pages/timeline.vue` calls `fetchTimeline()`; it renders posts, a spinner while `timelineLoaded` is false, or an error message if the request resolves to an empty list.
- `composables/useData.ts` stores both lists in Nuxt `useState` and skips refetching once non-empty.
- `utils/api.ts` fetches from:
  - `https://raw.githubusercontent.com/oloko64/oloko64-dev/main/dynamic-data/files/projects/projects.json`
  - `https://raw.githubusercontent.com/oloko64/oloko64-dev/main/dynamic-data/files/timeline/timeline.json`

Timeline JSON keys are kebab-case (`date-published`, `full-content`, `read-time`, `read-text`, `read-links`) and are mapped to camelCase in `utils/api.ts`. Keep the JSON schema and `RawTimelineData`/`TimelineData` in sync.

> Gotcha: content is fetched from `main`, not the current branch. Local changes to the JSON files won't show in a dev server until they are on `main` (or the fetch URL is temporarily pointed at the branch). Raw GitHub responses use `cache-control: max-age=300`, so updates can also lag in the browser for a few minutes.

### Contact form

`ContactForm.vue` validates only that `contact`, `subject`, and `body` are non-empty, then calls `sendContactEmail` in `utils/api.ts`, which POSTs to the AWS Lambda URL (`https://cmt3c5s36x3cfgmn27feawwfje0erfxd.lambda-url.us-east-1.on.aws/v1/send-message`). Success/error alerts auto-dismiss after 5 seconds.

### 3D hero

- `HeroSection.vue` checks WebGL support on mount and respects reduced motion; otherwise it shows the CSS gradient/grid fallback.
- The scene uses `<LazyHeroScene v-if="canRender3d">`, backed by `HeroScene.client.vue` and `HeroSceneContent.vue`.
- `HeroScene.client.vue` uses `IntersectionObserver` + `document.visibilityState` to start/stop the Tres `useLoop`.
- `HeroSceneContent.vue` creates stars, grid, rings, and core meshes; it disposes geometry on unmount. DPR is capped at `1.5`.
- The `build:manifest` hook in `nuxt.config.ts` sets `prefetch = false` on the `HeroScene` chunk so the large three.js chunk is not fetched until the scene renders.

### Motion and interaction

- `plugins/motion.ts` registers `v-reveal` (IntersectionObserver, `data-reveal`/`data-revealed` attributes), `v-tilt`, and `v-magnetic` (pointer-driven CSS variables).
- `app.vue` injects an inline critical script adding `html.motion` before first paint when reduced motion is not requested, so content stays visible without JS/reduced motion.
- `TypedText.vue` exposes `aria-label`, types when scrolled into view, and emits `done`.
- `useReducedMotion.ts` drives motion-aware UI; `global.scss` also forces animation/transition durations near-zero under `prefers-reduced-motion`.

### Terminal, games, and bug hunter

- `DevTerminal.client.vue` is the always-loaded shell: launcher button (`>_`) and the backtick (`` ` ``) shortcut. It lazy-imports `DevTerminalPanel.vue` on first open.
- `DevTerminalPanel.vue` implements shell commands (`help`, `whoami`, `ls`, `cd`, `projects`, `contact`, `games`, game names, `bugs`, `hunt on|off`, `clear`, `exit`, hidden commands). It reads high scores through `utils/terminal-games/index.ts`.
- `utils/terminal-games/catalog.ts` holds game metadata without game code. `index.ts` dynamically imports each game implementation, so snake/pong/asteroids are separate async chunks loaded only when launched.
- `BugHunterMount.client.vue` waits for `requestIdleCallback` (with a `setTimeout` fallback) before lazy-loading `BugHunter.vue`. `useBugHunt.ts` persists `{ fixed, enabled }` under localStorage key `oloko64:bug-hunt`; high scores use `oloko64:high-scores`.
- `nuxt.config.ts` disables prefetch hints for chunks matching `HeroScene`, `DevTerminalPanel`, `BugHunter`, and `terminal-games`. If you add another intentionally lazy chunk, add its name to that hook or it may prefetch automatically.

### Styling and assets

- Design tokens and shared classes (`glass`, `gradient-border`, `btn`, `chip`, `tilt`, reveal/page transitions, caret blink, reduced-motion rules) live in `assets/css/global.scss`.
- Fonts are self-hosted in `public/fonts/` and declared in `assets/css/fonts.scss`:
  - DM Mono 400 / 500
  - Space Grotesk 700
  - Latin subset only; preloaded via `nuxt.config.ts` `app.head.link`. There are no Google Fonts requests anymore.
- Tech stack images are WebP files in `public/img/tech_stack/` referenced from `StackSection.vue` (`/img/tech_stack/${icon.name}.webp`). Keep new icons around 128px (Square) or similarly sized; no unused PNGs remain.
- Favicon is the terminal `>_` icon: `public/favicon.svg` + `public/favicon.ico` (16/32/48px PNG-compressed frames). Both are linked in `nuxt.config.ts`. If you update the SVG, regenerate the ICO from it.

## Where to change things

| Task | Files |
| --- | --- |
| Add/edit project card | `dynamic-data/files/projects/projects.json` |
| Add/edit timeline post | `dynamic-data/files/timeline/timeline.json` (kebab-case keys; keep `utils/api.ts` mapping in sync) |
| Update bio/hero text | `components/sections/AboutSection.vue`, `components/hero/HeroSection.vue` |
| Add/remove tech icon | `public/img/tech_stack/*.webp` + `components/sections/StackSection.vue` |
| Add a published app | `utils/apps.ts`, `public/img/apps/<slug>.webp` (128px) and its pages in `pages/apps/<slug>/` |
| Show that an app is on Google Play | Set `googlePlay` to the store link in `utils/apps.ts` |
| Change company name or app support email | `utils/company.ts` |
| Update the Morsa privacy policy or terms | `pages/apps/morsa/`; `PRIVACY.md` in the Morsa repository has the same policy, so change both |
| Change contact channels | `components/sections/ContactSection.vue` |
| Change contact form/endpoint | `components/ContactForm.vue`, `utils/api.ts` |
| Add terminal command | `components/site/DevTerminalPanel.vue` `commands` map |
| Add a terminal game | Add metadata in `utils/terminal-games/catalog.ts`, loader in `utils/terminal-games/index.ts`, and a `GameDefinition` implementation in `utils/terminal-games/` |
| Change colors/typography/animations | `assets/css/global.scss`, `assets/css/fonts.scss`, `nuxt.config.ts` font preloads |
| Change favicon/meta | `public/favicon.*`, `nuxt.config.ts` `app.head` |
| Change deployment/build | `netlify.toml`, `.github/workflows/ci.yml`, `package.json`, `.nvmrc` |
| Update public overview | `README.md` (this file is the deeper maintenance index) |

## Performance notes

Current deliberate decisions:

- **Hero chunk stays off the initial path:** `build:manifest` disables prefetch for `HeroScene`; it loads only when `canRender3d` is true.
- **Easter eggs are lazy:** terminal shell is tiny; panel, games, and BugHunter are async chunks. BugHunter starts after idle.
- **Fonts are local:** no third-party Google Fonts CSS/connection; only 3 self-hosted WOFF2 files (42 KB total) with preloads and `font-display: swap`.
- **Images are optimized:** stack icons are resized WebP (32 KB total); profile is WebP; unused icons were deleted. Stack icons use `loading="lazy"`.
- **Runtime motion controls:** hero loop stops off-screen/hidden; `v-reveal` uses `IntersectionObserver`; reduced-motion users get static fallbacks.
- **Build warnings:** `css.devSourcemap` deprecation and the >500 KB chunk warning for the lazy three.js chunk are tooling warnings; the three.js chunk is intentionally isolated.

When changing lazy loading, rebuild and inspect:

```bash
pnpm generate
grep -o '<link[^>]*rel="prefetch"[^>]*>' .output/public/index.html || true
ls -lh .output/public/_nuxt/*.js | sort -k5 -hr | head
```

## CI, deployment, and conventions

- **CI:** `.github/workflows/ci.yml` runs on PRs and pushes to `main`: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm generate`.
- **Netlify:** `netlify.toml` runs `pnpm generate`, publishes `dist`, uses Node `24.22.0`, and skips Husky on build machines (`HUSKY=0`). Pushes/merges to `main` deploy production; PRs get deploy previews.
- **Commits:** commitlint enforces Conventional Commits via Husky (`feat:`, `fix:`, `docs:`, `chore:`, etc.).
- **Dependencies:** TypeScript is on 6.x because 7.x is not yet supported by `typescript-eslint`/`vue-tsc`; `@types/node` is `^24` to match the Node 24 runtime. `@nuxt/kit`, `rolldown`, `vite`, and `@vue/compiler-sfc` are declared dev dependencies to satisfy peer dependency requirements; keep them aligned with Nuxt/Vue when upgrading.
- **Security overrides / temporary pin:** `pnpm-workspace.yaml` overrides `tar` (`8.2.0`), `minimatch` (`11.0.22`), and `readdir-glob` (`4.0.1`) to patched releases. `@mapbox/node-pre-gyp` is pinned to upstream commit `75b1a736847ca65c7d59d6ae16543a835eb20227` (v3.0.0) because npm still serves 2.0.3, which depends on vulnerable tar 7 and breaks with tar 8's API. The commit has no lifecycle scripts; `blockExoticSubdeps` is disabled only while this Git pin exists. When `@mapbox/node-pre-gyp@3.0.0` is published on npm, switch the override to registry `3.0.0` and restore the default `blockExoticSubdeps: true`. Do not force tar 8 over node-pre-gyp 2.0.3; its tar stream/callback calls break.
- **No test framework** is configured; validate changes with lint, typecheck, generate, and a local browser check.

## Known follow-ups / gotchas

- **Contact form spam protection:** the Lambda URL is public in the client and there is only client-side non-empty validation. Server-side validation and rate limiting/spam protection are still worth adding.
- **Remote content cache:** raw GitHub `max-age=300` can delay content updates; local content edits require pointing the fetch URL at the branch or using a local proxy if you want to preview before merge.
- **Timeline failure UX:** failed timeline fetch shows an error message, but there is no retry button yet (a page refresh retries).
- **Schema duplication:** `dynamic-data` JSON keys and `utils/api.ts` raw types must be updated together when adding fields.
- **Manual favicon ICO:** no script is committed for regenerating `favicon.ico`; use `rsvg-convert`/ImageMagick/Pillow to create 16/32/48px PNG frames if the SVG changes.
- **Tracked docs:** `_docs/` is repository documentation only; it is not served by the Nuxt site.
