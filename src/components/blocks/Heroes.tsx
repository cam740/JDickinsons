import Link from 'next/link'

import { Carousel } from '@/components/Carousel'
import { Buttons } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { Icon } from '@/components/Icons'
import { Media } from '@/components/Media'
import { PostcodeForm } from '@/components/PostcodeForm'
import { RichText } from '@/components/RichText'
import { getGlobals } from '@/lib/payload'
import { cn, localiseUrl, media, mediaUrl } from '@/lib/utils'
import type { Form } from '@/payload-types'

import type { BlockOf, Crumb } from './types'

export function Breadcrumbs({ crumbs, className }: { crumbs?: Crumb[]; className?: string }) {
  if (!crumbs?.length) return null
  return (
    <p className={cn('breadcrumbs', className)}>
      <Link href="/" className="hover:underline">
        Home
      </Link>
      {crumbs.map((c, i) => (
        <span key={c.url}>
          {' » '}
          {i === crumbs.length - 1 ? (
            <span aria-current="page">{c.label}</span>
          ) : (
            <Link href={c.url} className="hover:underline">
              {c.label}
            </Link>
          )}
        </span>
      ))}
    </p>
  )
}

export async function GoogleBadge({ className }: { className?: string }) {
  const { settings } = await getGlobals()
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src="/theme/google-badge.svg" alt="Highly rated by our clients on Google" width={185} height={185} className="h-full w-full" />
  return (
    <div className={cn('absolute z-40 hidden h-36 w-36 rotate-6 xl:block', className)}>
      {settings.googleBadge?.url ? (
        <a href={settings.googleBadge.url} target="_blank" rel="noopener noreferrer">
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  )
}

type Usp = { id?: string | null; icon?: string | null; text: string; url?: string | null }

function UspList({ usps, size = 'md', className }: { usps?: Usp[] | null; size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  if (!usps?.length) return null
  const text = { sm: 'text-sm font-semibold', md: 'text-base font-bold', lg: 'text-lg font-bold xl:text-xl', xl: 'text-xl font-bold xl:text-3xl' }[size]
  const icon = { sm: 'h-[18px] w-[18px]', md: 'h-[25px] w-[25px]', lg: 'h-[25px] w-[25px]', xl: 'h-[35px] w-[35px] xl:h-[45px] xl:w-[45px]' }[size]
  return (
    <ul className={className}>
      {usps.map((u, i) => {
        const inner = (
          <>
            {u.icon ? <Icon name={u.icon} className={cn('flex-none text-white', icon)} /> : null}
            <span className={text}>{u.text}</span>
          </>
        )
        return (
          <li key={u.id || i} className="flex items-center gap-3">
            {u.url ? (
              <a href={localiseUrl(u.url)} className="flex items-center gap-4 hover:underline">
                {inner}
              </a>
            ) : (
              inner
            )}
          </li>
        )
      })}
    </ul>
  )
}

export async function HomeHero({ block }: { block: BlockOf<'homeHero'> }) {
  const { settings } = await getGlobals()
  const compact = block.size === 'compact'
  const slides = (block.slides || []).map((s, i) => {
    const img = media(s.image)
    return (
      <div key={s.id || i} className={cn('relative flex w-full items-center overflow-hidden', compact ? 'py-24 lg:py-40' : 'pb-20 pt-10 md:py-40 lg:py-32 2xl:py-40')}>
        {img ? (
          <Media resource={img} fill priority={i === 0} sizes="100vw" className="z-0 object-cover" />
        ) : null}
        <div className={cn('absolute inset-0 z-10', compact ? 'bg-[#f0262d]/70' : 'bg-primary/90')} />
        <div className="container relative z-20 flex flex-col items-center justify-center">
          <div className="text-center xl:w-9/12">
            {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
            <h1 className={cn('mx-auto', !compact && 'md:text-6xl xl:text-6xl xl:leading-[1.1]')}>
              {s.heading}
              {s.highlight ? (
                <>
                  <br />
                  <span className="highlight">{s.highlight}</span>
                </>
              ) : null}
            </h1>
            {s.text ? <p>{s.text}</p> : null}
            <UspList
              usps={s.usps}
              size={compact ? 'sm' : 'lg'}
              className={cn('mb-5 mt-3 flex flex-wrap justify-center', compact ? 'gap-x-10 gap-y-2' : 'gap-x-5 gap-y-2.5')}
            />
          </div>
          {s.showBookingForm ? (
            <div className="mt-6 w-full xl:w-8/12">
              <PostcodeForm labels={settings.postcodeForm || {}} />
            </div>
          ) : null}
        </div>
      </div>
    )
  })
  return (
    <section className="hero-swiper relative w-full overflow-hidden text-white">
      {block.showGoogleBadge ? <GoogleBadge className="right-16 top-16" /> : null}
      {slides.length > 1 ? (
        <Carousel variant="single" pagination="bullets" arrows={false} autoplay>
          {slides}
        </Carousel>
      ) : (
        slides
      )}
    </section>
  )
}

/** Slanted double-parallelogram image used by inner page heroes. */
function SlantedImage({ src, alt }: { src: string; alt: string }) {
  return (
    <svg viewBox="0 0 950 500" preserveAspectRatio="none" className="block h-full w-full" role="img" aria-label={alt}>
      <clipPath id="hero-clip">
        <path d="M-9189.747,441l304.187-500H-8604l-301.246,500ZM-9554,441l304.188-500h281.558L-9269.5,441Z" transform="translate(9554 59.001)" />
      </clipPath>
      <image href={src} width="950" height="500" preserveAspectRatio="xMidYMid slice" clipPath="url(#hero-clip)" />
    </svg>
  )
}

export async function PageHero({ block, crumbs }: { block: BlockOf<'pageHero'>; crumbs?: Crumb[] }) {
  const { settings } = await getGlobals()
  const img = media(block.image)
  const bg = block.style === 'background'
  const stripForm =
    block.strip === 'callback'
      ? ((block.stripForm && typeof block.stripForm === 'object' ? block.stripForm : settings.callbackForm) as Form | null | undefined)
      : null
  return (
    <section className="on-dark relative text-white">
      {block.showGoogleBadge ? <GoogleBadge className="bottom-32 right-8" /> : null}
      <div className={cn('relative overflow-hidden bg-tertiary', bg ? 'py-12 lg:py-32' : 'py-12 lg:py-0')}>
        {img ? (
          <div className={cn('absolute inset-0 z-0', !bg && 'lg:hidden')}>
            <Media resource={img} fill priority sizes="100vw" className="object-cover" />
          </div>
        ) : null}
        <div className={cn('absolute inset-0 z-10 bg-black/70', !bg && 'lg:bg-transparent')} />
        <div className="container relative z-20 items-center lg:flex">
          <div className={cn('py-6 lg:w-6/12', !bg && 'lg:py-10')}>
            {block.showBreadcrumbs ? <Breadcrumbs crumbs={crumbs} /> : null}
            <div className="mb-8">
              <h1>{block.heading}</h1>
              <RichText data={block.content} />
            </div>
            {!bg ? <UspList usps={block.usps} size="md" className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4" /> : null}
            <Buttons links={block.links} />
          </div>
          {bg ? (
            <div className="lg:flex lg:w-6/12 lg:justify-center xl:pl-20">
              <UspList usps={block.usps} size="xl" className="my-8 flex flex-col gap-4 lg:my-0 lg:gap-6" />
            </div>
          ) : img ? (
            <div className="hidden self-stretch lg:block lg:w-7/12">
              <SlantedImage src={mediaUrl(img.sizes?.large?.url || img.url)} alt={img.alt || ''} />
            </div>
          ) : null}
        </div>
      </div>
      {block.strip === 'callback' && stripForm ? (
        <div className="bg-[#d3d4d5] px-6 py-8 lg:py-6">
          <div className="container !px-0 lg:flex lg:items-center lg:justify-between lg:gap-10">
            {block.stripHeading ? (
              <p className="mb-4 whitespace-nowrap text-center text-2xl font-bold text-tertiary lg:mb-0 lg:text-left">{block.stripHeading}</p>
            ) : null}
            <FormRenderer form={stripForm} layout="inline" className="flex-1" />
          </div>
        </div>
      ) : null}
      {block.strip === 'booking' ? (
        <div className="bg-primary px-6 py-8 lg:py-6">
          {block.stripHeading ? (
            <p className="mx-auto mb-3 max-w-[1000px] text-center text-2xl font-bold text-white underline">{block.stripHeading}</p>
          ) : null}
          <PostcodeForm labels={settings.postcodeForm || {}} />
        </div>
      ) : null}
    </section>
  )
}

export function StatsStrip({ block }: { block: BlockOf<'statsStrip'> }) {
  return (
    <div className="min-h-[185px] bg-tertiary py-10 text-white">
      <div className="container lg:flex lg:items-center lg:justify-between">
        <div className="lg:mr-10 xl:w-1/3">
          {block.heading ? <p className="mb-3 text-3xl font-bold lg:mb-2">{block.heading}</p> : null}
          {block.text ? <p className="mb-0 text-sm">{block.text}</p> : null}
        </div>
        <div className="py-2 lg:flex lg:items-center lg:p-0 xl:w-7/12">
          {(block.stats || []).map((s, i) => (
            <div key={s.id || i} className="flex items-center py-2 lg:mr-10 lg:w-1/2 lg:py-0 last:lg:mr-0">
              <p className="mb-0 text-6xl font-bold leading-none 2xl:text-8xl">{s.value}</p>
              {s.suffix ? <p className="mb-0 text-4xl font-bold leading-none lg:text-6xl 2xl:text-8xl">{s.suffix}</p> : null}
              {s.label ? <p className="mb-0 ml-4 pt-[6px] text-lg font-bold xl:text-xl">{s.label}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
