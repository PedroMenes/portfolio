/**
 * Renders the Open Graph image (public/og.png, 1200×630) and the Apple touch
 * icon (public/apple-touch-icon.png, 180×180) from src/data + the design tokens.
 *
 * Run: npm run og   (one-off; the PNGs are committed, not built on deploy)
 *
 * Fonts: the static @fontsource packages ship woff2 only; resvg needs TTF, so
 * we decompress with wawoff2 into a temp dir first. Fully offline.
 */
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRequire } from 'node:module'
import { Resvg } from '@resvg/resvg-js'
import wawoff2 from 'wawoff2'
import { profile } from '@/data'

const require = createRequire(import.meta.url)
const LOCALE = 'pt-BR'

// --- tokens (dark theme, from src/index.css) --------------------------------
const CANVAS = '#0e0f11'
const SURFACE = '#17191c'
const INK = '#e9e9e5'
const INK_MUTED = '#a6a8ad'
const INK_SUBTLE = '#84868c'
const LINE = '#26282c'
const ACCENT = '#f3b33d'

// --- fonts ------------------------------------------------------------------
const FONT_DIR = mkdtempSync(join(tmpdir(), 'og-fonts-'))
async function toTtf(pkgPath: string, name: string): Promise<string> {
  const woff2 = readFileSync(require.resolve(pkgPath))
  const ttf = await wawoff2.decompress(woff2)
  const out = join(FONT_DIR, name)
  writeFileSync(out, ttf)
  return out
}

// Sequential on purpose: wawoff2 is a WASM module with shared memory, and
// concurrent decompress() calls corrupt each other's output.
const fontFiles = [
  await toTtf('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2', 'plex-400.ttf'),
  await toTtf('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2', 'plex-600.ttf'),
  await toTtf('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'mono-400.ttf'),
]

const SANS = 'IBM Plex Sans'
const MONO = 'JetBrains Mono'

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// --- OG image ---------------------------------------------------------------
const headline = profile.headline[LOCALE]
const [line1, line2] = splitHeadline(headline)
const site = profile.siteUrl.replace(/^https?:\/\//, '')

// Availability is left out on purpose: the OG image is cached by social
// networks for a long time, and that line is the one most likely to change.
const record: ReadonlyArray<[string, string]> = [
  ['nome', profile.name],
  ['local', profile.location],
  ['foco', profile.focus[LOCALE]],
]

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${CANVAS}"/>
  <!-- header line, like the site -->
  <line x1="0" y1="72" x2="1200" y2="72" stroke="${LINE}" stroke-width="2"/>
  <text x="64" y="46" font-family="${MONO}" font-size="20" fill="${INK}" font-weight="400">${esc(profile.displayName)}<tspan fill="${ACCENT}">_</tspan></text>
  <text x="1136" y="46" text-anchor="end" font-family="${MONO}" font-size="18" fill="${INK_SUBTLE}">${esc(site)}</text>

  <!-- left column -->
  <text x="64" y="150" font-family="${MONO}" font-size="20" fill="${INK_SUBTLE}">// ${esc(profile.displayName)} · @${esc(profile.handle)}</text>
  <text x="64" y="240" font-family="${SANS}" font-size="64" font-weight="600" fill="${INK}" letter-spacing="-1.5">${esc(line1)}</text>
  <text x="64" y="312" font-family="${SANS}" font-size="64" font-weight="600" fill="${INK}" letter-spacing="-1.5">${esc(line2)}</text>
  <text x="64" y="380" font-family="${SANS}" font-size="26" fill="${INK_MUTED}">${esc(profile.intro[LOCALE].split('.')[0] ?? '')}.</text>

  <!-- the "record" -->
  <g transform="translate(796 176)">
    <rect x="0" y="0" width="340" height="${40 + record.length * 42}" fill="none" stroke="${LINE}" stroke-width="2"/>
    <rect x="1" y="1" width="338" height="38" fill="${SURFACE}"/>
    <line x1="0" y1="40" x2="340" y2="40" stroke="${LINE}" stroke-width="2"/>
    <path d="M18 14l8 6-8 6z" fill="${ACCENT}"/>
    <text x="34" y="26" font-family="${MONO}" font-size="16" fill="${INK_SUBTLE}">registro</text>
    ${record
      .map(([label, value], i) => {
        const y = 40 + i * 42
        return `
    ${i < record.length - 1 ? `<line x1="0" y1="${y + 42}" x2="340" y2="${y + 42}" stroke="${LINE}" stroke-width="2"/>` : ''}
    <text x="18" y="${y + 27}" font-family="${MONO}" font-size="16" fill="${INK_SUBTLE}">${esc(label)}</text>
    <text x="100" y="${y + 27}" font-family="${MONO}" font-size="16" fill="${INK}">${esc(value)}</text>`
      })
      .join('')}
  </g>

  <line x1="0" y1="560" x2="1200" y2="560" stroke="${LINE}" stroke-width="2"/>
  <text x="64" y="600" font-family="${MONO}" font-size="16" fill="${INK_SUBTLE}" xml:space="preserve">01 projetos   02 habilidades   03 experiência   04 formação   05 sobre   06 contato</text>
</svg>`

// --- Apple touch icon (same mark as favicon.svg, opaque) --------------------
const icon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
  <rect width="64" height="64" fill="${CANVAS}"/>
  <path d="M14 46V18l12 16 12-16v28" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="42" y="42" width="10" height="5" rx="1" fill="${ACCENT}"/>
</svg>`

function render(svg: string, width: number): Buffer {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: SANS },
  })
  return resvg.render().asPng()
}

writeFileSync('public/og.png', render(og, 1200))
writeFileSync('public/apple-touch-icon.png', render(icon, 180))
console.log('wrote public/og.png (1200×630) and public/apple-touch-icon.png (180×180)')

/** Break the headline into two lines at the word that best balances them. */
function splitHeadline(text: string): [string, string] {
  const words = text.split(' ')
  let best = 1
  let bestDiff = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length
    const b = words.slice(i).join(' ').length
    if (Math.abs(a - b) < bestDiff) {
      bestDiff = Math.abs(a - b)
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}
