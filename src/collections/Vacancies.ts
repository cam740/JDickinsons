import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { slugField } from '@/fields/slug'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

const vacancyPath = (d: Record<string, unknown>) => (d.slug ? `/careers/${d.slug}` : null)

export const Vacancies: CollectionConfig = {
  slug: 'vacancies',
  labels: { singular: 'Vacancy', plural: 'Vacancies' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'publishedAt', '_status'],
    livePreview: {
      url: ({ data }) => `${getServerURL()}/next/preview?path=${encodeURIComponent(`/careers/${data?.slug}`)}`,
    },
    preview: (data) => `${getServerURL()}/next/preview?path=${encodeURIComponent(`/careers/${data?.slug}`)}`,
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
  defaultSort: '-publishedAt',
  hooks: {
    afterChange: [revalidateDoc(vacancyPath), revalidateDoc(() => '/careers')],
    afterDelete: [revalidateDelete(vacancyPath)],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'summary', type: 'textarea', admin: { description: 'Shown on the vacancy card on /careers.' } },
    { name: 'content', type: 'richText' },
    {
      name: 'applyForm',
      type: 'relationship',
      relationTo: 'forms',
      admin: { description: 'Optional form shown under the job description. Leave empty to show the contact section only.' },
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
  ],
}
