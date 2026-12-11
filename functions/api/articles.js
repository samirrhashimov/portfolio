// Cloudflare Pages Function — GET /api/articles
//
// Serverless, no separate backend: this runs in the same Cloudflare Pages
// deployment as the static site (samirrhashimov.pages.dev). Substack sends
// no Access-Control-Allow-Origin, so the browser cannot read its archive
// API directly; fetching it here, server-side, removes the CORS problem
// instead of relying on third-party CORS proxies (rss2json, codetabs,
// allorigins, corsproxy.io — all dead, key-gated, or timing out).
//
// Returns the upstream RSS feed as-is; the client parses it
// (src/lib/articles.js), so this stays a thin, reliable pass-through.

const SUBSTACK_FEED = 'https://samirrhashimov.substack.com/feed'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
}

function jsonResponse(body, status, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  })
}

export async function onRequestGet({ request }) {
  try {
    const upstream = await fetch(SUBSTACK_FEED, {
      headers: {
        Accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8',
        'User-Agent': 'portfolio-articles/1.0 (+https://samirrhashimov.pages.dev)',
      },
      cf: { cacheTtl: 300, cacheEverything: true },
    })
    if (!upstream.ok) {
      return jsonResponse({ error: 'Substack archive unavailable' }, 502)
    }

    const feed = await upstream.text()
    if (!/<rss(?:\s|>)/i.test(feed)) {
      return jsonResponse({ error: 'Invalid Substack RSS response' }, 502)
    }

    return new Response(feed, {
      status: 200,
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        ...CORS_HEADERS,
        'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=3600',
      },
    })
  } catch {
    return jsonResponse({ error: 'Substack archive unreachable' }, 502)
  }
}

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}
