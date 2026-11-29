import { Breadcrumbs } from '@/components/blocks/Heroes'
import type { Crumb } from '@/components/blocks/types'
import { cn } from '@/lib/utils'

import { Calendar, Clock } from './Icons'

/** Header for blog posts and vacancies: breadcrumbs, title, date and reading time. */
export function ArticleHeader({
  title,
  crumbs,
  date,
  readingTime,
  readingLabel,
  dark,
}: {
  title: string
  crumbs: Crumb[]
  date?: string | null
  readingTime?: number
  readingLabel?: string | null
  dark?: boolean
}) {
  return (
    <section className={cn('relative flex overflow-hidden py-10 lg:py-20', dark ? 'bg-tertiary text-white' : 'bg-tertiary/5')}>
      <div className="container relative z-30">
        <div className="lg:w-2/3">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mb-6 text-4xl tracking-tight lg:text-6xl">{title}</h1>
          {date ? (
            <p className="mb-4 flex items-center font-semibold">
              <Calendar className="mr-2 h-6 w-6" />
              <span>{date}</span>
            </p>
          ) : null}
          {readingTime ? (
            <div className="flex items-center">
              <Clock className="mr-2 h-6 w-6" />
              <p className="mb-0">
                {readingLabel || 'Estimated reading time:'} <span className="font-bold">{readingTime} minutes</span>
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
