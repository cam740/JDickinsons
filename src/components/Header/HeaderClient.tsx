'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { cn, localiseUrl } from '@/lib/utils'

import { ArrowUpRight, ChevronRight, Close, Phone, Search, User } from '../Icons'

type L = { id?: string | null; label: string; url?: string | null }
export type NavItem = L & {
  mega?: boolean | null
  children?: (L & { links?: (L & { sublinks?: L[] | null })[] | null })[] | null
}

type Props = {
  topBar: { text: string; url?: string | null } | null
  logo: { url: string; alt: string } | null
  siteName: string
  trust: { text?: string | null; logo?: string | null }
  hours: { label?: string | null; value?: string | null }
  call: { label?: string | null; phone?: string | null; href: string }
  bookButton: { label: string; href: string } | null
  loginUrl?: string | null
  showSearch: boolean
  searchPlaceholder: string
  nav: NavItem[]
}

const href = (u?: string | null) => (u ? localiseUrl(u) : null)

function NavLabel({ item, className }: { item: L; className?: string }) {
  const h = href(item.url)
  if (!h) return <span className={className}>{item.label}</span>
  if (/^(https?:|tel:|mailto:)/.test(h))
    return (
      <a href={h} className={className}>
        {item.label}
      </a>
    )
  return (
    <Link href={h} className={className}>
      {item.label}
    </Link>
  )
}

/** Full-width white mega menu: column title, links, and their sub-links on hover. */
function MegaPanel({ item }: { item: NavItem }) {
  const [active, setActive] = useState<string | null>(null)
  return (
    <div className="absolute left-0 top-full z-50 hidden w-full bg-white text-tertiary shadow-xl group-hover:block">
      <div className="container flex gap-16 py-8 xl:px-[136px]">
        {(item.children || []).map((col, ci) => {
          const activeLink = (col.links || []).find((l, li) => `${ci}-${li}` === active)
          return (
            <div key={col.id || ci} className="flex gap-12">
              <div>
                <NavLabel item={col} className="mb-4 inline-block border-b-2 border-primary pb-1 text-xl" />
                <ul className="border-l border-tertiary/30 pl-4">
                  {(col.links || []).map((l, li) => (
                    <li key={l.id || li} onMouseEnter={() => setActive(`${ci}-${li}`)} className="py-1">
                      <NavLabel
                        item={l}
                        className={cn('inline-flex items-center gap-2 text-[15px] font-semibold hover:text-primary', active === `${ci}-${li}` && 'text-primary')}
                      />
                      {l.sublinks?.length ? <ChevronRight className="ml-1 inline h-3 w-3 text-primary" /> : null}
                    </li>
                  ))}
                </ul>
              </div>
              {activeLink?.sublinks?.length ? (
                <ul className="mt-12 border-l border-tertiary/30 pl-4">
                  {activeLink.sublinks.map((s, si) => (
                    <li key={s.id || si} className="py-1">
                      <NavLabel item={s} className="text-[15px] hover:text-primary" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Dropdown({ item }: { item: NavItem }) {
  return (
    <div className="absolute left-1/2 top-full z-50 hidden w-[260px] -translate-x-1/2 pt-2 group-hover:block">
      <span className="absolute left-1/2 top-0 h-0 w-0 -translate-x-1/2 border-x-8 border-b-8 border-x-transparent border-b-primary" />
      <ul className="bg-primary px-4 py-3 text-white">
        {(item.children || []).map((c, i) => (
          <li key={c.id || i} className="py-1">
            <NavLabel item={c} className="block font-semibold hover:underline" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobileItem({ item, depth = 0 }: { item: L & { children?: unknown[] | null; links?: unknown[] | null; sublinks?: unknown[] | null }; depth?: number }) {
  const [open, setOpen] = useState(false)
  const kids = (item.children || item.links || item.sublinks || []) as (L & Record<string, unknown[] | null>)[]
  return (
    <li className={cn(depth === 0 && 'border-b border-tertiary/10')}>
      <div className="flex items-center justify-between">
        <NavLabel item={item} className={cn('block py-2.5', depth === 0 ? 'font-bold' : 'text-[15px]')} />
        {kids.length ? (
          <button type="button" aria-label={`Show ${item.label} links`} onClick={() => setOpen(!open)} className="p-2 text-primary">
            <ChevronRight className={cn('h-4 w-4 transition-transform', open && 'rotate-90')} />
          </button>
        ) : null}
      </div>
      {open && kids.length ? (
        <ul className="pb-2 pl-4 text-primary">
          {kids.map((k, i) => (
            <MobileItem key={(k.id as string) || i} item={k} depth={depth + 1} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export function HeaderClient(props: Props) {
  const { topBar, logo, siteName, trust, hours, call, bookButton, loginUrl, showSearch, searchPlaceholder, nav } = props
  const pathname = usePathname()
  const router = useRouter()
  const [hidden, setHidden] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 300)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu and search when navigating
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobileOpen(false)
    setSearchOpen(false)
  }

  const isCurrent = (item: NavItem) => {
    const h = href(item.url)
    if (!h || h === '/') return false
    return pathname === h || pathname.startsWith(`${h}/`)
  }

  const circle =
    'grid h-10 w-10 place-items-center rounded-full border border-black/30 text-primary transition-colors sm:h-[55px] sm:w-[55px] xl:h-[76px] xl:w-[76px] hover:bg-tertiary/5'

  return (
    <>
      <header className={cn('site-header sticky top-0 z-[60] w-full bg-white', hidden && !mobileOpen && 'is-hidden')}>
        {topBar ? (
          <div className="bg-secondary text-xs font-semibold uppercase tracking-wide text-tertiary lg:text-sm">
            <Link href={href(topBar.url) || '#'} className="container flex items-center justify-center gap-2 py-2 text-center leading-tight">
              <span>⚠️ {topBar.text}</span>
              <ChevronRight className="hidden h-3.5 w-3.5 sm:block" />
            </Link>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-4 px-4 py-3 xl:py-4 xl:pl-[13px] xl:pr-4">
          <div className="flex items-center gap-6">
            <Link href="/" aria-label="Return to the homepage" className="flex-none">
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo.url} alt={logo.alt} width={279} height={150} className="h-auto w-[80px] xl:w-[155px]" />
              ) : (
                <span className="text-xl font-bold text-primary">{siteName}</span>
              )}
            </Link>
            {trust.logo || trust.text ? (
              <div className="hidden xl:block">
                <p className="mb-2 text-sm">{trust.text}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {trust.logo ? <img src={trust.logo} alt="Google reviews" width={300} height={40} className="h-[25px] w-auto" /> : null}
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-2 xl:gap-0">
            <div className="mr-6 hidden items-start xl:flex">
              {hours.value ? (
                <div>
                  <p className="mb-[2px] font-bold">{hours.label}</p>
                  <p className="mb-0 text-xl font-bold text-primary">{hours.value}</p>
                </div>
              ) : null}
              {call.phone ? (
                <div className="ml-8">
                  <p className="mb-0 font-bold">{call.label}</p>
                  <p className="mb-0 font-bold text-primary 2xl:text-2xl">
                    <a href={call.href}>{call.phone}</a>
                  </p>
                </div>
              ) : null}
            </div>
            {bookButton ? (
              <Link href={localiseUrl(bookButton.href)} className="button button--yellow mr-4 !hidden xl:!inline-flex">
                <span>{bookButton.label}</span>
                <ArrowUpRight />
              </Link>
            ) : null}
            {showSearch ? (
              <button type="button" aria-label="Search the website" onClick={() => setSearchOpen(true)} className={cn(circle, 'xl:mr-2')}>
                <Search className="h-6 w-6 xl:h-7 xl:w-7" />
              </button>
            ) : null}
            {loginUrl ? (
              <a href={loginUrl} target="_blank" rel="noopener noreferrer" aria-label="Customer login" className={cn(circle, 'xl:mr-4')}>
                <User className="h-6 w-6 xl:h-7 xl:w-7" />
              </a>
            ) : null}
            {call.phone ? (
              <a href={call.href} aria-label="Call us" className={cn(circle, 'xl:hidden')}>
                <Phone className="h-6 w-6" />
              </a>
            ) : null}
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid h-[52px] w-[52px] place-items-center bg-primary text-white xl:hidden"
            >
              {mobileOpen ? (
                <Close className="h-7 w-7" />
              ) : (
                <span className="flex w-6 flex-col gap-[6px]">
                  <span className="h-0.5 bg-white" />
                  <span className="h-0.5 bg-white" />
                  <span className="h-0.5 bg-white" />
                </span>
              )}
            </button>
          </div>
        </div>
        {/* desktop menu */}
        <nav className="relative hidden bg-primary xl:block" aria-label="Main">
          <ul className="flex items-center justify-center gap-x-10">
            {nav.map((item, i) => (
              <li key={item.id || i} className={cn('nav-item group py-[14px]', !item.mega && 'relative')}>
                <span className="inline-flex items-center gap-1.5 font-bold text-white">
                  <NavLabel item={item} className={cn('nav-link', isCurrent(item) && 'is-current')} />
                  {item.children?.length ? (
                    <ChevronRight className="h-3 w-3 text-secondary transition-transform group-hover:rotate-90" />
                  ) : null}
                </span>
                {item.children?.length ? item.mega ? <MegaPanel item={item} /> : <Dropdown item={item} /> : null}
              </li>
            ))}
          </ul>
        </nav>
        {/* mobile menu */}
        {mobileOpen ? (
          <nav className="max-h-[calc(100vh-120px)] overflow-y-auto border-t border-tertiary/10 bg-white px-6 pb-8 xl:hidden" aria-label="Mobile">
            <ul>
              {nav.map((item, i) => (
                <MobileItem key={item.id || i} item={item} />
              ))}
            </ul>
            {bookButton ? (
              <Link href={localiseUrl(bookButton.href)} className="button button--yellow mt-6">
                <span>{bookButton.label}</span>
                <ArrowUpRight />
              </Link>
            ) : null}
          </nav>
        ) : null}
      </header>
      {trust.logo ? (
        <div className="flex w-full items-center justify-center bg-gray-100 px-2 py-2 lg:hidden">
          <p className="mb-0 mr-2 text-xs leading-[1.7]">{trust.text}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={trust.logo} alt="Google reviews" width={150} height={20} className="h-[20px] w-auto" />
        </div>
      ) : null}
      {searchOpen ? (
        <div className="fixed inset-0 z-[101] grid place-items-center bg-primary px-6">
          <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)} className="absolute right-6 top-6 text-white">
            <Close className="h-14 w-14" />
          </button>
          <form
            className="w-full max-w-3xl"
            onSubmit={(e) => {
              e.preventDefault()
              const q = new FormData(e.currentTarget).get('q')
              router.push(`/search?q=${encodeURIComponent(String(q || ''))}`)
            }}
          >
            <input
              name="q"
              autoFocus
              placeholder={searchPlaceholder}
              className="w-full border-b-2 border-white bg-transparent py-4 text-2xl text-white placeholder:text-white/70 outline-none lg:text-4xl"
            />
          </form>
        </div>
      ) : null}
    </>
  )
}
