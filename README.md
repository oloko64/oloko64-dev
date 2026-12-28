# oloko64-dev

Personal portfolio of Reinaldo Rozato Junior: bio, tech stack, projects, contact form and a timeline of posts. It's a Nuxt 4 app, prerendered to static HTML, with a WebGL hero scene and scroll/pointer-driven animations.

Maintenance reference and full project map: [`_docs/index.md`](_docs/index.md).

## Tech stack

| Area | Tooling |
| --- | --- |
| Framework | [Nuxt 4](https://nuxt.com/) (SSR + static generation), [Vue 3.5](https://vuejs.org/) with `<script setup>` and TypeScript |
| 3D | [three.js](https://threejs.org/) rendered through [TresJS](https://docs.tresjs.org/) (`@tresjs/core`) |
| Styling | Sass (SCSS) with CSS custom properties; no UI framework |
| HTTP | axios |
| Linting | ESLint 10 flat config via [`@nuxt/eslint`](https://eslint.nuxt.com/) |
| Type checking | `vue-tsc` / TypeScript 6 |
| Git hooks | husky + commitlint ([Conventional Commits](https://www.conventionalcommits.org/)) |
| Runtime | Node.js `24.22.0` (see `.nvmrc`), pnpm `12.30.1` (`packageManager` field) |

## Getting started

Requirements: Node.js **24.15+** (or 22.22+) and pnpm `12.30.1`. Current Nuxt and Nitro packages won't install on older Node versions.

```bash
nvm use          # picks up the version from .nvmrc
pnpm install     # also runs `nuxt prepare` (types) and `husky` (git hooks)
pnpm dev         # http://localhost:3000 with HMR
```

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server with hot module replacement on `localhost:3000`. |
| `pnpm build` | Production build for a Node server (output in `.output/`, run with `node .output/server/index.mjs`). |
| `pnpm generate` | Prerender every route to static HTML in `.output/public/`; this is what gets deployed. |
| `pnpm preview` | Serve the latest `build`/`generate` output locally to check it before deploying. |
| `pnpm lint` | Run ESLint over the project. |
| `pnpm lintfix` | Run ESLint and auto-fix what it can. |
| `pnpm typecheck` | Type-check `.ts` and `.vue` files with `vue-tsc`. |
| `pnpm postinstall` | `nuxt prepare`: regenerates `.nuxt/` types and the ESLint config. Runs automatically after install. |

Commit messages are validated by commitlint in the `commit-msg` hook, so use the conventional format, e.g. `feat: add x`, `fix: y`, `chore: z`.

## Deployment

The site is hosted on Netlify, which is linked to this repository. Every merge (push) to `main` triggers a production deploy, and pull requests get deploy previews. The build settings live in [`netlify.toml`](netlify.toml): Netlify runs `pnpm generate` and publishes `dist` (on Netlify, Nuxt's static preset writes there instead of `.output/public`).

## Project structure

```
app.vue                     Root: layout + page outlet, inline script that enables motion classes
nuxt.config.ts              Head/meta, page transition, modules, Tres custom-element handling
layouts/default.vue         Nav, cursor glow, main slot, footer
pages/
  index.vue                 Home: hero → about → stack → apps → projects → contact
  timeline.vue              Timeline of posts with a scroll-filled progress line
  apps/morsa/               Morsa app page, privacy policy and terms of service
components/                 Auto-imported by file name (pathPrefix disabled)
  hero/                     HeroSection, HeroScene.client (TresCanvas), HeroSceneContent (three objects + render loop)
  sections/                 About, Stack, Apps, Projects, Contact sections
  site/                     NavBar, SiteFooter, CursorGlow
  timeline/TimelineItem.vue Expandable post
  legal/LegalPage.vue       Text layout of the app pages
  ui/                       SectionTitle, TerminalWindow, TypedText, AppAlert, AppSpinner
  ContactForm.vue           Contact form posting to the email API
composables/
  useData.ts                Shared state + fetchers for projects and timeline
  useReducedMotion.ts       Reactive `prefers-reduced-motion`
plugins/motion.ts           Global directives: v-reveal, v-tilt, v-magnetic
utils/api.ts                API calls and data types
utils/company.ts            Company name and app support email
utils/apps.ts               Published apps shown on the home page
assets/css/global.scss      Design tokens, base styles, shared utilities and animations
dynamic-data/files/         projects.json and timeline.json (content source)
public/img/                 Profile picture, contact icons, tech stack icons
_docs/                      Project map and maintenance index
```

## How it works

### Content
Projects and timeline posts are **not bundled**. They're fetched at runtime from this repository's `main` branch on `raw.githubusercontent.com` (`dynamic-data/files/projects/projects.json` and `dynamic-data/files/timeline/timeline.json`). To update the content, edit those JSON files and push to `main`; the site doesn't need a rebuild.

Timeline entries use kebab-case keys (`date-published`, `full-content`, `read-time`, `read-text`, `read-links`). They're mapped to camelCase in `utils/api.ts`.

### Contact form
`ContactForm.vue` sends `{ contact, subject, body }` to an AWS Lambda function URL (`/v1/send-message`) through `sendContactEmail` in `utils/api.ts`.

### 3D hero
- `HeroScene.client.vue` is client-only and is loaded through `<LazyHeroScene>`. three.js and TresJS end up in their own chunk, whose prefetch hint is disabled so it loads only when the scene renders; they're not part of the entry bundle.
- The render loop (`useLoop`) stops while the hero is off-screen or the tab is hidden.
- The device pixel ratio is capped at 1.5.
- If WebGL isn't available or the user prefers reduced motion, a static CSS gradient and grid are shown instead.

### Animations
- `v-reveal` fades elements in the first time they enter the viewport (IntersectionObserver). It tracks state through `data-reveal` / `data-revealed` attributes. These are attributes rather than classes, so Vue's `:class` patching can't reset them.
- `v-tilt` and `v-magnetic` drive CSS variables from the pointer position.
- An inline head script adds `html.motion` before first paint, and elements only start hidden under that class. Users without JS, or who prefer reduced motion, see all the content right away.
