import { createHash } from 'node:crypto'
import { access, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'

const OUTPUT_CANDIDATES = ['dist', '.output/public']
const DATA_ORIGIN = 'https://raw.githubusercontent.com'
// Keep in sync with the contact endpoint in utils/api.ts.
const CONTACT_ORIGIN = 'https://cmt3c5s36x3cfgmn27feawwfje0erfxd.lambda-url.us-east-1.on.aws'

async function exists (path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function findOutputDir () {
  const outputs = []

  for (const candidate of OUTPUT_CANDIDATES) {
    const dir = resolve(candidate)
    const indexPath = join(dir, 'index.html')

    if (await exists(indexPath)) {
      const { mtimeMs } = await stat(indexPath)
      outputs.push({ dir, mtimeMs })
    }
  }

  if (outputs.length === 0) {
    throw new Error('No generated index.html found in dist/ or .output/public/. Run nuxt generate first.')
  }

  outputs.sort((a, b) => b.mtimeMs - a.mtimeMs)
  return outputs[0].dir
}

async function listHtmlFiles (dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const path = join(dir, entry.name)

    if (entry.isDirectory()) {
      files.push(...await listHtmlFiles(path))
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(path)
    }
  }

  return files
}

function inlineScriptHashes (html) {
  const hashes = []
  const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi

  for (const match of html.matchAll(scriptPattern)) {
    const attributes = match[1]
    const body = match[2]

    if (/(?:^|\s)src\s*=/i.test(attributes) || body.length === 0) {
      continue
    }

    const digest = createHash('sha256').update(body, 'utf8').digest('base64')
    hashes.push(`'sha256-${digest}'`)
  }

  return hashes
}

const outputDir = await findOutputDir()
const htmlFiles = await listHtmlFiles(outputDir)
const scriptHashes = new Set()

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  for (const hash of inlineScriptHashes(html)) {
    scriptHashes.add(hash)
  }
}

// Netlify injects its preview-only Drawer iframe on deploy previews and branch deploys.
const isNetlifyPreview = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT ?? '')

const contentSecurityPolicy = [
  'default-src \'self\'',
  `script-src 'self'${scriptHashes.size ? ` ${[...scriptHashes].sort().join(' ')}` : ''}`,
  'script-src-attr \'none\'',
  'style-src \'self\' \'unsafe-inline\'',
  'img-src \'self\' data: blob:',
  'font-src \'self\'',
  `connect-src 'self' ${DATA_ORIGIN} ${CONTACT_ORIGIN}`,
  'media-src \'self\'',
  'object-src \'none\'',
  isNetlifyPreview ? 'frame-src https://app.netlify.com' : 'frame-src \'none\'',
  'worker-src \'self\'',
  'manifest-src \'self\'',
  'base-uri \'none\'',
  'form-action \'self\'',
  'frame-ancestors \'none\'',
  'upgrade-insecure-requests'
].join('; ')

const headers = {
  'Content-Security-Policy': contentSecurityPolicy,
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY'
}

const headersFile = [
  '/*',
  ...Object.entries(headers).map(([name, value]) => `  ${name}: ${value}`)
].join('\n')

await writeFile(join(outputDir, '_headers'), `${headersFile}\n`, 'utf8')

console.log(`Wrote security headers to ${relative(process.cwd(), outputDir)}/_headers (${scriptHashes.size} inline script hashes).`)
