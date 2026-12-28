import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { diaryIndex } from './src/data/diaryIndex.ts'

// Content Security Policy, added to the built index.html only. The dev server
// injects its own inline scripts (hot reload), which this policy would block.
// GitHub Pages can't send response headers, so it goes in a <meta> tag instead.
// Browsers ignore frame-ancestors (clickjacking protection) in a meta tag, so
// that one isn't available on this host.
function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const policy = [
          "default-src 'self'",
          "script-src 'self'", // no inline scripts, so none are allowed
          // React and drei's 3D labels set some styles inline
          "style-src 'self' 'unsafe-inline'",
          // Vite inlines small images as data: URLs
          "img-src 'self' data:",
          "font-src 'self'",
          // The visitor map's Worker (same URL as src/components/useVisitorStats.ts)
          "connect-src 'self' https://visitor-map.charlesgoodsirportfolio.workers.dev",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'none'", // the site has no forms
          'upgrade-insecure-requests',
        ].join('; ')

        return html.replace(
          /<meta charset[^>]*>/,
          (charset) =>
            `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
        )
      },
    },
  }
}

// Swaps src/data/diaryIndex.ts for the data it produces, so listing pages don't
// pull every full entry into the main bundle.
function precomputeDiaryIndex(): Plugin {
  return {
    name: 'precompute-diary-index',
    apply: 'build',
    load(id) {
      if (id.endsWith('/src/data/diaryIndex.ts'))
        return `export const diaryIndex = ${JSON.stringify(diaryIndex)}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    contentSecurityPolicy(),
    precomputeDiaryIndex(),
  ],
})
