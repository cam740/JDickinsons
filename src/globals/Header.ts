import type { Field, GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidate'

const navLink = (): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'url', type: 'text', admin: { description: 'Leave empty for a non-clickable heading.' } },
    ],
  },
]

/**
 * Main menu: top-level items -> columns -> links -> sub-links, matching the depth
 * of the old WordPress menu. "Mega menu" items open the full-width white panel,
 * the others a red drop-down.
 */
export const Header: GlobalConfig = {
  slug: 'header',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'topBar',
      type: 'group',
      label: 'Yellow announcement bar',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'enabled', type: 'checkbox', defaultValue: true },
            { name: 'text', type: 'text' },
            { name: 'url', type: 'text' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'trustText', type: 'text', defaultValue: 'Highly rated by our clients' },
        { name: 'trustLogo', type: 'upload', relationTo: 'media', admin: { description: 'Google reviews logo' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'hoursLabel', type: 'text', defaultValue: 'Office Hours:' },
        { name: 'hours', type: 'text' },
        { name: 'callLabel', type: 'text', defaultValue: 'Call us on', admin: { description: 'The number comes from Site settings.' } },
      ],
    },
    link({ name: 'bookButton', label: 'Header button' }),
    {
      type: 'row',
      fields: [
        { name: 'loginUrl', type: 'text', label: 'Customer login URL' },
        { name: 'showSearch', type: 'checkbox', defaultValue: true },
      ],
    },
    {
      name: 'navItems',
      type: 'array',
      labels: { singular: 'Menu item', plural: 'Menu items' },
      admin: { initCollapsed: true },
      fields: [
        ...navLink(),
        { name: 'mega', type: 'checkbox', label: 'Mega menu (full-width panel)', defaultValue: false },
        {
          name: 'children',
          type: 'array',
          admin: { initCollapsed: true },
          fields: [
            ...navLink(),
            {
              name: 'links',
              type: 'array',
              admin: { initCollapsed: true },
              fields: [
                ...navLink(),
                {
                  name: 'sublinks',
                  type: 'array',
                  admin: { initCollapsed: true },
                  fields: navLink(),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
