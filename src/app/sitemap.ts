import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/payload'
import { getServerURL } from '@/lib/serverURL'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getServerURL()
  try {
    const payload = await getPayloadClient()
    const published = { _status: { equals: 'published' } } as const
    const [pages, posts, vacancies] = await Promise.all([
      payload.find({ collection: 'pages', limit: 2000, depth: 0, select: { path: true, updatedAt: true, meta: true }, where: { ...published, 'meta.noIndex': { not_equals: true } } }),
      payload.find({ collection: 'posts', limit: 2000, depth: 0, select: { slug: true, updatedAt: true }, where: { ...published, 'meta.noIndex': { not_equals: true } } }),
      payload.find({ collection: 'vacancies', limit: 200, depth: 0, select: { slug: true, updatedAt: true }, where: { ...published, 'meta.noIndex': { not_equals: true } } }),
    ])
    return [
      ...pages.docs.map((p) => ({ url: `${base}${p.path === '/' ? '' : p.path}`, lastModified: p.updatedAt })),
      { url: `${base}/blog` },
      ...posts.docs.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
      ...vacancies.docs.map((v) => ({ url: `${base}/careers/${v.slug}`, lastModified: v.updatedAt })),
    ]
  } catch {
    return [{ url: base }]
  }
}
