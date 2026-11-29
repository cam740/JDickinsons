import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateEverything } from '@/hooks/revalidate'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'rating', 'updatedAt'], description: 'Customer reviews for the reviews carousel.' },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateEverything] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'content', type: 'textarea', required: true },
  ],
}
