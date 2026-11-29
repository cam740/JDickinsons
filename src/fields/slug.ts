import type { Field, FieldHook } from 'payload'

export const slugify = (val: string): string =>
  val
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')

const formatSlug =
  (fallback: string): FieldHook =>
  ({ data, operation, value }) => {
    if (typeof value === 'string' && value.length) return slugify(value)
    if (operation === 'create' || !value) {
      const fb = data?.[fallback]
      if (typeof fb === 'string') return slugify(fb)
    }
    return value
  }

export const slugField = (fallback = 'title', unique = true): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique,
  admin: {
    position: 'sidebar',
    description: 'URL segment. Generated from the title if left empty.',
  },
  hooks: { beforeValidate: [formatSlug(fallback)] },
})
