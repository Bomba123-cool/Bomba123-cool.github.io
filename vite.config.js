import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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
    transformIndexHtml(html) {
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n</urlset>\n`,
      })
      // llms.txt: a short summary that AI search tools (ChatGPT, Perplexity, Claude) can read
      this.emitFile({
        type: 'asset',
        fileName: 'llms.txt',
        source: `# Sasha Parchevskyi — Front-end Developer\n\n> Sasha Parchevskyi (18) is a front-end developer from Ede, the Netherlands, and a 3rd-year Software Development student at Technova College in Ede. He builds websites and web apps with React, Tailwind CSS, HTML, CSS and JavaScript, and can build back-ends with PHP and MySQL.\n\n- Portfolio: ${siteUrl}/\n- GitHub: https://github.com/Bomba123-cool\n- Contact: via the contact form at ${siteUrl}/#contact\n- Languages: Dutch, English, Russian\n- Open to: internships (stage) and freelance web projects\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    base: './',
    build: { sourcemap: false },
  }
})
