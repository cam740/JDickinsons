import type { Media, Page, Post } from '@/payload-types'
import { getServerURL } from '@/lib/serverURL'

export const cn = (...c: (string | false | null | undefined | 0)[]) => c.filter(Boolean).join(' ')

type LinkValue = {
  type?: 'reference' | 'custom' | null
  url?: string | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: number | Page | Post
  } | null
} | null | undefined

/** Resolve the link field (see fields/link.ts) to an href. */
export const resolveHref = (link: LinkValue): string | null => {
  if (!link) return null
  if (link.type === 'reference' && link.reference && typeof link.reference.value === 'object') {
    const v = link.reference.value
    if (link.reference.relationTo === 'posts') return `/blog/${(v as Post).slug}`
    return (v as Page).path || '/'
  }
  return link.url || null
}

/** Strip the old site's absolute origin so imported links stay on this site. */
export const localiseUrl = (url?: string | null) => {
  if (!url) return url ?? ''
  return url.replace(/^https?:\/\/(www\.)?jdickinson\.co\.uk/i, '') || '/'
}

export const media = (m: unknown): Media | null =>
  m && typeof m === 'object' && 'url' in (m as Media) ? (m as Media) : null

export const telHref = (phone?: string | null) => `tel:${(phone || '').replace(/\s+/g, '')}`

export const youtubeId = (url?: string | null) => {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m?.[1] ?? null
}

export const formatPrice = (n?: number | null) =>
  n == null ? null : `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** Words-per-minute reading time for a Lexical document. */
export const readingTime = (data: unknown) => {
  const words = JSON.stringify(data ?? '')
    .match(/"text":"([^"]*)"/g)
    ?.join(' ')
    .split(/\s+/).length ?? 0
  return Math.max(1, Math.round(words / 200))
}

export const formatDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : null

/** Payload returns absolute URLs for local media; make same-origin ones relative for next/image. */
export const mediaUrl = (url?: string | null) => {
  if (!url) return ''
  const origin = getServerURL()
  if (origin && url.startsWith(origin)) return url.slice(origin.length) || '/'
  return url.replace(/^https?:\/\/localhost(:\d+)?/, '')
}
