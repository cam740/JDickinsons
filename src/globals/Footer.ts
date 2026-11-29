import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidate'

const linkList = (name: string, dbName?: string) => ({
  name,
  type: 'array' as const,
  ...(dbName ? { dbName } : {}),
  admin: { initCollapsed: true },
  fields: [
    {
      type: 'row' as const,
      fields: [
        { name: 'label', type: 'text' as const, required: true },
        { name: 'url', type: 'text' as const, required: true },
      ],
    },
  ],
})

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact section',
          description: 'The dark "Got a question?" section above the footer. Pages can hide it.',
          fields: [
            {
              name: 'contactSection',
              type: 'group',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: true },
                { name: 'heading', type: 'text' },
                { name: 'text', type: 'richText' },
                {
                  type: 'row',
                  fields: [
                    { name: 'showPhone', type: 'checkbox', defaultValue: true },
                    { name: 'showEmail', type: 'checkbox', defaultValue: true },
                    { name: 'showSocials', type: 'checkbox', defaultValue: true },
                  ],
                },
                link({ name: 'button', label: 'Button' }),
                { name: 'form', type: 'relationship', relationTo: 'forms' },
              ],
            },
          ],
        },
        {
          label: 'Columns',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'findUsTitle', type: 'text', defaultValue: 'Find us' },
                { name: 'mapLabel', type: 'text', defaultValue: 'View on a map' },
                { name: 'mapUrl', type: 'text' },
              ],
            },
            { name: 'address', type: 'textarea' },
            { name: 'paymentText', type: 'text', defaultValue: 'We accept the following payment methods' },
            { name: 'paymentIcons', type: 'upload', relationTo: 'media', hasMany: true },
            {
              name: 'menus',
              type: 'array',
              maxRows: 4,
              admin: { initCollapsed: true },
              fields: [{ name: 'title', type: 'text', required: true }, linkList('links', 'footer_menu_links')],
            },
            {
              name: 'documentsLink',
              type: 'group',
              label: 'Link under the last column',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text' },
                    { name: 'url', type: 'text' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Near me links',
          fields: [
            {
              name: 'nearMe',
              type: 'array',
              admin: { initCollapsed: true, description: 'Expandable groups of local links under the columns.' },
              fields: [{ name: 'title', type: 'text', required: true }, linkList('links', 'footer_near_links')],
            },
          ],
        },
        {
          label: 'Bottom',
          fields: [
            { name: 'accreditations', type: 'upload', relationTo: 'media', hasMany: true },
            { name: 'copyright', type: 'text', admin: { description: 'The current year is added in front automatically.' } },
            {
              type: 'row',
              fields: [
                { name: 'creditText', type: 'text', defaultValue: 'Website by' },
                { name: 'creditLabel', type: 'text' },
                { name: 'creditUrl', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
