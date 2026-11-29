import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { ContactSection } from '@/components/Footer'
import { buildMetadata } from '@/lib/metadata'
import { getPageByPath } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageByPath('/')
  return buildMetadata(page?.meta, page?.title || 'Home', '/')
}

export default async function HomePage() {
  const page = await getPageByPath('/')
  if (!page) notFound()
  return (
    <>
      <RenderBlocks blocks={page.layout} />
      {page.hideContactSection ? null : <ContactSection />}
    </>
  )
}
