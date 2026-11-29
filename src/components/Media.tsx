import NextImage from 'next/image'

import type { Media as MediaType } from '@/payload-types'
import { media as asMedia, mediaUrl } from '@/lib/utils'

type Props = {
  resource: unknown
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  fill?: boolean
  alt?: string
}

/** Renders a Payload media doc with next/image. SVGs are served as-is. */
export function Media({ resource, className, imgClassName, sizes = '100vw', priority, fill, alt }: Props) {
  const m = asMedia(resource) as MediaType | null
  if (!m?.url) return null
  const src = mediaUrl(m.url)
  const isSvg = m.mimeType === 'image/svg+xml' || m.url.endsWith('.svg')
  const altText = alt ?? m.alt ?? ''
  const cls = imgClassName ?? className
  if (isSvg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={altText}
        className={fill ? `absolute inset-0 h-full w-full ${cls || ''}` : cls}
        width={m.width ?? undefined}
        height={m.height ?? undefined}
        loading={priority ? 'eager' : 'lazy'}
      />
    )
  }
  if (fill) {
    return (
      <NextImage
        src={src}
        alt={altText}
        fill
        sizes={sizes}
        priority={priority}
        className={cls}
        style={{ objectPosition: `${m.focalX ?? 50}% ${m.focalY ?? 50}%` }}
      />
    )
  }
  return (
    <NextImage
      src={src}
      alt={altText}
      width={m.width ?? 1200}
      height={m.height ?? 800}
      sizes={sizes}
      priority={priority}
      className={cls}
    />
  )
}
