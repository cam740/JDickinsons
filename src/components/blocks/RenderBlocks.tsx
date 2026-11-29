import { BookingRequest, ContactSplit, FormSection, ProductTabs, Reviews, ServicesCarousel, Sitemap, VacancyList } from './Dynamic'
import { HomeHero, PageHero, StatsStrip } from './Heroes'
import {
  AlternatingRows,
  Areas,
  Content,
  ContentCards,
  CtaPanel,
  Downloads,
  Faq,
  FeatureGrid,
  IconCards,
  ImageLinks,
  LinkCards,
  LinkTiles,
  ProductCards,
  TextMedia,
  Timeline,
  Usps,
  Video,
} from './Sections'
import type { Crumb, LayoutBlock } from './types'

export function RenderBlocks({ blocks, crumbs }: { blocks?: LayoutBlock[] | null; crumbs?: Crumb[] }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id || `${block.blockType}-${i}`
        switch (block.blockType) {
          case 'homeHero':
            return <HomeHero key={key} block={block} />
          case 'pageHero':
            return <PageHero key={key} block={block} crumbs={crumbs} />
          case 'statsStrip':
            return <StatsStrip key={key} block={block} />
          case 'textMedia':
            return <TextMedia key={key} block={block} />
          case 'iconCards':
            return <IconCards key={key} block={block} />
          case 'featureGrid':
            return <FeatureGrid key={key} block={block} />
          case 'faq':
            return <Faq key={key} block={block} />
          case 'areas':
            return <Areas key={key} block={block} />
          case 'productCards':
            return <ProductCards key={key} block={block} />
          case 'ctaPanel':
            return <CtaPanel key={key} block={block} />
          case 'reviews':
            return <Reviews key={key} block={block} />
          case 'servicesCarousel':
            return <ServicesCarousel key={key} block={block} />
          case 'productTabs':
            return <ProductTabs key={key} block={block} />
          case 'linkTiles':
            return <LinkTiles key={key} block={block} />
          case 'contentCards':
            return <ContentCards key={key} block={block} />
          case 'usps':
            return <Usps key={key} block={block} />
          case 'imageLinks':
            return <ImageLinks key={key} block={block} />
          case 'linkCards':
            return <LinkCards key={key} block={block} />
          case 'formSection':
            return <FormSection key={key} block={block} />
          case 'contactSplit':
            return <ContactSplit key={key} block={block} />
          case 'timeline':
            return <Timeline key={key} block={block} />
          case 'video':
            return <Video key={key} block={block} />
          case 'alternatingRows':
            return <AlternatingRows key={key} block={block} />
          case 'content':
            return <Content key={key} block={block} />
          case 'downloads':
            return <Downloads key={key} block={block} />
          case 'sitemap':
            return <Sitemap key={key} block={block} />
          case 'vacancyList':
            return <VacancyList key={key} block={block} />
          case 'bookingRequest':
            return <BookingRequest key={key} block={block} />
          default:
            return null
        }
      })}
    </>
  )
}
