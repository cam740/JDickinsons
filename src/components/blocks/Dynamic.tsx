import { Suspense } from 'react'

import { BookingRequest as BookingRequestClient, type BookingProduct } from '@/components/BookingRequest'
import { Carousel } from '@/components/Carousel'
import { SmartLink } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { ArrowUpRight, Quote, Stars, VerifiedBadge } from '@/components/Icons'
import { Media } from '@/components/Media'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import { media, mediaUrl } from '@/lib/utils'
import type { Form, Review } from '@/payload-types'

import { Eyebrow } from './Sections'
import { Tabs } from './Tabs'
import type { BlockOf } from './types'

const asForm = (f: unknown) => (f && typeof f === 'object' ? (f as Form) : null)

export async function Reviews({ block }: { block: BlockOf<'reviews'> }) {
  const { header } = await getGlobals()
  let reviews = (block.reviews || []).filter((r): r is Review => typeof r === 'object')
  if (!reviews.length) {
    const payload = await getPayloadClient()
    reviews = (await payload.find({ collection: 'reviews', limit: 20, depth: 0 })).docs
  }
  const trust = media(header.trustLogo)
  return (
    <section className="section overflow-hidden bg-tertiary py-16 md:py-20 xl:py-32">
      <div className="container items-center text-white lg:flex">
        <div className="lg:w-1/2">{block.heading ? <h2 className="lg:max-w-[520px]">{block.heading}</h2> : null}</div>
        {block.showTrustLogo && trust?.url ? (
          <div className="hidden lg:flex lg:w-1/2 lg:justify-end xl:block xl:text-right">
            <p className="mb-2 text-sm">{header.trustText}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(trust.url)} alt="Google reviews" className="ml-auto h-[25px] w-auto brightness-0 invert" />
          </div>
        ) : null}
      </div>
      <div className="container mt-6 lg:mt-12">
        <Carousel variant="reviews" pagination="bullets" arrows={false}>
          {reviews.map((r) => (
            <blockquote key={r.id} className="relative block h-full pb-20 text-white">
              <div className="flex items-center">
                <div className="relative mr-5 flex h-[80px] w-[80px] flex-none items-center justify-center rounded-full bg-white text-tertiary">
                  <VerifiedBadge className="absolute -bottom-1 right-0 h-8 w-8 text-primary" />
                  <p className="m-0 text-4xl font-bold leading-none">{r.name.charAt(0)}</p>
                </div>
                <div>
                  <p className="mb-2 text-2xl font-bold">{r.name}</p>
                  <Stars count={r.rating ?? 5} className="h-5 w-auto fill-secondary" />
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed">&ldquo;{r.content}&rdquo;</p>
              <Quote className="absolute bottom-6 right-6 h-16 w-16 text-white opacity-10" />
            </blockquote>
          ))}
        </Carousel>
      </div>
    </section>
  )
}

export function ServicesCarousel({ block }: { block: BlockOf<'servicesCarousel'> }) {
  return (
    <section className="section overflow-x-hidden bg-tertiary/5 py-16 xl:py-20">
      <div className="container">
        <div className="md:pr-28">
          {block.heading ? <h2 className="mb-2">{block.heading}</h2> : null}
          {block.intro ? <p className="mb-0">{block.intro}</p> : null}
        </div>
        <Carousel arrowsClassName="absolute right-0 bottom-full mb-6 z-10 hidden md:flex" className="mt-6 md:mt-10">
          {(block.cards || []).map((c, i) => (
            <SmartLink key={c.id || i} href={c.url} className="relative block h-full bg-white p-8 transition-shadow duration-300 lg:hover:shadow-xl xl:p-10">
              <span className="absolute right-5 top-4 text-6xl font-bold leading-none text-tertiary/5">{String(i + 1).padStart(2, '0')}</span>
              <div className="mb-4 inline-flex h-[90px] w-[90px] items-center justify-center rounded-full border border-dashed border-tertiary/50">
                {c.icon ? <Media resource={c.icon} className="svg-primary h-[50px] w-[50px]" /> : null}
              </div>
              <p className="mb-2 text-3xl font-bold">{c.title}</p>
              {c.text ? <p>{c.text}</p> : null}
              {c.linkLabel ? (
                <span className="arrow-link">
                  {c.linkLabel}
                  <ArrowUpRight />
                </span>
              ) : null}
            </SmartLink>
          ))}
        </Carousel>
      </div>
    </section>
  )
}

export function ProductTabs({ block }: { block: BlockOf<'productTabs'> }) {
  const tabs = block.tabs || []
  const panels = tabs.map((t, ti) => (
    <Carousel key={t.id || ti} arrowsBelow arrowsClassName="mt-10" pagination={false}>
      {(t.items || []).map((it, i) => (
        <SmartLink
          key={it.id || i}
          href={it.url}
          className="group relative block h-full border-b-4 border-tertiary/5 after:absolute after:-bottom-1 after:left-0 after:h-1 after:w-0 after:bg-primary after:transition-all after:duration-500 hover:after:w-full"
        >
          <div className="bg-tertiary/5 px-5 py-4">
            <p className="mb-0 min-h-[1.5em] text-sm uppercase">{it.label}</p>
          </div>
          <div className="relative h-[250px] lg:h-[300px]">{it.image ? <Media resource={it.image} fill sizes="476px" className="object-contain" /> : null}</div>
          <p className="mb-2 mt-6 text-2xl font-bold">{it.title}</p>
          {it.linkLabel ? (
            <span className="arrow-link mb-7">
              {it.linkLabel}
              <ArrowUpRight />
            </span>
          ) : null}
        </SmartLink>
      ))}
    </Carousel>
  ))
  return (
    <section className="section overflow-x-hidden">
      <div className="container">
        {block.heading ? <h2 className="xl:pb-4">{block.heading}</h2> : null}
        {tabs.length > 1 ? <Tabs labels={tabs.map((t) => t.label)} panels={panels} /> : panels}
      </div>
    </section>
  )
}

export function FormSection({ block }: { block: BlockOf<'formSection'> }) {
  const form = asForm(block.form)
  if (!form) return null
  return (
    <section className="section">
      <div className="container-sm">
        <div className="mb-8">
          <Eyebrow text={block.eyebrow} />
          {block.heading ? <h2 id={block.anchor || undefined}>{block.heading}</h2> : null}
        </div>
        <FormRenderer form={form} />
      </div>
    </section>
  )
}

export function ContactSplit({ block }: { block: BlockOf<'contactSplit'> }) {
  const form = asForm(block.form)
  return (
    <div className="container pb-[50px] pt-[50px] md:pb-[75px] lg:pb-[100px] lg:pt-[100px] xl:flex">
      <div className="relative min-h-[350px] xl:w-7/12">
        {block.mapEmbedUrl ? (
          <iframe
            src={block.mapEmbedUrl}
            title="Map"
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : null}
      </div>
      <div className="on-dark bg-tertiary p-8 text-white xl:w-5/12 xl:p-12">
        {block.heading ? <h2>{block.heading}</h2> : null}
        {block.text ? <p>{block.text}</p> : null}
        {form ? <FormRenderer form={form} tone="dark" /> : null}
      </div>
    </div>
  )
}

type TreePage = { id: number; title: string; path?: string | null; parent?: unknown }

export async function Sitemap({ block }: { block: BlockOf<'sitemap'> }) {
  const payload = await getPayloadClient()
  const [pages, posts] = await Promise.all([
    payload.find({ collection: 'pages', limit: 1000, depth: 0, sort: 'title', where: { _status: { equals: 'published' } }, select: { title: true, path: true, parent: true } }),
    payload.find({ collection: 'posts', limit: 1000, depth: 0, sort: '-publishedAt', where: { _status: { equals: 'published' } }, select: { title: true, slug: true } }),
  ])
  const docs = pages.docs as TreePage[]
  const childrenOf = (id: number | null) => docs.filter((p) => ((p.parent as number | null) ?? null) === id && p.path !== '/')
  const Tree = ({ parent }: { parent: number | null }) => {
    const kids = childrenOf(parent)
    if (!kids.length) return null
    return (
      <ul className={parent ? 'ml-4' : undefined}>
        {kids.map((p) => (
          <li key={p.id}>
            <SmartLink href={p.path}>{p.title}</SmartLink>
            <Tree parent={p.id} />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <section className="section">
      <div className="container-sm wysiwyg">
        <h2>{block.pagesHeading || 'Pages'}</h2>
        <Tree parent={null} />
        <h2 className="mt-10">{block.postsHeading || 'Posts'}</h2>
        <ul>
          {posts.docs.map((p) => (
            <li key={p.id}>
              <SmartLink href={`/blog/${p.slug}`}>{p.title}</SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export async function VacancyList({ block }: { block: BlockOf<'vacancyList'> }) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'vacancies',
    limit: 100,
    depth: 0,
    sort: '-publishedAt',
    where: { _status: { equals: 'published' } },
  })
  return (
    <section className="section">
      <div className="container">
        {block.heading ? <h2 className="mb-8">{block.heading}</h2> : null}
        {docs.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {docs.map((v) => (
              <article key={v.id}>
                <SmartLink href={`/careers/${v.slug}`} className="flex h-full w-full flex-col border p-6 xl:p-8">
                  <h3 className="mb-2 text-2xl font-semibold">{v.title}</h3>
                  {v.summary ? <p className="flex-1">{v.summary}</p> : <span className="flex-1" />}
                  <span className="button button--yellow !w-full">{block.buttonLabel || 'Apply now'}</span>
                </SmartLink>
              </article>
            ))}
          </div>
        ) : (
          <p>{block.emptyText}</p>
        )}
      </div>
    </section>
  )
}

export async function BookingRequest({ block }: { block: BlockOf<'bookingRequest'> }) {
  const form = asForm(block.form)
  if (!form) return null
  const payload = await getPayloadClient()
  const { settings } = await getGlobals()
  const { docs } = await payload.find({
    collection: 'products',
    limit: 200,
    depth: 1,
    sort: 'sortOrder',
    where: { available: { not_equals: false } },
  })
  const products: BookingProduct[] = docs.map((p) => ({
    id: p.id,
    title: p.title,
    kind: p.kind,
    wasteType: p.wasteType,
    price: p.price,
    description: p.description,
    image: media(p.image)?.url ? mediaUrl(media(p.image)!.url) : null,
  }))
  const wasteTypes = (settings.postcodeForm?.wasteTypes || []).map((w) => w.label)
  return (
    <section className="section">
      <div className="container">
        <div className="mb-10 max-w-3xl">
          {block.heading ? <h1>{block.heading}</h1> : null}
          {block.intro ? <p>{block.intro}</p> : null}
        </div>
        <Suspense>
          <BookingRequestClient products={products} wasteTypes={wasteTypes} form={form} labels={block.labels || {}} />
        </Suspense>
      </div>
    </section>
  )
}
