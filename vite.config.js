import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SUBSTACK_FEED = 'https://samirrhashimov.substack.com/feed'

function substackArticlesDevProxy() {
  return {
    name: 'substack-articles-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/articles', async (request, response, next) => {
        if (request.method !== 'GET') return next()

        try {
          const upstream = await fetch(SUBSTACK_FEED, {
            headers: { Accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8' },
          })
          if (!upstream.ok) throw new Error(`Substack RSS returned ${upstream.status}`)

          const feed = await upstream.text()
          if (!/<rss(?:\s|>)/i.test(feed)) throw new Error('Invalid Substack RSS response')

          response.statusCode = 200
          response.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
          response.end(feed)
        } catch (error) {
          server.config.logger.error(`Substack RSS proxy failed: ${error.message}`)
          response.statusCode = 502
          response.end('Substack RSS unavailable')
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), substackArticlesDevProxy()],
})
