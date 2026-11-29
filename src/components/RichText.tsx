import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react'

import { cn, localiseUrl, youtubeId } from '@/lib/utils'

import { Media } from './Media'

const internalDocToHref = ({ linkNode }: { linkNode: { fields: Record<string, unknown> } }) => {
  const doc = linkNode.fields.doc as { relationTo: string; value: Record<string, unknown> } | undefined
  if (!doc || typeof doc.value !== 'object') return '#'
  if (doc.relationTo === 'posts') return `/blog/${doc.value.slug}`
  return (doc.value.path as string) || '/'
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  link: (args) => {
    const node = args.node
    const fields = node.fields as { linkType?: string; url?: string; newTab?: boolean }
    const children = args.nodesToJSX({ nodes: node.children })
    const href =
      fields.linkType === 'internal'
        ? internalDocToHref({ linkNode: node as never })
        : localiseUrl(fields.url || '#')
    return (
      <a href={href} {...(fields.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  },
  upload: ({ node }) => {
    const value = (node as { value: unknown }).value
    return <Media resource={value} sizes="(min-width: 1024px) 800px, 100vw" />
  },
  table: (args) => {
    const children = args.nodesToJSX({ nodes: args.node.children })
    return (
      <div className="table-wrap">
        <table>
          <tbody>{children}</tbody>
        </table>
      </div>
    )
  },
  blocks: {
    youtube: ({ node }: { node: { fields: unknown } }) => {
      const id = youtubeId((node.fields as { url?: string }).url)
      if (!id) return null
      return (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title="YouTube video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    },
  },
})

type Props = {
  data?: SerializedEditorState | Record<string, unknown> | null
  className?: string
  styled?: boolean
}

export function RichText({ data, className, styled }: Props) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      converters={converters}
      disableContainer={false}
      className={cn('wysiwyg', styled && 'styled', className)}
    />
  )
}

/** True when a rich text value has any visible content. */
export const hasContent = (data: unknown) => {
  const root = (data as SerializedEditorState | undefined)?.root
  if (!root?.children?.length) return false
  return JSON.stringify(root).includes('"text":"') || JSON.stringify(root).includes('"upload"') || JSON.stringify(root).includes('"table"')
}
