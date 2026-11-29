import type { Field } from 'payload'

import icons from '@/lib/icons.json'

export const eyebrow: Field = {
  name: 'eyebrow',
  type: 'text',
  admin: { description: 'Small uppercase line above the heading (with the red square).' },
}

const iconOptions = Object.keys(icons).map((value) => ({
  label: value.replace(/^ion-(ios|md|logo)-/, '').replace(/-/g, ' '),
  value,
}))

/** Icon picker: the Font Awesome / Ionicons set the old theme used. */
export const icon = (name = 'icon', label = 'Icon'): Field => ({
  name,
  label,
  type: 'select',
  options: iconOptions,
  admin: { isClearable: true },
})

/** Plain link (label + URL) for cards and menus. */
export const urlField = (name = 'url', label = 'Link URL'): Field => ({
  name,
  label,
  type: 'text',
  admin: { description: 'A page path such as /skip-hire, a full URL, tel: or mailto:.' },
})
