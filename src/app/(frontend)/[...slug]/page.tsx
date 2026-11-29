import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { ContactSection } from '@/components/Footer'
import { VacancyView } from '@/components/VacancyView'
import { buildMetadata } from '@/lib/metadata'
import { getPageByPath, getPayloadClient, getVacancyBySlug } from '@/lib/payload'
import { localiseUrl, resolveHref } from '@/lib/utils'

export const revalidate = 3600
export const dynamicParams = true

type Args = { params: Promise<{ slug: string[] }> }

const toPath = (slug: string[]) => `/${slug.map(decodeURIComponent).join('/')}`.replace(/\/+$/, '')

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'pages',
      limit: 1000,
      depth: 0,
      select: { path: true },
      where: { _status: { equals: 'published' } },
    })
    return docs.filter((d) => d.path && d.path !== '/').map((d) => ({ slug: d.path!.split('/').filter(Boolean) }))
  } catch {
    return [] // DB not reachable at build time: render on demand
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const path = toPath(slug)
  const page = await getPageByPath(path)
  if (page) return buildMetadata(page.meta, page.title, path)
  if (slug.length === 2 && slug[0] === 'careers') {
    const v = await getVacancyBySlug(slug[1])
    if (v) return buildMetadata(v.meta, v.title, path)
  }
  return { title: 'Page not found | J Dickinson & Sons' }
}

async function findRedirect(path: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { or: [{ from: { equals: path } }, { from: { equals: `${path}/` } }] },
    limit: 1,
    depth: 1,
  })
  const r = docs[0]
  if (!r) return null
  return resolveHref(r.to as Parameters<typeof resolveHref>[0])
}

export default async function Page({ params }: Args) {
  const { slug } = await params
  const path = toPath(slug)

  const page = await getPageByPath(path)
  if (page) {
    const crumbs = (page.breadcrumbs || []).filter((b) => b.url && b.label).map((b) => ({ label: b.label!, url: b.url! }))
    return (
      <>
        <RenderBlocks blocks={page.layout} crumbs={crumbs} />
        {page.hideContactSection ? null : <ContactSection />}
      </>
    )
  }

  if (slug.length === 2 && slug[0] === 'careers') {
    const vacancy = await getVacancyBySlug(slug[1])
    if (vacancy)
      return (
        <>
          <VacancyView vacancy={vacancy} />
          <ContactSection />
        </>
      )
  }

  const to = await findRedirect(path)
  if (to) permanentRedirect(localiseUrl(to))
  notFound()
}
