import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { faq } from './src/data.js'

// Content-Security-Policy: only our own files may run; the form may only talk to Web3Forms.
// Injected at build time only, because the Vite dev server needs inline scripts.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com",
  "form-action 'self' https://api.web3forms.com",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ')

function seoFiles(siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  return {
    name: 'seo-files',
    apply: 'build',
    // JSON-LD is a data block, not executed, so script-src 'self' does not block it
    transformIndexHtml(html, ctx) {
      let out = html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
      // homepage only: FAQ structured data, generated from src/data.js so it always matches the page
      if (ctx.path === '/index.html') {
        const faqLd = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }
        out = out.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, '\\u003c')}</script>\n  </head>`)
      }
      return out
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n  <url><loc>${siteUrl}/projecten/</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>\n  <url><loc>${siteUrl}/privacy/</loc><lastmod>${today}</lastmod><priority>0.3</priority></url>\n</urlset>\n`,
      })
      // llms.txt: a short summary that AI search tools (ChatGPT, Perplexity, Claude) can read
      this.emitFile({
        type: 'asset',
        fileName: 'llms.txt',
        source: `# Sasha Parchevskyi — Front-end Developer\n\n> Sasha Parchevskyi is a front-end developer from Barneveld, the Netherlands. He designs and builds websites and web apps for businesses with React, Tailwind CSS, HTML, CSS and JavaScript, and can build back-ends with PHP and MySQL.\n\n- Portfolio: ${siteUrl}/\n- GitHub: https://github.com/Bomba123-cool\n- Contact: via the contact form at ${siteUrl}/#contact\n- Projects: ${siteUrl}/projecten/\n- FAQ: ${siteUrl}/#faq\n- Privacy policy: ${siteUrl}/privacy/\n- Languages: Dutch, English, Russian\n- Open to: new web projects for businesses and entrepreneurs\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    // absolute paths: needed so /bedankt/, /privacy/ and the 404 page (served at any URL) find their assets
    base: '/',
    build: {
      sourcemap: false,
      rollupOptions: {
        input: {
          main: resolve(import.meta.dirname, 'index.html'),
          bedankt: resolve(import.meta.dirname, 'bedankt/index.html'),
          privacy: resolve(import.meta.dirname, 'privacy/index.html'),
          projecten: resolve(import.meta.dirname, 'projecten/index.html'),
          barber: resolve(import.meta.dirname, 'projecten/barber/index.html'),
          restaurant: resolve(import.meta.dirname, 'projecten/restaurant/index.html'),
          garage: resolve(import.meta.dirname, 'projecten/garage/index.html'),
          notFound: resolve(import.meta.dirname, '404.html'),
        },
        // React in its own cached chunk, shared by all pages
        output: { manualChunks: (id) => (id.includes('node_modules/react') ? 'vendor' : undefined) },
      },
    },
  }
})
