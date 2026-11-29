'use client'

import { useRowLabel } from '@payloadcms/ui'

type Row = Record<string, unknown> | undefined

/** Plain text from a Lexical rich text value (first ~60 chars). */
const lexicalText = (v: unknown): string => {
  const out: string[] = []
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object' || out.join(' ').length > 80) return
    const node = n as { text?: string; children?: unknown[]; root?: unknown }
    if (typeof node.text === 'string') out.push(node.text)
    if (node.root) walk(node.root)
    node.children?.forEach(walk)
  }
  walk(v)
  return out.join(' ').trim()
}

const pick = (d: Row): string => {
  if (!d) return ''
  for (const k of ['title', 'label', 'heading', 'name', 'text', 'platform']) {
    const v = d[k]
    if (typeof v === 'string' && v.trim()) return v
  }
  const link = d.link as Row
  if (link?.label) return String(link.label)
  const url = d.url
  if (typeof url === 'string' && url) return url
  const rich = lexicalText(d.content)
  if (rich) return rich
  const image = d.image as Row
  if (image && typeof image === 'object' && image.alt) return String(image.alt)
  return ''
}

/** Generic row label: shows the row's title/label/heading instead of "Item 01". */
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Row>()
  const text = pick(data)
  const n = String((rowNumber ?? 0) + 1).padStart(2, '0')
  return <span>{text ? (text.length > 70 ? `${text.slice(0, 70)}…` : text) : `Item ${n}`}</span>
}
