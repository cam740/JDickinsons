import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleHeader } from '@/components/ArticleHeader'
import { ContactSection } from '@/components/Footer'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals, getPayloadClient, getPostBySlug } from '@/lib/payload'
import { formatDate, readingTime } from '@/lib/utils'

export const revalidate = 3600

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'posts', limit: 1000, depth: 0, select: { slug: true }, where: { _status: { equals: 'published' } } })
    return docs.map((d) => ({ slug: d.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return buildMetadata(post.meta, post.title, `/blog/${slug}`, post.featuredImage)
}

export default async function PostPage({ params }: Args) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()
  const { settings } = await getGlobals()
  return (
    <>
      <ArticleHeader
        title={post.title}
        crumbs={[{ label: post.title, url: `/blog/${slug}` }]}
        date={formatDate(post.publishedAt)}
        readingTime={readingTime(post.content)}
        readingLabel={settings.blog?.readingTimeLabel}
      />
      <div className="container-sm section">
        {post.featuredImage && post.showFeaturedImage ? (
          <Media resource={post.featuredImage} priority sizes="(min-width: 900px) 900px, 100vw" className="mb-10 h-auto w-full" />
        ) : null}
        <RichText data={post.content} />
      </div>
      <ContactSection />
    </>
  )
}
