import { getPayloadClient } from '@/lib/payload'
import { localiseUrl, resolveHref } from '@/lib/utils'

/** Resolves old WordPress /?p= and /?page_id= links via the Redirects collection. */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const p = url.searchParams.get('p')
  const pageId = url.searchParams.get('page_id')
  const from = p ? `/?p=${p}` : pageId ? `/?page_id=${pageId}` : null
  if (from) {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1, depth: 1 })
    const to = docs[0] ? resolveHref(docs[0].to as Parameters<typeof resolveHref>[0]) : null
    if (to) return Response.redirect(new URL(localiseUrl(to), url.origin), 308)
  }
  return Response.redirect(new URL('/', url.origin), 307)
}
