/**
 * Load scripts/import/data/content.json (produced by scrape.py) into Payload.
 *
 *   npm run import:seed
 *
 * Idempotent: documents are matched on path / slug / title / source URL and
 * updated in place, so it is safe to re-run after re-scraping.
 */
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { getPayload, type Payload } from 'payload'
import { EnvHttpProxyAgent, setGlobalDispatcher } from 'undici'

// Respect HTTP(S)_PROXY (Node's built-in fetch ignores it)
if (process.env.HTTPS_PROXY || process.env.https_proxy) setGlobalDispatcher(new EnvHttpProxyAgent())

const dirname = path.dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(fs.readFileSync(path.join(dirname, 'data/content.json'), 'utf8'))
const SITE = 'https://www.jdickinson.co.uk'
// Always spread into a fresh object per operation: Payload mutates req.context (e.g. the
// storage adapter sets skipCloudStorage), and a shared object would leak that between creates.
const ctx = { disableRevalidate: true }

const payload: Payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.default({ config: await config })

const log = (...a: unknown[]) => console.log('[import]', ...a)
const hex = () => crypto.randomBytes(12).toString('hex')

/* ------------------------------------------------------------------ media */

const mediaCache = new Map<string, number | null>()
const unavailable = new Set<string>()
const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  mp4: 'video/mp4',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

/** WordPress thumbnails look like name-300x262.png; try the original first. */
const originalOf = (url: string) =>
  url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1').replace(/-scaled(\.[a-z0-9]+)$/i, '$1')

async function download(url: string): Promise<{ buf: Buffer; type: string } | null> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' } })
      if (res.status === 404 || res.status === 401 || res.status === 403 || res.status === 410) return null
      if (!res.ok) throw new Error(String(res.status))
      const buf = Buffer.from(await res.arrayBuffer())
      return { buf, type: res.headers.get('content-type')?.split(';')[0] || '' }
    } catch {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
    }
  }
  return null
}

async function ensureMedia(rawUrl: string | null | undefined, alt = ''): Promise<number | null> {
  if (!rawUrl) return null
  const url = new URL(rawUrl, SITE).toString().replace(/^http:\/\//, 'https://')
  if (mediaCache.has(url)) return mediaCache.get(url)!
  const existing = await payload.find({ collection: 'media', where: { sourceUrl: { equals: url } }, limit: 1, depth: 0 })
  if (existing.docs[0]) {
    mediaCache.set(url, existing.docs[0].id)
    return existing.docs[0].id
  }
  let file = null
  let finalUrl = url
  const orig = originalOf(url)
  if (orig !== url) {
    file = await download(orig)
    if (file) finalUrl = orig
  }
  if (!file) file = await download(url)
  if (!file) {
    log('  ! media unavailable', url)
    unavailable.add(url)
    mediaCache.set(url, null)
    return null
  }
  const name = decodeURIComponent(path.basename(new URL(finalUrl).pathname))
  const ext = name.split('.').pop()?.toLowerCase() || ''
  const mimetype = MIME[ext] || file.type || 'application/octet-stream'
  try {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: alt || '', sourceUrl: url },
      file: { data: file.buf, mimetype, name, size: file.buf.length },
      context: { ...ctx },
    })
    mediaCache.set(url, doc.id)
    return doc.id
  } catch (e) {
    log('  ! media create failed', url, (e as Error).message)
    mediaCache.set(url, null)
    return null
  }
}

/** Upload a file shipped in scripts/import/assets (icons the theme inlined as SVG). */
async function ensureLocalMedia(file: string, alt: string): Promise<number | null> {
  const key = `local:${file}`
  const existing = await payload.find({ collection: 'media', where: { sourceUrl: { equals: key } }, limit: 1, depth: 0 })
  if (existing.docs[0]) return existing.docs[0].id
  const buf = fs.readFileSync(path.join(dirname, 'assets', file))
  const ext = file.split('.').pop()!.toLowerCase()
  const doc = await payload.create({
    collection: 'media',
    data: { alt, sourceUrl: key },
    file: { data: buf, mimetype: MIME[ext] || 'application/octet-stream', name: file, size: buf.length },
    context: { ...ctx },
  })
  return doc.id
}

/* ------------------------------------------------------------------ rich text */

const isUploadLink = (href: string) => /^(\/|https?:\/\/(www\.)?jdickinson\.co\.uk\/)wp-content\/uploads\//.test(href)

const blankParagraph = () => ({
  type: 'paragraph',
  version: 1,
  format: '',
  indent: 0,
  direction: null,
  textFormat: 0,
  textStyle: '',
  children: [],
})

function convertFragment(html: string) {
  if (!html.trim()) return []
  const state = convertHTMLToLexical({ editorConfig, html, JSDOM })
  return (state.root.children || []) as Record<string, unknown>[]
}

/**
 * HTML -> Lexical. The stock converter handles text, headings, lists and links;
 * images, YouTube iframes and tables are converted here into upload/block/table nodes.
 */
async function htmlToLexical(html: string | null | undefined) {
  if (!html || (!html.replace(/<[^>]+>/g, '').trim() && !/<img|<iframe|<table/.test(html))) return null
  const dom = new JSDOM(`<body>${html}</body>`)
  const doc = dom.window.document
  const body = doc.body

  // Drop WordPress chrome that has no meaning in the new site
  body.querySelectorAll('script, style, noscript, form, .gform_wrapper').forEach((n) => n.remove())
  // Unwrap figures / divs / spans so their content becomes regular nodes
  body.querySelectorAll('figure, div, section, span, font').forEach((n) => n.replaceWith(...Array.from(n.childNodes)))

  // Repoint document links (PDFs etc.) at Payload media and old-site links at relative paths
  for (const a of Array.from(body.querySelectorAll('a[href]'))) {
    const href = a.getAttribute('href') || ''
    if (isUploadLink(href) && !/\.(jpe?g|png|webp|gif|svg)$/i.test(href)) {
      const id = await ensureMedia(href)
      if (id) {
        const m = await payload.findByID({ collection: 'media', id, depth: 0 })
        // Local files: keep site-relative; Vercel Blob: keep the absolute CDN URL
        if (m?.url) a.setAttribute('href', m.url.includes('/api/media/file/') ? m.url.replace(/^https?:\/\/[^/]+/, '') : m.url)
      }
    } else {
      const m = href.match(/^https?:\/\/(www\.)?jdickinson\.co\.uk(\/[^#?]*)?(.*)$/i)
      if (m) {
        const p = (m[2] || '/').replace(/(.)\/$/, '$1')
        a.setAttribute('href', `${p}${m[3] || ''}`)
      }
    }
  }

  // Hoist images / iframes / tables to top level so they become their own nodes
  for (const el of Array.from(body.querySelectorAll('img, iframe, table'))) {
    let top: Element = el
    while (top.parentElement && top.parentElement !== body) top = top.parentElement
    if (top !== el) top.after(el)
  }

  const out: Record<string, unknown>[] = []
  let buffer = ''
  const flush = () => {
    out.push(...convertFragment(buffer))
    buffer = ''
  }

  for (const node of Array.from(body.childNodes)) {
    if (node.nodeType === 3) {
      if (node.textContent?.trim()) buffer += `<p>${node.textContent}</p>`
      continue
    }
    if (node.nodeType !== 1) continue
    const el = node as Element
    const tag = el.tagName.toLowerCase()
    if (tag === 'img') {
      flush()
      const src = el.getAttribute('data-src') || el.getAttribute('src')
      const id = await ensureMedia(src, el.getAttribute('alt') || '')
      if (id) out.push({ type: 'upload', version: 3, format: '', id: hex(), fields: null, relationTo: 'media', value: id })
    } else if (tag === 'iframe') {
      flush()
      const src = el.getAttribute('src') || el.getAttribute('data-src') || ''
      if (/youtube|youtu\.be/.test(src)) {
        out.push({ type: 'block', version: 2, format: '', fields: { id: hex(), blockName: '', blockType: 'youtube', url: src } })
      }
    } else if (tag === 'table') {
      flush()
      const rows = Array.from(el.querySelectorAll('tr'))
      out.push({
        type: 'table',
        version: 1,
        format: '',
        indent: 0,
        direction: null,
        children: rows.map((tr) => ({
          type: 'tablerow',
          version: 1,
          format: '',
          indent: 0,
          direction: null,
          children: Array.from(tr.children).map((cell) => {
            const inner = cell.innerHTML.trim()
            const kids = convertFragment(/^<(p|h\d|ul|ol)/i.test(inner) ? inner : `<p>${inner}</p>`)
            return {
              type: 'tablecell',
              version: 1,
              format: '',
              indent: 0,
              direction: null,
              headerState: cell.tagName.toLowerCase() === 'th' ? 1 : 0,
              colSpan: Number(cell.getAttribute('colspan') || 1),
              rowSpan: Number(cell.getAttribute('rowspan') || 1),
              backgroundColor: null,
              children: kids.length ? kids : [blankParagraph()],
            }
          }),
        })),
      })
    } else if (tag === 'br' || tag === 'hr') {
      continue
    } else {
      buffer += el.outerHTML
    }
  }
  flush()
  if (!out.length) return null
  return { root: { type: 'root', version: 1, format: '', indent: 0, direction: null, children: out } }
}

const textDoc = (msg: string) => ({
  root: {
    type: 'root',
    version: 1,
    format: '',
    indent: 0,
    direction: null,
    children: [
      {
        ...blankParagraph(),
        children: [{ type: 'text', version: 1, text: msg, format: 0, detail: 0, mode: 'normal', style: '' }],
      },
    ],
  },
})

/* ------------------------------------------------------------------ generic upsert */

async function upsert(collection: string, where: Record<string, unknown>, docData: Record<string, unknown>, draft = false) {
  const found = await payload.find({ collection: collection as never, where: where as never, limit: 1, depth: 0, draft: true })
  const args = {
    collection: collection as never,
    data: docData as never,
    context: { ...ctx },
    ...(draft ? { draft: false } : {}),
  }
  if (found.docs[0]) return payload.update({ ...args, id: (found.docs[0] as { id: number }).id })
  return payload.create(args)
}

/* ------------------------------------------------------------------ forms */

type FF = Record<string, unknown>

/** The old Gravity Forms redirected to thank-you pages; keep doing that. */
const FORM_META: Record<string, { title: string; redirect?: string; message?: string }> = {
  enquiry: { title: 'Got a question (enquiry)', redirect: '/got-a-question-thank-you' },
  callback: { title: 'Request a callback', redirect: '/request-a-callback-thank-you' },
  trade: { title: 'Trade enquiry', redirect: '/trade-enquiry-thank-you' },
  quote: { title: 'Request a quote', redirect: '/request-a-quote-thank-you' },
  booking: { title: 'Skip booking request', redirect: '/skip-hire-thank-you' },
}

const consent = (data.forms.enquiry?.fields || []).find((f: FF) => f.name === 'consent') || {
  blockType: 'checkbox',
  name: 'consent',
  required: true,
  label: 'Please tick this box to agree to our privacy policy before continuing.',
}

const bookingForm = {
  submitButtonLabel: 'Request booking',
  fields: [
    { blockType: 'text', name: 'name', label: 'Your Name', required: true, width: 50, placeholder: 'Your name' },
    { blockType: 'text', name: 'phone', label: 'Your Telephone', required: true, width: 50, placeholder: 'Your telephone' },
    { blockType: 'email', name: 'email', label: 'Your Email', required: true, width: 100, placeholder: 'Your email' },
    { blockType: 'textarea', name: 'address', label: 'Delivery address', required: true, placeholder: 'House number, street and town' },
    { blockType: 'text', name: 'delivery_date', label: 'Preferred delivery date', required: false, width: 50, placeholder: 'e.g. Monday 3rd' },
    { blockType: 'text', name: 'placement', label: 'Where will the skip go?', required: false, width: 50, placeholder: 'Driveway, road…' },
    { blockType: 'textarea', name: 'notes', label: 'Anything else we should know?', required: false },
    consent,
  ],
}

const formIds: Record<string, number> = {}
async function seedForms() {
  const all: Record<string, { fields: FF[]; submitButtonLabel: string }> = { ...data.forms, booking: bookingForm }
  for (const [key, f] of Object.entries(all)) {
    const meta = FORM_META[key] || { title: key }
    const doc = await upsert(
      'forms',
      { title: { equals: meta.title } },
      {
        title: meta.title,
        submitButtonLabel: f.submitButtonLabel,
        fields: f.fields.map((x) => Object.fromEntries(Object.entries(x).filter(([, v]) => v !== null && v !== undefined))),
        confirmationType: meta.redirect ? 'redirect' : 'message',
        redirect: meta.redirect ? { url: meta.redirect } : undefined,
        confirmationMessage: textDoc(meta.message || 'Thanks for getting in touch! A member of our team will be in touch shortly.'),
      },
    )
    formIds[key] = (doc as { id: number }).id
  }
  log('forms', Object.keys(formIds).length)
}

/* ------------------------------------------------------------------ resolve placeholders */

const reviewIds: Record<string, number> = {}

async function resolve(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    const out = []
    for (const v of value) {
      const r = await resolve(v)
      if (r !== undefined && r !== null) out.push(r)
    }
    return out
  }
  if (!value || typeof value !== 'object') return value
  const obj = value as Record<string, unknown>
  if ('$media' in obj) return ensureMedia(obj.$media as string, (obj.alt as string) || '')
  if ('$form' in obj) return formIds[obj.$form as string] ?? formIds.enquiry
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (k.endsWith('_html')) {
      const doc = await htmlToLexical(v as string)
      if (doc) out[k.slice(0, -5)] = doc
    } else if (k === '$reviews') {
      out.reviews = (v as string[]).map((r) => reviewIds[r]).filter(Boolean)
    } else if (k === 'url' && typeof v === 'string' && !v) {
      continue
    } else {
      const r = await resolve(v)
      if (r !== null && r !== undefined) out[k] = r // null groups crash Payload's validation
    }
  }
  // Drop rows whose required upload could not be imported
  if (obj.blockType === 'downloads' && Array.isArray(out.items)) {
    out.items = (out.items as { file?: unknown }[]).filter((l) => l.file)
  }
  return out
}

const metaOf = async (m: { title?: string; description?: string; image?: unknown; noIndex?: boolean } | null | undefined) =>
  m
    ? {
        title: m.title || undefined,
        description: m.description || undefined,
        image: (await resolve(m.image)) || undefined,
        noIndex: Boolean(m.noIndex),
      }
    : undefined

/* ------------------------------------------------------------------ defaults */

type AnyField = { type: string; name?: string; defaultValue?: unknown; fields?: AnyField[]; tabs?: { name?: string; fields: AnyField[] }[] }

/** Collect a field config's defaultValues into a data object (groups, rows, tabs, collapsibles). */
function defaultsOf(fields: AnyField[]): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const f of fields) {
    if (f.type === 'tabs') Object.assign(out, ...(f.tabs || []).map((t) => defaultsOf(t.fields)))
    else if ((f.type === 'row' || f.type === 'collapsible') && f.fields) Object.assign(out, defaultsOf(f.fields))
    else if (f.type === 'group' && f.name && f.fields) out[f.name] = defaultsOf(f.fields)
    else if (f.name && f.defaultValue !== undefined && typeof f.defaultValue !== 'function') out[f.name] = f.defaultValue
  }
  return out
}

/** Deep merge: values in `b` win, but undefined/null never overwrite. */
function merge(a: Record<string, unknown>, b: Record<string, unknown>): Record<string, unknown> {
  const out = { ...a }
  for (const [k, v] of Object.entries(b)) {
    if (v === undefined || v === null) continue
    out[k] =
      v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])
        ? merge(a[k] as Record<string, unknown>, v as Record<string, unknown>)
        : v
  }
  return out
}

const globalFields = (slug: string) => (payload.config.globals.find((g) => g.slug === slug)?.fields || []) as unknown as AnyField[]

/* ------------------------------------------------------------------ main */

async function preloadMedia() {
  // Download every referenced image up front, a few at a time.
  const urls = new Map<string, string>()
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk)
    if (!v || typeof v !== 'object') return
    const o = v as Record<string, unknown>
    if (typeof o.$media === 'string') urls.set(o.$media, (o.alt as string) || '')
    for (const [k, x] of Object.entries(o)) {
      if (k.endsWith('_html') && typeof x === 'string') {
        for (const m of x.matchAll(/<img[^>]*?src="([^"]+)"[^>]*?(?:alt="([^"]*)")?/g)) urls.set(m[1], m[2] || '')
      } else walk(x)
    }
  }
  walk(data)
  const list = [...urls.entries()]
  log(`media: ${list.length} referenced`)
  const queue = [...list]
  let done = 0
  await Promise.all(
    Array.from({ length: 6 }).map(async () => {
      while (queue.length) {
        const [u, alt] = queue.shift()!
        await ensureMedia(u, alt)
        if (++done % 50 === 0) log(`  media ${done}/${list.length}`)
      }
    }),
  )
}

// SEED_ONLY=globals (comma-separated: media,forms,reviews,products,pages,posts,vacancies,globals,redirects)
const ONLY = process.env.SEED_ONLY?.split(',').map((x) => x.trim())
const want = (step: string) => !ONLY || ONLY.includes(step)

async function ensureAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) return
  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs) return log('admin: users already exist, skipping')
  await payload.create({ collection: 'users', data: { email, password, name: 'Admin' } })
  log('admin user created:', email)
}

async function main() {
  await ensureAdmin()
  if (want('media')) await preloadMedia()
  await seedForms()

  for (const r of want('reviews') || want('pages') ? data.reviews : []) {
    const doc = await upsert('reviews', { name: { equals: r.name } }, { name: r.name, rating: r.rating, content: r.content })
    reviewIds[r.key] = (doc as { id: number }).id
  }
  log('reviews', data.reviews.length)

  if (want('products')) {
    let order = 0
    for (const p of data.products) {
      await upsert(
        'products',
        { slug: { equals: p.slug } },
        {
          title: p.title,
          slug: p.slug,
          kind: p.kind,
          wasteType: p.wasteType || undefined,
          price: p.price,
          image: (await resolve(p.image)) || undefined,
          available: true,
          sortOrder: (p.kind === 'skip' ? 0 : p.kind === 'permit' ? 100 : 200) + order++,
        },
      )
    }
    log('products', data.products.length)
  }

  const catIds: Record<string, number> = {}
  for (const post of data.posts)
    for (const c of post.categories) {
      if (catIds[c.slug]) continue
      const doc = await upsert('categories', { slug: { equals: c.slug } }, { title: c.title, slug: c.slug })
      catIds[c.slug] = (doc as { id: number }).id
    }

  // Pages: parents before children
  const pages = [...data.pages].sort((a, b) => a.path.split('/').length - b.path.split('/').length)
  const pageIds: Record<string, number> = {}
  for (const pg of want('pages') ? pages : []) {
    try {
      const docData = {
        title: pg.title,
        slug: pg.slug,
        parent: pg.parentPath ? (pageIds[pg.parentPath] ?? null) : null,
        layout: await resolve(pg.layout),
        hideContactSection: Boolean(pg.hideContactSection),
        meta: await metaOf(pg.meta),
        _status: 'published',
      }
      const doc = await upsert('pages', { path: { equals: pg.path } }, docData, true)
      pageIds[pg.path] = (doc as { id: number }).id
      log('page', pg.path)
    } catch (e) {
      log('  ! page failed', pg.path, (e as Error).message)
    }
  }

  for (const post of want('posts') ? data.posts : []) {
    try {
      await upsert(
        'posts',
        { slug: { equals: post.slug } },
        {
          title: post.title,
          slug: post.slug,
          publishedAt: post.publishedAt,
          excerpt: post.excerpt,
          featuredImage: (await resolve(post.meta?.image)) || null,
          content: (await htmlToLexical(post.content_html)) || textDoc(post.excerpt || post.title),
          categories: post.categories.map((c: { slug: string }) => catIds[c.slug]).filter(Boolean),
          meta: await metaOf(post.meta),
          _status: 'published',
        },
        true,
      )
      log('post', post.slug)
    } catch (e) {
      log('  ! post failed', post.slug, (e as Error).message)
    }
  }

  for (const v of want('vacancies') ? data.vacancies : []) {
    await upsert(
      'vacancies',
      { slug: { equals: v.slug } },
      {
        title: v.title,
        slug: v.slug,
        summary: v.summary || undefined,
        content: await htmlToLexical(v.content_html),
        publishedAt: v.publishedAt || new Date().toISOString(),
        meta: await metaOf(v.meta),
        _status: 'published',
      },
      true,
    )
  }
  log('vacancies', data.vacancies.length)

  if (want('globals')) {
    // Header. Menu levels: navItems > children > links > sublinks
    type N = { label: string; url?: string | null; mega?: boolean; children?: N[] }
    const header = {
      ...data.header,
      navItems: (data.header.navItems as N[]).map((l1) => ({
        label: l1.label,
        url: l1.url,
        mega: Boolean(l1.mega),
        children: (l1.children || []).map((l2) => ({
          label: l2.label,
          url: l2.url,
          links: (l2.children || []).map((l3) => ({
            label: l3.label,
            url: l3.url,
            sublinks: (l3.children || []).map((l4) => ({ label: l4.label, url: l4.url })),
          })),
        })),
      })),
    }
    await payload.updateGlobal({
      slug: 'header',
      data: merge(defaultsOf(globalFields('header')), (await resolve(header)) as Record<string, unknown>) as never,
      context: { ...ctx },
    })

    const footer = (await resolve(data.footer)) as Record<string, unknown>
    const payments = [await ensureLocalMedia('mastercard.svg', 'Mastercard'), await ensureLocalMedia('visa.svg', 'Visa')].filter(Boolean)
    await payload.updateGlobal({
      slug: 'footer',
      data: merge(defaultsOf(globalFields('footer')), {
        ...footer,
        paymentIcons: payments,
        contactSection: { ...(footer.contactSection as object), enabled: true, form: formIds.enquiry },
      }) as never,
      context: { ...ctx },
    })

    const settings = (await resolve(data.settings)) as Record<string, unknown>
    await payload.updateGlobal({
      slug: 'settings',
      data: merge(defaultsOf(globalFields('settings')), {
        ...settings,
        flyout: { ...(settings.flyout as object), form: formIds.enquiry },
        callbackForm: formIds.callback,
        enquiryForm: formIds.enquiry,
        defaultMetaImage: (await resolve(data.pages.find((p: { path: string }) => p.path === '/')?.meta?.image)) || undefined,
      }) as never,
      context: { ...ctx },
    })
    log('globals done')
  }

  // Redirects for retired WordPress/WooCommerce URLs
  if (want('redirects')) {
    for (const [from, to] of data.redirects as [string, string][]) {
      await upsert('redirects', { from: { equals: from } }, { from, to: { type: 'custom', url: to } })
    }
    log('redirects', data.redirects.length)
  }

  if (unavailable.size) {
    log(`${unavailable.size} media files could not be downloaded:`)
    for (const u of unavailable) log('   ', u)
  }
}

await main()
log('finished')
process.exit(0)
