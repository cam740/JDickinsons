import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactSection } from '@/components/Footer'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import { cn, formatDate } from '@/lib/utils'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  return {
    title: `${settings.blog?.indexHeading || 'Blog'}${settings.titleSuffix || ' | J Dickinson & Sons'}`,
    description: settings.blog?.indexDescription || undefined,
    alternates: { canonical: '/blog' },
  }
}

const PER_PAGE = 10

export default async function BlogIndex({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const sp = await searchParams
  const { settings } = await getGlobals()
  const page = Math.max(1, Number(sp.page) || 1)
  const payload = await getPayloadClient()
  const categories = await payload.find({ collection: 'categories', limit: 50, depth: 0, sort: 'title' })
  const cat = categories.docs.find((c) => c.slug === sp.category)
  const posts = await payload.find({
    collection: 'posts',
    depth: 0,
    limit: PER_PAGE,
    page,
    sort: '-publishedAt',
    where: { and: [{ _status: { equals: 'published' } }, ...(cat ? [{ categories: { in: [cat.id] } }] : [])] },
  })
  const qs = (p: number) => {
    const q = new URLSearchParams({ ...(cat ? { category: cat.slug! } : {}), ...(p > 1 ? { page: String(p) } : {}) }).toString()
    return q ? `/blog?${q}` : '/blog'
  }
  return (
    <>
      <div className="bg-tertiary/5 py-10 md:py-20">
        <h1 className="mb-8 text-center lg:mb-20">{cat ? cat.title : settings.blog?.indexHeading || 'Blog'}</h1>
        <div className="container grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.docs.map((p) => (
            <article key={p.id}>
              <Link href={`/blog/${p.slug}`} className="flex h-full w-full flex-col border border-tertiary/10 bg-white p-6 transition-shadow hover:shadow-xl xl:p-8">
                <h3 className="mb-2 text-2xl font-semibold leading-normal">{p.title}</h3>
                {p.publishedAt ? <p className="mb-2 text-sm font-semibold text-primary">{formatDate(p.publishedAt)}</p> : null}
                {p.excerpt ? <p className="mb-0 line-clamp-3">{p.excerpt}</p> : null}
              </Link>
            </article>
          ))}
        </div>
        {posts.totalPages > 1 ? (
          <nav className="container mt-12 flex justify-center gap-4 pt-10 md:pt-16" aria-label="Pagination">
            {posts.hasNextPage ? (
              <Link href={qs(page + 1)} className={cn('rounded-full bg-secondary px-6 py-3 font-semibold')}>
                {settings.blog?.olderLabel || '« Previous Posts'}
              </Link>
            ) : null}
            {posts.hasPrevPage ? (
              <Link href={qs(page - 1)} className="rounded-full bg-secondary px-6 py-3 font-semibold">
                {settings.blog?.newerLabel || 'Next Posts »'}
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
      <ContactSection />
    </>
  )
}
