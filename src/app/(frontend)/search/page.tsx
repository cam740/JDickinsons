import type { Metadata } from 'next'
import Link from 'next/link'

import { getGlobals, getPayloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Search | J Dickinson & Sons', robots: { index: false } }

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q || '').trim()
  const { settings } = await getGlobals()
  const payload = await getPayloadClient()
  const [pages, posts] = q
    ? await Promise.all([
        payload.find({
          collection: 'pages',
          limit: 30,
          depth: 0,
          select: { title: true, path: true, meta: true },
          where: { and: [{ _status: { equals: 'published' } }, { or: [{ title: { like: q } }, { 'meta.description': { like: q } }] }] },
        }),
        payload.find({
          collection: 'posts',
          limit: 30,
          depth: 0,
          select: { title: true, slug: true, excerpt: true },
          where: { and: [{ _status: { equals: 'published' } }, { or: [{ title: { like: q } }, { excerpt: { like: q } }] }] },
        }),
      ])
    : [null, null]
  const results = [
    ...(pages?.docs || []).map((p) => ({ title: p.title, href: p.path || '/', text: p.meta?.description })),
    ...(posts?.docs || []).map((p) => ({ title: p.title, href: `/blog/${p.slug}`, text: p.excerpt })),
  ]
  return (
    <section className="section">
      <div className="container-sm">
        <h1>{settings.search?.heading || 'Search results'}</h1>
        <form action="/search" className="mb-10 flex gap-2">
          <input name="q" defaultValue={q} className="form-input" placeholder={settings.search?.placeholder || 'Search'} aria-label="Search" />
          <button className="button button--yellow !w-[160px]">Search</button>
        </form>
        {q ? (
          <p className="font-bold">
            {results.length ? `${results.length} result${results.length === 1 ? '' : 's'} for “${q}”` : settings.search?.noResults}
          </p>
        ) : null}
        <ul>
          {results.map((r) => (
            <li key={r.href} className="border-b border-black/10 py-4">
              <Link href={r.href} className="text-lg font-bold text-primary hover:underline">
                {r.title}
              </Link>
              {r.text ? <p className="mb-0 mt-1 text-sm">{r.text}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
