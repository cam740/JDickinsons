import { getGlobals } from '@/lib/payload'
import { media, mediaUrl, telHref } from '@/lib/utils'
import type { Form } from '@/payload-types'

import { CMSLink, SmartLink } from './CMSLink'
import { FooterNearMe } from './FooterNearMe'
import { FormRenderer } from './Form/FormRenderer'
import { ArrowRight, ChevronRight, SocialIcon } from './Icons'
import { RichText } from './RichText'

/** The dark "Got a question? Get in touch today" section shown above the footer. */
export async function ContactSection() {
  const { footer, settings } = await getGlobals()
  const c = footer.contactSection
  if (!c?.enabled) return null
  const form = c.form && typeof c.form === 'object' ? (c.form as Form) : null
  return (
    <section className="on-dark bg-tertiary py-16 text-white md:py-20 xl:py-32">
      <div className="container xl:flex xl:justify-between">
        <div className="xl:w-5/12">
          {c.heading ? <h2>{c.heading}</h2> : null}
          <RichText data={c.text} />
          <ul className="my-6">
            {c.showPhone && settings.phone ? (
              <li className="mb-3">
                <a className="text-2xl font-bold" href={telHref(settings.phone)}>
                  {settings.phone}
                </a>
              </li>
            ) : null}
            {c.showEmail && settings.email ? (
              <li className="mb-3">
                <a className="text-2xl font-bold" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              </li>
            ) : null}
          </ul>
          {c.showSocials && settings.socials?.length ? (
            <ul className="flex items-center gap-4">
              {settings.socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform} className="block w-8 text-white">
                    <SocialIcon platform={s.platform} className="h-8 w-8" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {c.button?.label ? <CMSLink link={{ ...c.button, appearance: 'white' }} className="mt-8 !text-tertiary hover:!text-white" /> : null}
        </div>
        {form ? (
          <div className="mt-10 xl:mt-0 xl:w-1/2">
            <FormRenderer form={form} tone="dark" />
          </div>
        ) : null}
      </div>
    </section>
  )
}

export async function Footer() {
  const { footer } = await getGlobals()
  const year = new Date().getFullYear()
  const payment = (footer.paymentIcons || []).map(media).filter(Boolean)
  const badges = (footer.accreditations || []).map(media).filter(Boolean)
  return (
    <footer className="pb-10 pt-10 lg:pb-16">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-4 lg:gap-6 lg:py-20">
          <div>
            <p className="mb-4 text-xl font-bold lg:text-2xl">{footer.findUsTitle}</p>
            {footer.address ? (
              <p className="whitespace-pre-line">
                {footer.address}
                {footer.mapUrl ? (
                  <>
                    <br />
                    <a href={footer.mapUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-primary">
                      {footer.mapLabel}
                    </a>
                  </>
                ) : null}
              </p>
            ) : null}
            {payment.length ? (
              <>
                <p className="mb-3 text-sm">{footer.paymentText}</p>
                <ul className="flex gap-1">
                  {payment.map((m) => (
                    <li key={m!.id} className="w-12">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={mediaUrl(m!.url)} alt={m!.alt || ''} width={48} height={42} className="h-auto w-12" />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          {(footer.menus || []).map((menu, mi, all) => (
            <div key={menu.id}>
              <p className="mb-4 text-xl font-bold lg:text-2xl">{menu.title}</p>
              <ul>
                {(menu.links || []).map((l) => (
                  <li key={l.id} className="mb-0.5">
                    <SmartLink href={l.url} className="inline-flex items-center gap-2 hover:text-primary">
                      <ArrowRight className="h-4 w-4 flex-none text-primary" />
                      <span>{l.label}</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
              {mi === all.length - 1 && footer.documentsLink?.label ? (
                <SmartLink
                  href={footer.documentsLink.url}
                  className="mt-6 flex items-center justify-between text-xl font-bold hover:text-primary lg:text-2xl"
                >
                  <span>{footer.documentsLink.label}</span>
                  <ChevronRight className="h-4 w-4 flex-none" />
                </SmartLink>
              ) : null}
            </div>
          ))}
        </div>
        {footer.nearMe?.length ? (
          <FooterNearMe groups={footer.nearMe.map((g) => ({ title: g.title, links: (g.links || []).map((l) => ({ label: l.label, url: l.url })) }))} />
        ) : null}
        {badges.length ? (
          <ul className="my-6 flex flex-wrap items-center justify-center gap-4 rounded-sm bg-tertiary px-6 py-4 xl:justify-start">
            {badges.map((m) => (
              <li key={m!.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(m!.url)} alt={m!.alt || ''} className="h-[35px] w-auto lg:h-[50px]" loading="lazy" />
              </li>
            ))}
          </ul>
        ) : null}
        <div className="border-t border-tertiary/10 pt-8 lg:flex lg:justify-between">
          <div>
            © {year} {footer.copyright?.replace(/^©\s*/, '')}
          </div>
          {footer.creditLabel ? (
            <p className="mb-0 mt-2 flex items-center">
              <span className="mr-2">{footer.creditText}</span>
              <a href={footer.creditUrl || '#'} target="_blank" rel="noopener noreferrer" aria-label={`Website by ${footer.creditLabel}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/theme/own-your-space.svg" alt={footer.creditLabel} width={96} height={21} className="h-auto w-24" />
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
