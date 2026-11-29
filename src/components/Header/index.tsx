import { getGlobals } from '@/lib/payload'
import { media, mediaUrl, resolveHref, telHref } from '@/lib/utils'

import { HeaderClient, type NavItem } from './HeaderClient'

export async function Header() {
  const { header, settings } = await getGlobals()
  const logo = media(settings.logo)
  const trust = media(header.trustLogo)
  return (
    <HeaderClient
      topBar={header.topBar?.enabled && header.topBar.text ? { text: header.topBar.text, url: header.topBar.url } : null}
      logo={logo?.url ? { url: mediaUrl(logo.url), alt: logo.alt || settings.siteName || '' } : null}
      siteName={settings.siteName || ''}
      trust={{ text: header.trustText, logo: trust?.url ? mediaUrl(trust.url) : null }}
      hours={{ label: header.hoursLabel, value: header.hours }}
      call={{ label: header.callLabel, phone: settings.phone, href: telHref(settings.phone) }}
      bookButton={header.bookButton?.label ? { label: header.bookButton.label, href: resolveHref(header.bookButton) || '/' } : null}
      loginUrl={header.loginUrl}
      showSearch={header.showSearch !== false}
      searchPlaceholder={settings.search?.placeholder || 'Search the website…'}
      nav={(header.navItems || []) as NavItem[]}
    />
  )
}
