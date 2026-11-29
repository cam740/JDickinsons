import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'

import { Floating } from '@/components/Floating'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { getGlobals } from '@/lib/payload'
import { getServerURL } from '@/lib/serverURL'
import { media, mediaUrl } from '@/lib/utils'
import type { Form, Media } from '@/payload-types'

import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  const image = settings.defaultMetaImage as Media | null | undefined
  return {
    metadataBase: new URL(getServerURL()),
    title: {
      default: 'Skip Hire Bolton | FREE Delivery & Collection | J Dickinsons',
      template: '%s',
    },
    description: settings.defaultMetaDescription || undefined,
    openGraph: image?.url ? { images: [{ url: image.url }] } : undefined,
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getGlobals()
  const { isEnabled: draft } = await draftMode()
  const fly = settings.flyout
  const logo = media(settings.logo)
  return (
    <html lang="en-GB">
      <body>
        {draft ? (
          <div className="bg-black py-2 text-center text-sm text-white">
            Preview mode — showing draft content.{' '}
            <Link href="/next/exit-preview" prefetch={false} className="underline">
              Exit preview
            </Link>
          </div>
        ) : null}
        {draft ? <LivePreviewListener /> : null}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Floating
          sideLink={settings.sideLink?.enabled ? settings.sideLink : null}
          banner={settings.footerBanner?.enabled ? settings.footerBanner : null}
          flyout={
            fly?.enabled
              ? {
                  heading: fly.heading,
                  links: (fly.links || []).map((l) => ({
                    label: l.label,
                    url: l.url,
                    icon: media(l.icon)?.url ? mediaUrl(media(l.icon)!.url) : null,
                  })),
                  formHeading: fly.formHeading,
                  form: fly.form && typeof fly.form === 'object' ? (fly.form as Form) : null,
                  emailLabel: fly.emailLabel,
                  phoneLabel: fly.phoneLabel,
                  email: settings.email,
                  phone: settings.phone,
                  logo: logo?.url ? mediaUrl(logo.url) : null,
                }
              : null
          }
        />
      </body>
    </html>
  )
}
