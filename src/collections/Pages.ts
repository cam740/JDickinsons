import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { layoutBlocks } from '@/blocks/config'
import { slugField } from '@/fields/slug'
import { fillBlockNames } from '@/hooks/blockNames'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

/**
 * Pages are nested (parent -> child) so URLs match the old WordPress site,
 * e.g. /skip-hire/commercial-skips/14-cubic-yard-skip-hire. `path` is the full URL and is what
 * the frontend looks pages up by.
 */
const computePath: CollectionBeforeChangeHook = async ({ data, req, originalDoc }) => {
  const slug = data.slug ?? originalDoc?.slug
  const parentRef = data.parent !== undefined ? data.parent : originalDoc?.parent
  if (slug === 'home' && !parentRef) {
    data.path = '/'
    return data
  }
  let prefix = ''
  if (parentRef) {
    const parentId = typeof parentRef === 'object' ? parentRef.id : parentRef
    const parent = await req.payload.findByID({
      collection: 'pages',
      id: parentId,
      depth: 0,
      draft: true,
      req,
      select: { path: true },
    })
    prefix = parent?.path && parent.path !== '/' ? parent.path : ''
  }
  data.path = `${prefix}/${slug}`
  return data
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    livePreview: {
      url: ({ data }) =>
        `${getServerURL()}/next/preview?path=${encodeURIComponent((data?.path as string) || '/')}`,
    },
    preview: (data) =>
      `${getServerURL()}/next/preview?path=${encodeURIComponent((data?.path as string) || '/')}`,
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'path'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
  hooks: {
    beforeChange: [computePath, fillBlockNames],
    afterChange: [revalidateDoc((d) => d.path as string)],
    afterDelete: [revalidateDelete((d) => d.path as string)],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Layout',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: layoutBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
      ],
    },
    slugField('title', false),
    {
      name: 'hideContactSection',
      type: 'checkbox',
      label: 'Hide the "Got a question?" contact section',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'The contact section above the footer is set up in Footer.' },
    },
    {
      name: 'path',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', readOnly: true, description: 'Full URL (generated).' },
    },
  ],
}
