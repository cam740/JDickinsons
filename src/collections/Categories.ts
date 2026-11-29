import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { slugField } from '@/fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'title', group: 'Blog' },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  fields: [{ name: 'title', type: 'text', required: true }, slugField()],
}
