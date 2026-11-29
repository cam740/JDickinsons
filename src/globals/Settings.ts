import type { GlobalConfig } from 'payload'

import { rowLabel } from '@/fields/rowLabel'
import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * Site-wide settings. Tabs are unnamed so field paths stay flat
 * (e.g. settings.phone, settings.flyout.heading).
 */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'siteName', type: 'text', defaultValue: 'J Dickinson & Sons' },
                { name: 'phone', type: 'text', defaultValue: '01204 696446' },
                { name: 'email', type: 'email', defaultValue: 'sales@jdickinson.co.uk' },
              ],
            },
            { name: 'address', type: 'textarea' },
            { name: 'mapUrl', type: 'text' },
            { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Header logo.' } },
            {
              name: 'socials',
              type: 'array',
              admin: { components: { RowLabel: rowLabel } },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['facebook', 'x', 'linkedin', 'instagram', 'youtube', 'tiktok'].map((v) => ({ label: v, value: v })),
                    },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'titleSuffix',
              type: 'text',
              defaultValue: ' | J Dickinson & Sons',
              admin: { description: 'Added to page titles that have no SEO title of their own.' },
            },
            {
              name: 'defaultMetaDescription',
              type: 'textarea',
              defaultValue:
                'Skip hire, commercial bin collections and waste management across Bolton, Greater Manchester and Lancashire. Family run since 1939.',
            },
            { name: 'defaultMetaImage', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Forms & booking',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'callbackForm', type: 'relationship', relationTo: 'forms', admin: { description: '"Request a callback" strip under page heroes.' } },
                { name: 'enquiryForm', type: 'relationship', relationTo: 'forms', admin: { description: 'Default enquiry form.' } },
              ],
            },
            {
              name: 'postcodeForm',
              type: 'group',
              label: 'Postcode booking form (heroes)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'postcodeLabel', type: 'text', defaultValue: 'Delivery Postcode:*' },
                    { name: 'postcodePlaceholder', type: 'text', defaultValue: 'Postcode' },
                    { name: 'error', type: 'text', defaultValue: 'Please enter a valid UK postcode' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'wasteTypeLabel', type: 'text', defaultValue: 'Waste Type*' },
                    { name: 'wasteTypePlaceholder', type: 'text', defaultValue: 'Choose waste type' },
                    { name: 'buttonLabel', type: 'text', defaultValue: 'Get a price' },
                  ],
                },
                {
                  name: 'wasteTypes',
                  type: 'array',
                  defaultValue: [{ label: 'General Waste' }, { label: 'Green Waste' }, { label: 'Inert Waste' }],
                  fields: [{ name: 'label', type: 'text', required: true }],
                },
                {
                  name: 'bookingPage',
                  type: 'text',
                  defaultValue: '/checkout',
                  admin: { description: 'Page with the "Skip booking request" block. The postcode and waste type are passed along.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Floating extras',
          fields: [
            {
              name: 'sideLink',
              type: 'group',
              label: 'Side tab (right edge, appears on scroll)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'enabled', type: 'checkbox', defaultValue: true },
                    { name: 'label', type: 'text' },
                    { name: 'url', type: 'text' },
                  ],
                },
              ],
            },
            {
              name: 'footerBanner',
              type: 'group',
              label: 'Yellow bottom banner (appears on scroll)',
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
              name: 'flyout',
              type: 'group',
              label: 'Chat button panel',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: true },
                { name: 'heading', type: 'text', defaultValue: 'What service do you require?' },
                {
                  name: 'links',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        { name: 'url', type: 'text', required: true },
                        { name: 'icon', type: 'upload', relationTo: 'media' },
                      ],
                    },
                  ],
                },
                { name: 'formHeading', type: 'text' },
                { name: 'form', type: 'relationship', relationTo: 'forms' },
                {
                  type: 'row',
                  fields: [
                    { name: 'emailLabel', type: 'text', defaultValue: 'Send us an email' },
                    { name: 'phoneLabel', type: 'text', defaultValue: 'Give us a call' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Text & labels',
          description: 'Wording used by site-wide components.',
          fields: [
            {
              name: 'blog',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'indexHeading', type: 'text', defaultValue: 'Blog' },
                    { name: 'readingTimeLabel', type: 'text', defaultValue: 'Estimated reading time:' },
                    { name: 'olderLabel', type: 'text', defaultValue: '« Previous Posts' },
                    { name: 'newerLabel', type: 'text', defaultValue: 'Next Posts »' },
                  ],
                },
                {
                  name: 'indexDescription',
                  type: 'textarea',
                  defaultValue: 'Skip hire, recycling and waste management news and advice from J Dickinson & Sons.',
                },
              ],
            },
            {
              name: 'googleBadge',
              type: 'group',
              label: 'Google badge (round sticker on heroes)',
              fields: [{ name: 'url', type: 'text', admin: { description: 'Optional link, e.g. your Google reviews page.' } }],
            },
            {
              name: 'search',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'placeholder', type: 'text', defaultValue: 'Search the website…' },
                    { name: 'heading', type: 'text', defaultValue: 'Search results' },
                    { name: 'noResults', type: 'text', defaultValue: 'Sorry, nothing matched your search.' },
                  ],
                },
              ],
            },
            {
              name: 'notFound',
              type: 'group',
              label: 'Page not found (404)',
              fields: [
                { name: 'heading', type: 'text', defaultValue: 'Sorry, we couldn’t find that page' },
                { name: 'text', type: 'textarea', defaultValue: 'The page may have moved. Try our homepage or search the site.' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
