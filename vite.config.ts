import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { App } from './src/App.tsx'
import { name, intro } from './src/data/portfolio.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'static-portfolio',
    transformIndexHtml(html) {
      const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      const origin = process.env.SITE_URL || (domain ? 'https://' + domain : '')
      const title = name + ' — Portfolio'
      const tags = [
        createElement('title', null, title),
        createElement('meta', { name: 'description', content: intro }),
        ...Object.entries({
          'og:title': title, 'og:description': intro, 'og:type': 'website',
          'og:image': origin + '/og-image.png', 'og:image:alt': name,
          ...(origin && { 'og:url': origin })
        }).map(([property, content]) => createElement('meta', { property, content }))
      ]
      return html.replace('<!--metadata-->', tags.map(tag => renderToStaticMarkup(tag)).join('\n'))
        .replace('<!--portfolio-->', () => renderToStaticMarkup(createElement(App)))
    }
  }],
  server: { fs: { deny: ['.env*', '*.{crt,pem}', '**/.git/**', '**/.aws/**', '**/.codex/**', '**/.agents/**', '**/*resume last.pdf*'] } }
})
