import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn, localiseUrl, resolveHref } from '@/lib/utils'

import { ArrowUpRight } from './Icons'

type LinkValue = Parameters<typeof resolveHref>[0] & {
  label?: string | null
  newTab?: boolean | null
  appearance?: string | null
}

type Props = {
  link?: LinkValue
  className?: string
  children?: ReactNode
  button?: boolean
  arrow?: boolean
}

const isExternal = (href: string) =>
  /^(https?:)?\/\//.test(href) || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('/api/media/')

/** A link field rendered as a theme button (yellow / red / white pill with the diagonal arrow). */
export function CMSLink({ link, className, children, button = true, arrow = true }: Props) {
  const raw = resolveHref(link)
  if (!raw) return null
  const href = localiseUrl(raw)
  const label = children ?? link?.label
  const cls = button ? cn('button', `button--${link?.appearance || 'yellow'}`, className) : className
  const content = (
    <>
      <span>{label}</span>
      {button && arrow ? <ArrowUpRight /> : null}
    </>
  )
  if (isExternal(href)) {
    return (
      <a className={cls} href={href} {...(link?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <Link className={cls} href={href} {...(link?.newTab ? { target: '_blank' } : {})}>
      {content}
    </Link>
  )
}

/** Plain anchor that handles imported absolute URLs, tel:, mailto: and #anchors. */
export function SmartLink({
  href,
  className,
  children,
  title,
  newTab,
}: {
  href?: string | null
  className?: string
  children: ReactNode
  title?: string
  newTab?: boolean
}) {
  if (!href) return <span className={className}>{children}</span>
  const h = localiseUrl(href)
  const target = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  if (isExternal(h) || h.startsWith('#'))
    return (
      <a href={h} className={className} title={title} {...target}>
        {children}
      </a>
    )
  return (
    <Link href={h} className={className} title={title} {...target}>
      {children}
    </Link>
  )
}

type ButtonRow = { id?: string | null; link?: LinkValue } | null

export function Buttons({ links, className }: { links?: ButtonRow[] | null; className?: string }) {
  if (!links?.length) return null
  return (
    <div className={cn('buttons', className)}>
      {links.map((l, i) => (l?.link ? <CMSLink key={l.id || i} link={l.link} /> : null))}
    </div>
  )
}
