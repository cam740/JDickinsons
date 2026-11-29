'use client'

import { Children, type ReactNode, useRef } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper/types'

import { cn } from '@/lib/utils'

import { ArrowLeft, ArrowRight } from './Icons'

type Props = {
  children: ReactNode
  /** cards: 1 / 2 / 3 per view; reviews: 1 / 2; single: one full-width slide */
  variant?: 'cards' | 'reviews' | 'single'
  pagination?: 'progressbar' | 'bullets' | false
  /** Render prev/next arrows (positioned by the caller via arrowsClassName) */
  arrows?: boolean
  arrowsClassName?: string
  className?: string
  slideClassName?: string
  autoplay?: boolean
  /** Arrows above (default, positioned by arrowsClassName) or below the slides */
  arrowsBelow?: boolean
}

const breakpoints = {
  cards: { 0: { slidesPerView: 1.1, spaceBetween: 16 }, 768: { slidesPerView: 2, spaceBetween: 24 }, 1280: { slidesPerView: 3, spaceBetween: 24 } },
  reviews: { 0: { slidesPerView: 1, spaceBetween: 24 }, 1024: { slidesPerView: 2, spaceBetween: 30 } },
  single: { 0: { slidesPerView: 1, spaceBetween: 0 } },
}

/** Swiper wrapper used by the services, products, reviews and hero carousels. */
export function Carousel({
  children,
  variant = 'cards',
  pagination = 'progressbar',
  arrows = true,
  arrowsClassName,
  className,
  slideClassName,
  autoplay,
  arrowsBelow,
}: Props) {
  const ref = useRef<SwiperType | null>(null)
  const slides = Children.toArray(children)
  const arrowEl =
    arrows && slides.length > 1 ? (
        <div className={cn('flex gap-2', arrowsClassName)}>
          <button type="button" aria-label="Previous" onClick={() => ref.current?.slidePrev()} className="transition-transform hover:-translate-x-1 hover:text-primary">
            <ArrowLeft className="h-8 w-8" />
          </button>
          <button type="button" aria-label="Next" onClick={() => ref.current?.slideNext()} className="transition-transform hover:translate-x-1 hover:text-primary">
            <ArrowRight className="h-8 w-8" />
          </button>
        </div>
    ) : null
  return (
    <div className={cn('relative', className)}>
      {arrowsBelow ? null : arrowEl}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        onSwiper={(s) => (ref.current = s)}
        breakpoints={breakpoints[variant]}
        pagination={pagination ? { type: pagination, clickable: true } : false}
        autoplay={autoplay ? { delay: 6000, disableOnInteraction: true } : false}
        className={cn(variant === 'reviews' ? 'reviews-swiper !pb-14' : '!overflow-visible', pagination === 'progressbar' && 'progress-swiper')}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i} className={cn('!h-auto', slideClassName)}>
            {s}
          </SwiperSlide>
        ))}
      </Swiper>
      {arrowsBelow ? arrowEl : null}
    </div>
  )
}
