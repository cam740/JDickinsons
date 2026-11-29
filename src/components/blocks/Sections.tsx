import { Buttons, SmartLink } from '@/components/CMSLink'
import { ArrowRight, ArrowUpRight, Download, Icon, MapPin } from '@/components/Icons'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { cn, media, mediaUrl, youtubeId } from '@/lib/utils'

import { Accordion } from './Accordion'
import { VideoEmbed } from './VideoEmbed'
import type { BlockOf } from './types'

/** Hexagon-cropped image with the dark and red offset hexagons behind it. */
export function HexImage({ resource, className }: { resource: unknown; className?: string }) {
  const m = media(resource)
  if (!m?.url) return null
  const src = mediaUrl(m.sizes?.card?.url || m.url)
  return (
    <svg viewBox="0 0 670.594 754.467" className={cn('h-auto w-full', className)} role="img" aria-label={m.alt || ''}>
      <clipPath id={`hex-${m.id}`}>
        <path d="M11.409,254.974V602.906L312.733,776.868,614.049,602.906V254.974L312.733,81.018Z" transform="translate(23.438 -81.018)" />
      </clipPath>
      <path d="M353.992,0,52.675,173.963V521.888L353.992,695.85,655.3,521.888V173.963Z" fill="#b72026" transform="translate(15.294 58.618)" />
      <path d="M0,130.927V319.18l163.031,94.13,163.031-94.13V130.927L163.031,36.8Z" fill="#23282d" transform="translate(0 21.071)" />
      <image href={src} x="23" y="0" width="626" height="696" preserveAspectRatio="xMidYMid slice" clipPath={`url(#hex-${m.id})`} />
    </svg>
  )
}

export function Eyebrow({ text }: { text?: string | null }) {
  return text ? <p className="eyebrow">{text}</p> : null
}

export function TextMedia({ block }: { block: BlockOf<'textMedia'> }) {
  const hasMedia = block.mediaType !== 'none' && (block.image || block.videoUrl)
  const left = block.imagePosition === 'left'
  const wide = block.width === 'wide'
  const text = (
    <div className={cn(hasMedia ? 'lg:w-7/12' : 'w-full', hasMedia && (left ? 'lg:order-last lg:pl-20' : 'lg:pr-20'), wide && 'px-6')}>
      <div className={cn(wide && hasMedia && 'xl:max-w-[768px]', wide && left && 'lg:mr-auto', wide && !left && 'lg:ml-auto')}>
        <Eyebrow text={block.eyebrow} />
        <RichText data={block.content} />
        <Buttons links={block.links} className="mt-6" />
      </div>
    </div>
  )
  const mediaEl = hasMedia ? (
    <div className="relative mt-8 lg:mt-0 lg:w-5/12">
      {block.mediaType === 'hexagon' ? (
        <HexImage resource={block.image} />
      ) : block.mediaType === 'video' && youtubeId(block.videoUrl) ? (
        <VideoEmbed url={block.videoUrl!} poster={block.image} />
      ) : (
        <Media resource={block.image} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full" />
      )}
    </div>
  ) : null
  return (
    <section className="section">
      <div className={cn('lg:flex lg:items-center', !wide && 'container')}>
        {text}
        {mediaEl}
      </div>
    </section>
  )
}

export function IconCards({ block }: { block: BlockOf<'iconCards'> }) {
  return (
    <section className="container section">
      {block.heading || block.intro ? (
        <div className="mb-6 text-center xl:mb-12">
          {block.heading ? <h2>{block.heading}</h2> : null}
          <RichText data={block.intro} />
        </div>
      ) : null}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {(block.cards || []).map((c, i) => {
          const [lead, ...rest] = (c.statText || '').split(' ')
          const statTail = rest.join(' ')
          return (
            <div key={c.id || i} className="flex flex-col items-center bg-tertiary/5 p-8 sm:flex-row xl:p-10">
              <div className="mb-4 flex h-[120px] w-[120px] flex-none items-center justify-center rounded-full border border-dashed border-tertiary text-primary sm:mb-0">
                {c.icon ? (
                  <Icon name={c.icon} className="h-10 w-10" />
                ) : c.statText ? (
                  <p className="mb-0 text-center text-3xl font-bold leading-tight">
                    {statTail ? (
                      <>
                        {lead} {rest.length > 1 ? rest.slice(0, -1).join(' ') : ''}
                        <br />
                        {rest[rest.length - 1]}
                      </>
                    ) : (
                      c.statText
                    )}
                  </p>
                ) : null}
              </div>
              <div className="text-center sm:ml-6 sm:text-left">
                {c.title ? <p className="mb-1 text-xl font-bold text-primary">{c.title}</p> : null}
                {c.text ? <p className="mb-0 text-sm">{c.text}</p> : null}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function FeatureGrid({ block }: { block: BlockOf<'featureGrid'> }) {
  const items = block.items || []
  return (
    <section className="on-red section bg-primary py-16 text-white xl:py-20">
      <div className="container xl:flex xl:items-center xl:justify-between">
        <div className="xl:mr-20 xl:w-1/4">
          {block.heading ? <h2>{block.heading}</h2> : null}
          <RichText data={block.content} />
          <Buttons links={block.links} className="mt-6" />
        </div>
        <div className="grid xl:w-7/12 xl:grid-cols-2">
          {items.map((it, i) => (
            <div
              key={it.id || i}
              className={cn(
                'border-dashed border-white py-8 text-center xl:text-left',
                i % 2 === 0 ? 'xl:border-r xl:pr-10' : 'xl:pl-10',
                i < items.length - (items.length % 2 === 0 ? 2 : 1) ? 'border-b' : 'border-b xl:border-b-0',
              )}
            >
              {it.icon ? (
                <div className="inline-block rounded-full border border-dashed border-white">
                  <span className="inline-flex h-[75px] w-[75px] items-center justify-center p-5">
                    <Icon name={it.icon} className="h-full w-full text-white" />
                  </span>
                </div>
              ) : null}
              <p className="mb-2 mt-3 text-2xl font-bold">{it.title}</p>
              {it.text ? <p className="mb-0">{it.text}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq({ block }: { block: BlockOf<'faq'> }) {
  return (
    <section className="section">
      <div className="container lg:flex">
        <div className="lg:w-5/12 lg:pr-20">
          <Eyebrow text={block.eyebrow} />
          {block.heading ? <h2>{block.heading}</h2> : null}
          <RichText data={block.intro} />
          <Buttons links={block.links} className="mt-6" />
        </div>
        <div className="mt-8 lg:mt-0 lg:w-7/12">
          <Accordion
            items={(block.items || []).map((it) => ({
              id: it.id || it.question,
              title: it.question,
              content: <RichText data={it.answer} />,
            }))}
          />
        </div>
      </div>
    </section>
  )
}

export function Areas({ block }: { block: BlockOf<'areas'> }) {
  return (
    <section className="section bg-tertiary/5 py-16 xl:py-20">
      <div className="container">
        <div className="xl:flex xl:items-center xl:justify-between">
          <div className="lg:w-2/3">
            <Eyebrow text={block.eyebrow} />
            {block.heading ? <h2>{block.heading}</h2> : null}
            <RichText data={block.intro} />
          </div>
          <Buttons links={block.links} className="mt-6 xl:mt-0" />
        </div>
        <div className="mt-6 xl:flex xl:items-start">
          <div className="px-20 py-10 text-center lg:p-10 xl:mr-20 xl:w-3/12">
            {block.map ? <Media resource={block.map} className="inline-block h-auto w-full md:max-w-[200px] lg:max-w-none" /> : null}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:w-9/12 xl:grid-cols-3 xl:gap-4">
            {(block.areas || []).map((a, i) => (
              <div key={a.id || i} className="bg-white p-4 transition-all duration-300 lg:hover:-translate-y-2 lg:hover:shadow-xl">
                <SmartLink href={a.url} className="block">
                  <p className="mb-0 flex items-start gap-1 text-2xl font-bold">
                    <MapPin className="mt-2 h-5 w-5 flex-none text-primary" />
                    <span>{a.name}</span>
                  </p>
                  {a.text ? <p className="mb-2 mt-2 text-sm">{a.text}</p> : null}
                </SmartLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProductCards({ block }: { block: BlockOf<'productCards'> }) {
  return (
    <section className="section">
      <div className="container">
        {block.heading || block.intro ? (
          <div className="mb-10 text-center">
            {block.heading ? <h2>{block.heading}</h2> : null}
            <RichText data={block.intro} />
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {(block.cards || []).map((c, i) => (
            <div
              key={c.id || i}
              className="group bg-tertiary/5 p-8 transition-all duration-300 lg:hover:-translate-y-2 lg:hover:bg-primary lg:hover:text-white lg:hover:shadow-xl xl:p-10"
            >
              <SmartLink href={c.url} className="block">
                {c.image ? <Media resource={c.image} sizes="400px" className="mb-4 h-auto w-full object-cover" /> : null}
                <h3>{c.title}</h3>
                <RichText data={c.content} className="group-hover:[--bullet-colour:#fff]" />
                {c.buttonLabel ? (
                  <span className="button button--yellow mt-6 group-hover:!border-white group-hover:!bg-transparent group-hover:!text-white">
                    <span>{c.buttonLabel}</span>
                    <ArrowUpRight />
                  </span>
                ) : null}
              </SmartLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const panelBg = { yellow: 'bg-secondary text-tertiary on-yellow', red: 'bg-primary text-white on-red', dark: 'bg-tertiary text-white on-dark' }

export function CtaPanel({ block }: { block: BlockOf<'ctaPanel'> }) {
  const bg = panelBg[block.background || 'yellow']
  const body = (
    <>
      <Eyebrow text={block.eyebrow} />
      <RichText data={block.content} />
      <Buttons links={block.links} className="mt-6" />
    </>
  )
  switch (block.style) {
    case 'overlay':
      return (
        <section className="on-red section container">
          <div className="relative overflow-hidden rounded-xl py-20">
            {block.image ? <Media resource={block.image} fill sizes="100vw" className="object-cover" /> : null}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/80" />
            <div className="relative z-10 px-6 text-white lg:w-1/2 lg:p-16">{body}</div>
          </div>
        </section>
      )
    case 'splitImage':
      return (
        <section className="section relative text-white lg:py-20">
          <div className={cn('absolute right-0 top-0 hidden h-full w-[65%] lg:block', bg)} />
          <div className="container relative z-10 lg:flex">
            <div className="relative flex items-center lg:w-1/2 lg:pr-20">
              {block.image ? <Media resource={block.image} sizes="50vw" className="h-auto w-full object-cover lg:h-[550px]" /> : null}
            </div>
            <div className={cn('flex items-center p-8 lg:w-1/2 lg:bg-transparent', bg)}>
              <div>{body}</div>
            </div>
          </div>
        </section>
      )
    case 'fullWidth':
      return (
        <section className={cn('section relative', bg)}>
          <div className="xl:flex">
            <div className="px-6 py-12 sm:px-10 lg:px-16 xl:flex xl:w-6/12 xl:items-center xl:justify-end xl:px-20 xl:py-20">
              <div className="w-full xl:max-w-[768px]">{body}</div>
            </div>
            <div className="relative min-h-[300px] xl:w-6/12">
              {block.image ? <Media resource={block.image} fill sizes="50vw" className="skewed-edge--left object-cover" /> : null}
            </div>
          </div>
        </section>
      )
    case 'skewed':
      return (
        <section className="section container lg:flex lg:min-h-[550px]">
          <div className="relative w-full items-end overflow-visible lg:flex">
            {block.image ? (
              <div className="relative h-[250px] w-full lg:absolute lg:inset-0 lg:h-full">
                <Media resource={block.image} fill sizes="100vw" className="object-cover" />
              </div>
            ) : null}
            <div className="relative z-10">
              <div className="skewed on-dark bg-tertiary px-6 py-10 text-white lg:p-12">{body}</div>
            </div>
          </div>
        </section>
      )
    case 'boxOverImage':
    default:
      return (
        <section className="section relative lg:py-32">
          <div className="container relative z-10 !px-0">
            <div className={cn('overflow-hidden px-6 py-20 lg:w-7/12 lg:p-16', bg)}>{body}</div>
          </div>
          {block.image ? (
            <div className="relative h-[300px] lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[70%] 2xl:w-[75%]">
              <Media resource={block.image} fill sizes="75vw" className="object-cover" />
            </div>
          ) : null}
        </section>
      )
  }
}

export function LinkTiles({ block }: { block: BlockOf<'linkTiles'> }) {
  return (
    <section className="section">
      <div className="container">
        <div className="w-full xl:flex">
          {(block.tiles || []).map((t, i) => {
            const red = t.colour === 'red'
            return (
              <div key={t.id || i} className={cn('group relative overflow-hidden text-white xl:aspect-square xl:flex-1', red ? 'bg-primary' : 'bg-tertiary')}>
                <SmartLink href={t.url} className="relative block min-h-[200px] xl:h-full">
                  {t.image ? (
                    <>
                      <Media resource={t.image} fill sizes="(min-width: 1280px) 33vw, 100vw" className="object-cover transition-opacity duration-500" />
                      {t.hoverImage ? (
                        <Media resource={t.hoverImage} fill sizes="(min-width: 1280px) 33vw, 100vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      ) : null}
                      <div className="absolute inset-0 bg-black/50" />
                    </>
                  ) : null}
                  <ArrowUpRight className="absolute right-6 top-6 z-10 h-6 w-6" />
                  <div className="relative z-10 p-8 xl:absolute xl:bottom-10 xl:left-10 xl:p-0 xl:pr-10">
                    <h3 className="text-white">{t.title}</h3>
                    {t.text ? <p className="mb-0 text-sm">{t.text}</p> : null}
                  </div>
                </SmartLink>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContentCards({ block }: { block: BlockOf<'contentCards'> }) {
  return (
    <section className="section bg-tertiary/5 py-16 md:py-20 xl:py-32">
      <div className="container">
        <div className="md:columns-2 md:gap-4">
          {(block.cards || []).map((c, i) => (
            <div key={c.id || i} className="mb-6 break-inside-avoid bg-white p-6 lg:mb-4 lg:p-8 xl:p-16 xl:pb-10">
              <RichText data={c.content} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Usps({ block }: { block: BlockOf<'usps'> }) {
  return (
    <section className="container section lg:flex">
      <div className="mb-10 lg:mb-0 lg:w-5/12 lg:pr-20">
        {block.heading ? <h2>{block.heading}</h2> : null}
        <RichText data={block.content} />
        <Buttons links={block.links} className="mt-6" />
      </div>
      <div className="lg:w-7/12">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {(block.items || []).map((it, i) => (
            <li key={it.id || i} className="flex items-start justify-center border-2 border-dashed border-tertiary/60 px-6 py-12 text-center">
              <div>
                {it.image ? <Media resource={it.image} className="mb-6 inline-block h-[80px] w-auto" /> : null}
                <p className="mb-0 font-semibold text-tertiary">{it.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ImageLinks({ block }: { block: BlockOf<'imageLinks'> }) {
  return (
    <section className="section">
      <div className="container">
        {block.heading ? <h2 className="mb-8">{block.heading}</h2> : null}
        <div className="grid gap-6 lg:grid-cols-3">
          {(block.items || []).map((it, i) => (
            <SmartLink key={it.id || i} href={it.url} className="group mb-4 block w-full">
              <div className="relative mb-4 w-full overflow-hidden pb-[56.25%]">
                {it.image ? <Media resource={it.image} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /> : null}
              </div>
              <h3 className="mb-4">{it.title}</h3>
              {it.linkLabel ? (
                <span className="tertiary-link">
                  <span>{it.linkLabel}</span>
                  <ArrowRight className="h-6 w-6" />
                </span>
              ) : null}
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LinkCards({ block }: { block: BlockOf<'linkCards'> }) {
  return (
    <section className="section">
      <div className="container">
        {block.heading ? <h2 className="mb-8 text-center">{block.heading}</h2> : null}
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {(block.cards || []).map((c, i) => (
            <li key={c.id || i} className="border border-black/10 p-8 text-center">
              {c.icon ? <Icon name={c.icon} className="inline-block h-[75px] w-[75px] text-primary" /> : null}
              <p className="mb-1 mt-2 text-2xl font-bold">{c.title}</p>
              {c.text ? <p className="mb-4">{c.text}</p> : null}
              {c.url ? (
                <SmartLink href={c.url} className="button button--yellow whitespace-normal">
                  <span>{c.linkLabel || 'Read more'}</span>
                  <ArrowUpRight />
                </SmartLink>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Timeline({ block }: { block: BlockOf<'timeline'> }) {
  return (
    <section className="section">
      <div className="container xl:flex">
        <div className="xl:w-7/12">
          <RichText data={block.content} />
          <Buttons links={block.links} className="mt-6" />
        </div>
        <div className="py-10 xl:ml-[100px] xl:w-5/12 xl:p-0">
          <div className="relative">
            <div className="absolute top-0 h-full border border-dashed border-tertiary" />
            <ul>
              {(block.items || []).map((it, i) => (
                <li key={it.id || i} className="mb-8">
                  <div className="flex items-center">
                    <div className="z-10 -ml-[9px] h-5 w-5 flex-none rounded-full border-2 border-tertiary bg-white">
                      <div className="ml-4 mt-[7px] h-[2px] w-8 bg-tertiary" />
                    </div>
                    <div className="z-10 ml-8 flex-1 rounded-lg bg-tertiary p-6 text-white lg:px-10 lg:py-8">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-white">{it.title}</h3>
                          {it.year ? <span className="inline-block bg-secondary px-2 text-sm font-bold text-tertiary">{it.year}</span> : null}
                        </div>
                        {it.image ? (
                          <div className="relative h-[85px] w-[85px] flex-none overflow-hidden rounded-full">
                            <Media resource={it.image} fill sizes="85px" className="object-cover" />
                          </div>
                        ) : null}
                      </div>
                      {it.text ? <p className="mb-0 mt-4 border-t border-dashed border-white/70 pt-4 text-sm">{it.text}</p> : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Video({ block }: { block: BlockOf<'video'> }) {
  return (
    <section className="container-md section">
      <div className="text-center lg:mx-auto lg:w-9/12">
        {block.heading ? <h2>{block.heading}</h2> : null}
        <div className="mt-6 lg:mt-10">
          <VideoEmbed url={block.url} poster={block.poster} />
        </div>
      </div>
    </section>
  )
}

export function AlternatingRows({ block }: { block: BlockOf<'alternatingRows'> }) {
  return (
    <section className="section bg-tertiary/5 py-10 md:py-20 xl:py-32">
      <div className="container-md">
        {(block.rows || []).map((r, i) => {
          const left = r.imagePosition !== 'right'
          return (
            <article key={r.id || i} className={cn('mb-6 flex bg-white xl:mb-10', !left && 'flex-row-reverse')}>
              <div className="relative hidden bg-tertiary/5 lg:block lg:w-1/3">
                <div className={cn('absolute top-0 h-full w-1/2 bg-white', left ? 'right-0' : 'left-0')} />
                {r.image ? (
                  <Media resource={r.image} fill sizes="400px" className={cn('z-10 object-cover', left ? 'clipped-chevron--right' : 'clipped-chevron--left')} />
                ) : null}
              </div>
              <div className="flex items-center p-8 lg:w-2/3 lg:p-20">
                <div>
                  {r.logo ? <Media resource={r.logo} className="mb-4 h-auto w-[100px]" /> : null}
                  <RichText data={r.content} />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function Content({ block }: { block: BlockOf<'content'> }) {
  return (
    <section className="section">
      <div className="container-sm">
        <RichText data={block.content} />
        <Buttons links={block.links} className="mt-6" />
      </div>
    </section>
  )
}

export function Downloads({ block }: { block: BlockOf<'downloads'> }) {
  return (
    <section className="section">
      <div className="container-sm">
        {block.heading ? <h2>{block.heading}</h2> : null}
        <ul className="space-y-3">
          {(block.items || []).map((it, i) => {
            const m = media(it.file)
            if (!m?.url) return null
            return (
              <li key={it.id || i}>
                <a
                  href={mediaUrl(m.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 border border-dashed border-tertiary/40 p-6 font-semibold underline transition-colors hover:text-primary lg:text-lg"
                >
                  <span>{it.label}</span>
                  <Download className="h-8 w-8 flex-none text-primary" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
