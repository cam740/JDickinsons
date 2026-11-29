import { NextResponse, type NextRequest } from 'next/server'

/**
 * Old WordPress query-string URLs (/?p=123, /?page_id=45) all hit "/", so they are
 * rewritten to a route handler that looks them up in the Redirects collection.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const p = url.searchParams.get('p')
  const pageId = url.searchParams.get('page_id')
  url.pathname = '/next/legacy'
  url.search = p ? `?p=${encodeURIComponent(p)}` : `?page_id=${encodeURIComponent(pageId || '')}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    { source: '/', has: [{ type: 'query', key: 'p' }] },
    { source: '/', has: [{ type: 'query', key: 'page_id' }] },
  ],
}
