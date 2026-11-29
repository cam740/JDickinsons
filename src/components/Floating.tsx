'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import type { Form } from '@/payload-types'
import { cn, localiseUrl } from '@/lib/utils'

import { FormRenderer } from './Form/FormRenderer'
import { Chat, ChevronUp, Close, Quote } from './Icons'

const useScrolledPast = (y: number) => {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY >= y)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [y])
  return past
}

type Props = {
  sideLink?: { label?: string | null; url?: string | null } | null
  banner?: { text?: string | null; url?: string | null } | null
  flyout?: {
    heading?: string | null
    links: { label: string; url: string; icon?: string | null }[]
    formHeading?: string | null
    form?: Form | null
    emailLabel?: string | null
    phoneLabel?: string | null
    email?: string | null
    phone?: string | null
    logo?: string | null
  } | null
}

/** Side tab, bottom banner, back-to-top and the chat button panel. */
export function Floating({ sideLink, banner, flyout }: Props) {
  const past = useScrolledPast(1500)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])
  return (
    <>
      {sideLink?.label && sideLink.url ? (
        <div
          className={cn(
            'fixed right-0 top-1/2 z-50 hidden origin-bottom-right -translate-y-1/2 transition-transform duration-500 xl:block',
            past ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <Link
            href={localiseUrl(sideLink.url)}
            className="flex items-stretch bg-secondary font-bold text-tertiary [writing-mode:vertical-rl] rotate-180"
          >
            <span className="block p-5">{sideLink.label}</span>
            <span className="flex items-center justify-center bg-primary p-5 text-white">
              <Quote className="h-6 w-6 rotate-90" />
            </span>
          </Link>
        </div>
      ) : null}

      {banner?.text ? (
        <div
          className={cn(
            'fixed bottom-0 left-0 z-40 w-full bg-secondary transition-transform duration-500',
            past ? 'translate-y-0' : 'translate-y-full',
          )}
        >
          <Link href={localiseUrl(banner.url || '/')} className="block px-14 py-2 text-center lg:py-[21px]">
            <span className="text-xs font-semibold lg:text-base">{banner.text}</span>
          </Link>
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={cn(
          'fixed bottom-0 left-0 z-40 grid h-[52px] w-[52px] place-items-center bg-primary text-white transition-all duration-500 hover:opacity-75 lg:h-[66px] lg:w-[66px]',
          past ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[100px] opacity-0',
        )}
      >
        <ChevronUp className="h-6 w-6" />
      </button>

      {flyout ? (
        <>
          <div className={cn('flyout fixed inset-0 z-[99] overflow-y-auto bg-tertiary text-white', open && 'is-open')} aria-hidden={!open}>
            <div className="container relative py-10 xl:flex xl:min-h-full xl:items-center xl:justify-between xl:py-24">
              {flyout.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={flyout.logo} alt="" className="svg-white mx-auto mb-8 h-auto w-[100px] xl:absolute xl:left-6 xl:top-12 xl:w-[135px]" />
              ) : null}
              <div className="xl:w-6/12">
                {flyout.heading ? <h3 className="mb-10 text-white">{flyout.heading}</h3> : null}
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {flyout.links.map((l, i) => (
                    <li key={i}>
                      <Link
                        href={localiseUrl(l.url)}
                        onClick={() => setOpen(false)}
                        className="flex h-full flex-col items-center justify-start border-2 border-dashed border-white/60 px-4 py-6 text-center transition-colors hover:bg-white/10 lg:px-6 lg:py-12"
                      >
                        {l.icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={l.icon} alt="" className="svg-white mb-2 h-[60px] w-auto lg:mb-6 lg:h-[80px]" />
                        ) : null}
                        <span className="text-sm font-semibold lg:text-xl">{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-6">
                  {flyout.email ? (
                    <div>
                      <p className="mb-0 text-2xl font-semibold text-secondary">{flyout.emailLabel}</p>
                      <a href={`mailto:${flyout.email}`}>{flyout.email}</a>
                    </div>
                  ) : null}
                  {flyout.phone ? (
                    <div className="border-l border-dashed pl-6">
                      <p className="mb-0 text-2xl font-semibold text-secondary">{flyout.phoneLabel}</p>
                      <a href={`tel:${flyout.phone.replace(/\s+/g, '')}`}>{flyout.phone}</a>
                    </div>
                  ) : null}
                </div>
              </div>
              {flyout.form ? (
                <div className="mt-10 w-full xl:mt-0 xl:w-5/12">
                  {flyout.formHeading ? <p className="mb-6 text-xl font-semibold">{flyout.formHeading}</p> : null}
                  <FormRenderer form={flyout.form} tone="dark" />
                </div>
              ) : null}
            </div>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close' : 'Open quick contact'}
            onClick={() => setOpen(!open)}
            className={cn(
              'fixed bottom-5 right-5 z-[100] grid h-[60px] w-[60px] place-items-center rounded-full shadow-lg transition-colors',
              open ? 'bg-secondary text-tertiary' : 'bg-primary text-white',
              past && banner?.text && 'bottom-16 lg:bottom-24',
            )}
          >
            {open ? <Close className="h-8 w-8" /> : <Chat className="h-8 w-8" />}
          </button>
        </>
      ) : null}
    </>
  )
}
