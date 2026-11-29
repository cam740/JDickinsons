import {
  BlocksFeature,
  EXPERIMENTAL_TableFeature,
  FixedToolbarFeature,
  HeadingFeature,
  LinkFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import type { Block } from 'payload'

/** YouTube embed usable inside any rich text field. */
export const YouTubeEmbed: Block = {
  slug: 'youtube',
  interfaceName: 'YouTubeEmbedBlock',
  labels: { singular: 'YouTube video', plural: 'YouTube videos' },
  fields: [{ name: 'url', type: 'text', required: true }],
}

/** The editor used site-wide. Tables are needed for imported price tables. */
export const editor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((f) => f.key !== 'link' && f.key !== 'heading'),
    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
    LinkFeature({ enabledCollections: ['pages', 'posts'] }),
    FixedToolbarFeature(),
    EXPERIMENTAL_TableFeature(),
    BlocksFeature({ blocks: [YouTubeEmbed] }),
  ],
})
