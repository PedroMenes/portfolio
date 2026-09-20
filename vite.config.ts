import { execSync } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { SITE_URL } from './site.config.ts'

/** Short commit SHA: Vercel exposes it as an env var; locally we ask git. */
function commitSha(): string {
  const fromEnv = process.env.VERCEL_GIT_COMMIT_SHA
  if (fromEnv) return fromEnv.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return 'dev'
  }
}

const BUILD_DATE = new Date().toISOString().slice(0, 10)

/** Emits sitemap.xml at build time with today's lastmod and hreflang alternates. */
function sitemap(): Plugin {
  const pages = ['/', '/curriculo']
  const entry = (path: string) => {
    const pt = `${SITE_URL}${path}`
    const en = `${SITE_URL}${path}?lang=en`
    return `  <url>
    <loc>${pt}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}" />
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${pt}" />
  </url>`
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(entry).join('\n')}
</urlset>
`
  return {
    name: 'sitemap',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    __COMMIT_SHA__: JSON.stringify(commitSha()),
    __BUILD_DATE__: JSON.stringify(BUILD_DATE),
  },
  build: {
    // Never inline assets as data: URIs — keeps the CSP strict (font-src 'self')
    // and lets hashed font files be cached instead of re-shipped in the JS.
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        curriculo: fileURLToPath(new URL('./curriculo.html', import.meta.url)),
      },
    },
  },
})
