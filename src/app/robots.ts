import type { MetadataRoute } from 'next'
import { getServerURL } from '@/lib/serverURL'

export default function robots(): MetadataRoute.Robots {
  const base = getServerURL()
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/next', '/search'] }],
    sitemap: `${base}/sitemap.xml`,
  }
}
