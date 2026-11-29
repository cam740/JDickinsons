import type { Field, GroupField } from 'payload'

type LinkOptions = {
  name?: string
  label?: string
  required?: boolean
  withLabel?: boolean
  withAppearance?: boolean
}

/**
 * A reusable link field: either an internal reference (page/post) or a custom URL
 * (which also covers tel:, mailto: and #anchors).
 */
export const link = ({
  name = 'link',
  label,
  required = false,
  withLabel = true,
  withAppearance = false,
}: LinkOptions = {}): GroupField => {
  const fields: Field[] = [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'custom',
          options: [
            { label: 'Internal link', value: 'reference' },
            { label: 'Custom URL', value: 'custom' },
          ],
          admin: { layout: 'horizontal', width: '50%' },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in new tab',
          admin: { width: '50%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'reference',
          type: 'relationship',
          relationTo: ['pages', 'posts'],
          required,
          maxDepth: 1,
          admin: { condition: (_, s) => s?.type === 'reference', width: '50%' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required,
          admin: { condition: (_, s) => s?.type !== 'reference', width: '50%' },
        },
        ...(withLabel
          ? ([{ name: 'label', type: 'text', required, admin: { width: '50%' } }] as Field[])
          : []),
      ],
    },
  ]

  if (withAppearance) {
    fields.push({
      name: 'appearance',
      type: 'select',
      defaultValue: 'yellow',
      options: [
        { label: 'Yellow', value: 'yellow' },
        { label: 'Red', value: 'red' },
        { label: 'White', value: 'white' },
      ],
    })
  }

  return {
    name,
    label,
    type: 'group',
    admin: { hideGutter: true },
    fields,
  }
}

export const linkArray = (name = 'links', label = 'Buttons', maxRows = 3): Field => ({
  name,
  label,
  type: 'array',
  maxRows,
  fields: [link({ name: 'link', withAppearance: true })],
  admin: { initCollapsed: true },
})
