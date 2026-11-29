import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    { name: 'alt', type: 'text' },
    {
      name: 'sourceUrl',
      type: 'text',
      admin: { readOnly: true, description: 'Original WordPress URL (set by the importer).' },
      index: true,
    },
  ],
  upload: {
    mimeTypes: [
      'image/*',
      'video/*',
      'application/pdf',
      'application/msword',
      'application/x-cfb',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 768 },
      { name: 'large', width: 1600 },
    ],
    adminThumbnail: 'thumbnail',
  },
}
