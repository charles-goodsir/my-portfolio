// Build step (see "build" in package.json): writes one HTML file per page into
// dist/, so GitHub Pages answers real URLs with real content, and search
// engines and link previews can read it. The browser then takes over as normal.
/// <reference types="node" />
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.tsx'
import { loadDiaryEntry } from './components/loadDiaryEntry.ts'
import { cyberDiaryEntries } from './data/cyberDiaryEntries.ts'
import { metaFor, paths } from './pageMeta.ts'

await loadDiaryEntry() // renderToString can't wait for a lazy page

const SITE = 'https://charlesgoodsir.com'
const template = readFileSync('dist/index.html', 'utf8')

const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Replacements are functions because entry text can contain "$&" and friends.
function fill(head: string, body: string) {
  for (const marker of [/<title>[^<]*<\/title>/, '<div id="root"></div>'])
    if (template.search(marker) === -1)
      throw new Error(`dist/index.html has no ${marker}`)
  return template
    .replace(/<title>[^<]*<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

for (const path of paths) {
  const { title, description } = metaFor(path)!
  const url = `${SITE}${path}`
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${path.startsWith('/diary/') ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
  // The game decides what to show from the visitor's device, so it stays empty
  const body =
    path === '/play'
      ? ''
      : renderToString(
          <StaticRouter location={path}>
            <App />
          </StaticRouter>,
        )
  const file = `dist${path === '/' ? '/index' : path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, fill(head, body))
}

// Pages serves this for any other address; the app then shows "Page not found"
writeFileSync(
  'dist/404.html',
  fill(
    '<title>Page not found · Charles Goodsir</title>\n    <meta name="robots" content="noindex" />',
    '',
  ),
)

const dates = new Map(cyberDiaryEntries.map((e) => [`/diary/${e.id}`, e.date]))
const urls = paths.map((path) => {
  const date = dates.get(path)
  return `  <url><loc>${SITE}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`
})
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)

console.log(`pre-rendered ${paths.length} pages`)
