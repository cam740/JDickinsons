import type { Block, Field } from 'payload'

import { eyebrow, icon, urlField } from '@/fields/common'
import { linkArray } from '@/fields/link'

/**
 * Layout blocks. Each one mirrors a section type of the original WordPress theme,
 * so editors build pages from the same pieces the old site used.
 */

const heading: Field = { name: 'heading', type: 'text' }
const content = (name = 'content', label?: string): Field => ({ name, label, type: 'richText' })
const image = (name = 'image', label?: string, description?: string): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  ...(description ? { admin: { description } } : {}),
})

const usps: Field = {
  name: 'usps',
  label: 'Ticks / USPs',
  type: 'array',
  admin: { initCollapsed: true },
  fields: [
    {
      type: 'row',
      fields: [icon(), { name: 'text', type: 'text', required: true }, urlField('url', 'Link (optional)')],
    },
  ],
}

export const HomeHero: Block = {
  slug: 'homeHero',
  interfaceName: 'HomeHeroBlock',
  labels: { singular: 'Home hero (slider)', plural: 'Home heroes' },
  fields: [
    {
      name: 'slides',
      type: 'array',
      minRows: 1,
      admin: { initCollapsed: true },
      fields: [
        image('image', 'Background image', 'Shown under a red tint.'),
        eyebrow,
        {
          type: 'row',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'highlight', type: 'text', admin: { description: 'Second line on a yellow highlight.' } },
          ],
        },
        { name: 'text', type: 'textarea' },
        usps,
        {
          name: 'showBookingForm',
          type: 'checkbox',
          label: 'Show the postcode / waste type booking form',
          defaultValue: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'showGoogleBadge', type: 'checkbox', label: 'Show "Highly rated on Google" badge', defaultValue: true },
        {
          name: 'size',
          type: 'select',
          defaultValue: 'large',
          options: [
            { label: 'Large', value: 'large' },
            { label: 'Compact', value: 'compact' },
          ],
        },
      ],
    },
  ],
}

export const PageHero: Block = {
  slug: 'pageHero',
  interfaceName: 'PageHeroBlock',
  labels: { singular: 'Page hero', plural: 'Page heroes' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'split',
          options: [
            { label: 'Dark with slanted image', value: 'split' },
            { label: 'Full background image', value: 'background' },
          ],
        },
        { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
        { name: 'showGoogleBadge', type: 'checkbox', label: 'Google badge', defaultValue: true },
      ],
    },
    { name: 'heading', type: 'text', required: true },
    content(),
    {
      ...usps,
      admin: {
        initCollapsed: true,
        description: 'With a background image these show large on the right (e.g. phone and email on Contact).',
      },
    } as Field,
    linkArray('links', 'Buttons', 2),
    image(),
    {
      type: 'row',
      fields: [
        {
          name: 'strip',
          label: 'Strip under the hero',
          type: 'select',
          defaultValue: 'none',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Request a callback form', value: 'callback' },
            { label: 'Postcode booking form', value: 'booking' },
          ],
        },
        { name: 'stripHeading', type: 'text' },
      ],
    },
    {
      name: 'stripForm',
      type: 'relationship',
      relationTo: 'forms',
      admin: {
        condition: (_, s) => s?.strip === 'callback',
        description: 'Defaults to the callback form in Site settings.',
      },
    },
  ],
}

export const StatsStrip: Block = {
  slug: 'statsStrip',
  interfaceName: 'StatsStripBlock',
  labels: { singular: 'Stats strip', plural: 'Stats strips' },
  fields: [
    heading,
    { name: 'text', type: 'textarea' },
    {
      name: 'stats',
      type: 'array',
      maxRows: 3,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'suffix', type: 'text' },
            { name: 'label', type: 'text' },
          ],
        },
      ],
    },
  ],
}

export const TextMedia: Block = {
  slug: 'textMedia',
  interfaceName: 'TextMediaBlock',
  labels: { singular: 'Text & image', plural: 'Text & image' },
  fields: [
    eyebrow,
    content(),
    linkArray('links', 'Buttons', 3),
    {
      type: 'row',
      fields: [
        {
          name: 'mediaType',
          type: 'select',
          defaultValue: 'hexagon',
          options: [
            { label: 'Hexagon image', value: 'hexagon' },
            { label: 'Plain image', value: 'image' },
            { label: 'YouTube video', value: 'video' },
            { label: 'None', value: 'none' },
          ],
        },
        {
          name: 'imagePosition',
          type: 'select',
          defaultValue: 'right',
          options: [
            { label: 'Right', value: 'right' },
            { label: 'Left', value: 'left' },
          ],
        },
        {
          name: 'width',
          type: 'select',
          defaultValue: 'container',
          options: [
            { label: 'Contained', value: 'container' },
            { label: 'Wide (image to the edge)', value: 'wide' },
          ],
        },
      ],
    },
    image(),
    { name: 'videoUrl', type: 'text', admin: { condition: (_, s) => s?.mediaType === 'video' } },
  ],
}

export const IconCards: Block = {
  slug: 'iconCards',
  interfaceName: 'IconCardsBlock',
  labels: { singular: 'Icon / stat cards', plural: 'Icon / stat cards' },
  fields: [
    heading,
    content('intro'),
    {
      name: 'cards',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            icon(),
            { name: 'statText', type: 'text', admin: { description: 'Shown in the circle instead of an icon, e.g. "Up to 0%".' } },
          ],
        },
        { name: 'title', type: 'text' },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
}

export const FeatureGrid: Block = {
  slug: 'featureGrid',
  interfaceName: 'FeatureGridBlock',
  labels: { singular: 'Why choose us (red)', plural: 'Why choose us (red)' },
  fields: [
    heading,
    content(),
    linkArray('links', 'Buttons', 2),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [icon(), { name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea' }],
    },
  ],
}

export const Faq: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'FAQ accordion', plural: 'FAQ accordions' },
  fields: [
    eyebrow,
    heading,
    content('intro'),
    linkArray('links', 'Buttons', 2),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText' },
      ],
    },
  ],
}

export const Areas: Block = {
  slug: 'areas',
  interfaceName: 'AreasBlock',
  labels: { singular: 'Areas we cover', plural: 'Areas we cover' },
  fields: [
    eyebrow,
    heading,
    content('intro'),
    linkArray('links', 'Buttons', 1),
    image('map', 'Map image'),
    {
      name: 'areas',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [{ name: 'name', type: 'text', required: true }, urlField()],
        },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
}

export const ProductCards: Block = {
  slug: 'productCards',
  interfaceName: 'ProductCardsBlock',
  labels: { singular: 'Product cards', plural: 'Product cards' },
  fields: [
    heading,
    content('intro'),
    {
      name: 'cards',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        image(),
        { name: 'title', type: 'text', required: true },
        content(),
        {
          type: 'row',
          fields: [{ name: 'buttonLabel', type: 'text' }, urlField()],
        },
      ],
    },
  ],
}

export const CtaPanel: Block = {
  slug: 'ctaPanel',
  interfaceName: 'CtaPanelBlock',
  labels: { singular: 'Image panel / CTA', plural: 'Image panels / CTAs' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'boxOverImage',
          options: [
            { label: 'Coloured box over a large image', value: 'boxOverImage' },
            { label: 'Red overlay on a rounded image', value: 'overlay' },
            { label: 'Image left, colour panel right', value: 'splitImage' },
            { label: 'Full width: text left, slanted image right', value: 'fullWidth' },
            { label: 'Image with slanted dark caption', value: 'skewed' },
          ],
        },
        {
          name: 'background',
          type: 'select',
          defaultValue: 'yellow',
          options: [
            { label: 'Yellow', value: 'yellow' },
            { label: 'Red', value: 'red' },
            { label: 'Dark', value: 'dark' },
          ],
        },
      ],
    },
    eyebrow,
    content(),
    linkArray('links', 'Buttons', 2),
    image(),
  ],
}

export const Reviews: Block = {
  slug: 'reviews',
  interfaceName: 'ReviewsBlock',
  labels: { singular: 'Reviews carousel', plural: 'Reviews carousels' },
  fields: [
    heading,
    { name: 'showTrustLogo', type: 'checkbox', label: 'Show "Highly rated" Google logo', defaultValue: true },
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
      admin: { description: 'Leave empty to show all reviews.' },
    },
  ],
}

export const ServicesCarousel: Block = {
  slug: 'servicesCarousel',
  interfaceName: 'ServicesCarouselBlock',
  labels: { singular: 'Services carousel', plural: 'Services carousels' },
  fields: [
    heading,
    { name: 'intro', type: 'textarea' },
    {
      name: 'cards',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        image('icon', 'Icon (SVG)'),
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        {
          type: 'row',
          fields: [{ name: 'linkLabel', type: 'text', defaultValue: 'Find out more' }, urlField()],
        },
      ],
    },
  ],
}

export const ProductTabs: Block = {
  slug: 'productTabs',
  interfaceName: 'ProductTabsBlock',
  labels: { singular: 'Tabbed carousel', plural: 'Tabbed carousels' },
  fields: [
    heading,
    {
      name: 'tabs',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'label', type: 'text', required: true },
        {
          name: 'items',
          type: 'array',
          admin: { initCollapsed: true },
          fields: [
            { name: 'label', type: 'text', admin: { description: 'Small grey label above the image.' } },
            image(),
            { name: 'title', type: 'text', required: true },
            {
              type: 'row',
              fields: [{ name: 'linkLabel', type: 'text' }, urlField()],
            },
          ],
        },
      ],
    },
  ],
}

export const LinkTiles: Block = {
  slug: 'linkTiles',
  interfaceName: 'LinkTilesBlock',
  labels: { singular: 'Link tiles', plural: 'Link tiles' },
  fields: [
    {
      name: 'tiles',
      type: 'array',
      maxRows: 4,
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true },
            urlField(),
            {
              name: 'colour',
              type: 'select',
              defaultValue: 'dark',
              options: [
                { label: 'Dark', value: 'dark' },
                { label: 'Red', value: 'red' },
              ],
            },
          ],
        },
        { name: 'text', type: 'textarea' },
        {
          type: 'row',
          fields: [image(), image('hoverImage', 'Image on hover')],
        },
      ],
    },
  ],
}

export const ContentCards: Block = {
  slug: 'contentCards',
  interfaceName: 'ContentCardsBlock',
  labels: { singular: 'Text cards (two columns)', plural: 'Text cards' },
  fields: [{ name: 'cards', type: 'array', admin: { initCollapsed: true }, fields: [content()] }],
}

export const Usps: Block = {
  slug: 'usps',
  interfaceName: 'UspsBlock',
  labels: { singular: 'Text & icon grid', plural: 'Text & icon grids' },
  fields: [
    heading,
    content(),
    linkArray('links', 'Buttons', 2),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [image(), { name: 'label', type: 'text', required: true }],
    },
  ],
}

export const ImageLinks: Block = {
  slug: 'imageLinks',
  interfaceName: 'ImageLinksBlock',
  labels: { singular: 'Image links', plural: 'Image links' },
  fields: [
    heading,
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        image(),
        { name: 'title', type: 'text', required: true },
        {
          type: 'row',
          fields: [{ name: 'linkLabel', type: 'text' }, urlField()],
        },
      ],
    },
  ],
}

export const LinkCards: Block = {
  slug: 'linkCards',
  interfaceName: 'LinkCardsBlock',
  labels: { singular: 'Link cards (icon)', plural: 'Link cards' },
  fields: [
    heading,
    {
      name: 'cards',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        icon(),
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        {
          type: 'row',
          fields: [{ name: 'linkLabel', type: 'text' }, urlField()],
        },
      ],
    },
  ],
}

export const FormSection: Block = {
  slug: 'formSection',
  interfaceName: 'FormSectionBlock',
  labels: { singular: 'Form', plural: 'Forms' },
  fields: [
    eyebrow,
    {
      type: 'row',
      fields: [heading, { name: 'anchor', type: 'text', admin: { description: 'Optional #anchor id, e.g. bin-hire-quote' } }],
    },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
  ],
}

export const ContactSplit: Block = {
  slug: 'contactSplit',
  interfaceName: 'ContactSplitBlock',
  labels: { singular: 'Map & contact form', plural: 'Map & contact forms' },
  fields: [
    heading,
    { name: 'text', type: 'textarea' },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    { name: 'mapEmbedUrl', type: 'text', admin: { description: 'Google Maps embed URL (…&output=embed).' } },
  ],
}

export const Timeline: Block = {
  slug: 'timeline',
  interfaceName: 'TimelineBlock',
  labels: { singular: 'Text & timeline', plural: 'Text & timelines' },
  fields: [
    content(),
    linkArray('links', 'Buttons', 2),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'year', type: 'text' },
          ],
        },
        { name: 'text', type: 'textarea' },
        image(),
      ],
    },
  ],
}

export const Video: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  labels: { singular: 'Video', plural: 'Videos' },
  fields: [heading, { name: 'url', label: 'YouTube URL', type: 'text', required: true }, image('poster', 'Poster image')],
}

export const AlternatingRows: Block = {
  slug: 'alternatingRows',
  interfaceName: 'AlternatingRowsBlock',
  labels: { singular: 'Alternating image rows', plural: 'Alternating image rows' },
  fields: [
    {
      name: 'rows',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            image(),
            image('logo', 'Small logo'),
            {
              name: 'imagePosition',
              type: 'select',
              defaultValue: 'left',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Right', value: 'right' },
              ],
            },
          ],
        },
        content(),
      ],
    },
  ],
}

export const Content: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [content(), linkArray('links', 'Buttons', 2)],
}

export const Downloads: Block = {
  slug: 'downloads',
  interfaceName: 'DownloadsBlock',
  labels: { singular: 'Document downloads', plural: 'Document downloads' },
  fields: [
    heading,
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'file', type: 'upload', relationTo: 'media', required: true },
          ],
        },
      ],
    },
  ],
}

export const Sitemap: Block = {
  slug: 'sitemap',
  interfaceName: 'SitemapBlock',
  labels: { singular: 'Sitemap (automatic)', plural: 'Sitemaps' },
  fields: [{ name: 'pagesHeading', type: 'text', defaultValue: 'Pages' }, { name: 'postsHeading', type: 'text', defaultValue: 'Posts' }],
}

export const VacancyList: Block = {
  slug: 'vacancyList',
  interfaceName: 'VacancyListBlock',
  labels: { singular: 'Vacancy list', plural: 'Vacancy lists' },
  fields: [
    heading,
    {
      type: 'row',
      fields: [
        { name: 'buttonLabel', type: 'text', defaultValue: 'Apply now' },
        { name: 'emptyText', type: 'text', defaultValue: 'There are no vacancies at the moment.' },
      ],
    },
  ],
}

export const BookingRequest: Block = {
  slug: 'bookingRequest',
  interfaceName: 'BookingRequestBlock',
  labels: { singular: 'Skip booking request', plural: 'Skip booking requests' },
  fields: [
    heading,
    { name: 'intro', type: 'textarea' },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
      admin: {
        description:
          'Contact/address fields of the request. The postcode, waste type, skip, permit and extras are added from the Products collection automatically.',
      },
    },
    {
      name: 'labels',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'postcode', type: 'text', defaultValue: 'Delivery postcode' },
            { name: 'wasteType', type: 'text', defaultValue: 'Waste type' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'skip', type: 'text', defaultValue: 'Choose your skip' },
            { name: 'permit', type: 'text', defaultValue: 'Will the skip go on the road? Add a council permit' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'extras', type: 'text', defaultValue: 'Anything extra to collect?' },
            { name: 'details', type: 'text', defaultValue: 'Your details' },
          ],
        },
        { name: 'priceNote', type: 'text', defaultValue: 'Prices include VAT, delivery and collection. We confirm the final price by phone.' },
        { name: 'noPermit', type: 'text', defaultValue: 'No permit needed (private land)' },
      ],
    },
  ],
}

export const layoutBlocks: Block[] = [
  HomeHero,
  PageHero,
  StatsStrip,
  TextMedia,
  IconCards,
  FeatureGrid,
  Faq,
  Areas,
  ProductCards,
  CtaPanel,
  Reviews,
  ServicesCarousel,
  ProductTabs,
  LinkTiles,
  ContentCards,
  Usps,
  ImageLinks,
  LinkCards,
  FormSection,
  ContactSplit,
  Timeline,
  Video,
  AlternatingRows,
  Content,
  Downloads,
  Sitemap,
  VacancyList,
  BookingRequest,
]
