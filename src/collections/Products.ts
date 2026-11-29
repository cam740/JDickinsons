import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateEverything } from '@/hooks/revalidate'

/**
 * Bookable items for the online skip booking request (/checkout): skips per waste type,
 * council permits and extra items. Formerly WooCommerce products.
 */
export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    group: 'Booking',
    defaultColumns: ['title', 'kind', 'wasteType', 'price'],
    description: 'Skips, permits and extras offered in the online booking request.',
  },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  defaultSort: 'sortOrder',
  hooks: { afterChange: [revalidateEverything] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          defaultValue: 'skip',
          options: [
            { label: 'Skip', value: 'skip' },
            { label: 'Council permit', value: 'permit' },
            { label: 'Extra item', value: 'extra' },
          ],
        },
        {
          name: 'wasteType',
          type: 'select',
          options: ['General Waste', 'Green Waste', 'Inert Waste'].map((v) => ({ label: v, value: v })),
          admin: { condition: (_, s) => s?.kind === 'skip', description: 'Matches the waste type chosen in the postcode form.' },
        },
        { name: 'price', type: 'number', min: 0, admin: { description: '£, including VAT' } },
      ],
    },
    { name: 'description', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'available', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
    slugField(),
  ],
}
