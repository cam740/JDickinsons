import type { Block, CollectionConfig, Field, GlobalConfig } from 'payload'

import { rowLabel } from '@/fields/rowLabel'

/**
 * Give every array field a readable row label (its title/label/heading),
 * so editors see "Commercial skip hire" instead of "Item 03".
 */
const visitFields = (fields: Field[], seen: Set<object>) => {
  for (const f of fields) {
    if (seen.has(f)) continue
    seen.add(f)
    if (f.type === 'array') {
      f.admin = { ...f.admin, components: { RowLabel: rowLabel, ...f.admin?.components } }
      visitFields(f.fields, seen)
    } else if (f.type === 'tabs') {
      f.tabs.forEach((t) => visitFields(t.fields, seen))
    } else if (f.type === 'blocks') {
      ;(f.blocks as Block[]).forEach((b) => visitFields(b.fields, seen))
    } else if ('fields' in f && Array.isArray(f.fields)) {
      visitFields(f.fields, seen)
    }
  }
}

export const withRowLabels = <T extends CollectionConfig | GlobalConfig>(configs: T[]): T[] => {
  const seen = new Set<object>()
  configs.forEach((c) => visitFields(c.fields, seen))
  return configs
}
