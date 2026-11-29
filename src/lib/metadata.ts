import type { Metadata } from 'next'

import type { Media } from '@/payload-types'

type Meta =
  | { title?: string | null; description?: string | null; image?: unknown; noIndex?: boolean | null }
  | null
  | undefined

export const buildMetadata = (meta: Meta, fallbackTitle: string, path: string, fallbackImage?: unknown): Metadata => {
  const img = (meta?.image || fallbackImage) as Media | null | undefined
  const title = meta?.title || `${fallbackTitle} | J Dickinson & Sons`
  return {
    title,
    description: meta?.description || undefined,
    alternates: { canonical: path },
    ...(meta?.noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description: meta?.description || undefined,
      url: path,
      siteName: 'J Dickinson & Sons',
      type: 'website',
      images: img?.url ? [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined }] : undefined,
    },
  }
}
