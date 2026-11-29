import { getGlobals } from '@/lib/payload'
import { formatDate, readingTime } from '@/lib/utils'
import type { Form, Vacancy } from '@/payload-types'

import { ArticleHeader } from './ArticleHeader'
import { FormRenderer } from './Form/FormRenderer'
import { RichText } from './RichText'

export async function VacancyView({ vacancy }: { vacancy: Vacancy }) {
  const { settings } = await getGlobals()
  const form = vacancy.applyForm && typeof vacancy.applyForm === 'object' ? (vacancy.applyForm as Form) : null
  return (
    <>
      <ArticleHeader
        dark
        title={vacancy.title}
        crumbs={[
          { label: 'Careers', url: '/careers' },
          { label: vacancy.title, url: `/careers/${vacancy.slug}` },
        ]}
        date={formatDate(vacancy.publishedAt)}
        readingTime={readingTime(vacancy.content)}
        readingLabel={settings.blog?.readingTimeLabel}
      />
      <div className="section">
        <div className="container-sm">
          <h2>{vacancy.title}</h2>
          <RichText data={vacancy.content} />
          {form ? (
            <div className="mt-12">
              <FormRenderer form={form} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  )
}
