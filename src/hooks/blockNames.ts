import type { CollectionBeforeChangeHook } from 'payload'

const textOf = (v: unknown): string => {
  const out: string[] = []
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object' || out.join(' ').length > 60) return
    const node = n as { text?: string; children?: unknown[]; root?: unknown }
    if (typeof node.text === 'string') out.push(node.text)
    if (node.root) walk(node.root)
    node.children?.forEach(walk)
  }
  walk(v)
  return out.join(' ').replace(/\s+/g, ' ').trim()
}

/**
 * Fill each layout block's name (shown in the admin block list) from its heading
 * or first line of text, unless the editor has named it themselves.
 */
export const fillBlockNames: CollectionBeforeChangeHook = ({ data }) => {
  if (!Array.isArray(data?.layout)) return data
  data.layout = data.layout.map((b: Record<string, unknown>) => {
    if (typeof b.blockName === 'string' && b.blockName.trim()) return b
    const candidate =
      (typeof b.heading === 'string' && b.heading) ||
      textOf(b.content) ||
      (typeof b.eyebrow === 'string' && b.eyebrow) ||
      (typeof b.text === 'string' && b.text) ||
      ''
    return candidate ? { ...b, blockName: candidate.length > 60 ? `${candidate.slice(0, 60)}…` : candidate } : b
  })
  return data
}
