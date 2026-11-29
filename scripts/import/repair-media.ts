/**
 * Re-upload media files that are missing from Vercel Blob.
 *
 *   REPAIR_MEDIA=1 on Vercel (see scripts/vercel-build.sh), or locally with
 *   BLOB_READ_WRITE_TOKEN + DATABASE_URI set:  npx payload run scripts/import/repair-media.ts
 *
 * For every Media document it checks the original file and its thumbnail (REPAIR_MEDIA_SIZES)
 * against a single Blob listing.
 * Anything missing is re-created from the document's sourceUrl (the old WordPress file, or a
 * theme file in /public) and uploaded to the exact pathname already stored on the document,
 * so URLs and every reference to the media stay unchanged. Safe to run repeatedly.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { list, put } from '@vercel/blob'
import { getPayload } from 'payload'
import sharp from 'sharp'
import { EnvHttpProxyAgent, setGlobalDispatcher } from 'undici'

import type { Media } from '@/payload-types'

if (process.env.HTTPS_PROXY || process.env.https_proxy) setGlobalDispatcher(new EnvHttpProxyAgent())

const token = process.env.BLOB_READ_WRITE_TOKEN
if (!token) {
  console.log('[repair-media] BLOB_READ_WRITE_TOKEN not set — nothing to repair (local storage).')
  process.exit(0)
}

const dirname = path.dirname(fileURLToPath(import.meta.url))
const payload = await getPayload({ config })
const log = (...a: unknown[]) => console.log('[repair-media]', ...a)
const ONE_YEAR = 60 * 60 * 24 * 365

const originalOf = (url: string) =>
  url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1').replace(/-scaled(\.[a-z0-9]+)$/i, '$1')

async function download(url: string): Promise<Buffer | null> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' } })
      if ([401, 403, 404].includes(res.status)) return null
      if (!res.ok) throw new Error(String(res.status))
      return Buffer.from(await res.arrayBuffer())
    } catch {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
    }
  }
  return null
}

/** Same lookup order as the importer: original (un-resized) file first, then the referenced one. */
async function sourceBytes(sourceUrl: string): Promise<Buffer | null> {
  if (sourceUrl.startsWith('local:')) {
    const file = path.join(dirname, '../../public', sourceUrl.slice('local:'.length))
    return fs.existsSync(file) ? fs.readFileSync(file) : null
  }
  const orig = originalOf(sourceUrl)
  return (orig !== sourceUrl ? await download(orig) : null) || (await download(sourceUrl))
}

/** One paginated listing instead of a HEAD per file: keeps Blob "advanced operations" low. */
async function existingPathnames() {
  const found = new Set<string>()
  let cursor: string | undefined
  do {
    const res = await list({ token, limit: 1000, cursor })
    for (const b of res.blobs) found.add(b.pathname)
    cursor = res.hasMore ? res.cursor : undefined
  } while (cursor)
  return found
}

// The site renders the original file; the admin uses the thumbnail. Other sizes are unused,
// so skip them to stay well inside the Blob free-tier operation quota.
const SIZES_TO_REPAIR = (process.env.REPAIR_MEDIA_SIZES || 'thumbnail').split(',').map((s) => s.trim())

const upload = (pathname: string, body: Buffer, contentType?: string | null) =>
  put(pathname, body, {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: ONE_YEAR,
    contentType: contentType || undefined,
    token,
  })

const FORMATS = { 'image/jpeg': 'jpeg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' } as const
const formatOf = (mime?: string | null) => FORMATS[(mime || '') as keyof typeof FORMATS]

let checked = 0
let repairedDocs = 0
let uploadedFiles = 0
const failures: string[] = []

async function repair(doc: Media) {
  if (!doc.filename) return
  const targets: { pathname: string; width?: number | null; height?: number | null; mime?: string | null }[] = [
    { pathname: doc.filename, mime: doc.mimeType },
  ]
  for (const [name, size] of Object.entries(doc.sizes || {})) {
    if (size?.filename && SIZES_TO_REPAIR.includes(name))
      targets.push({ pathname: size.filename, width: size.width, height: size.height, mime: size.mimeType })
  }
  const missing = targets.filter((t) => !existing.has(t.pathname))
  checked++
  if (!missing.length) return

  const src = doc.sourceUrl ? await sourceBytes(doc.sourceUrl) : null
  if (!src) {
    failures.push(`${doc.filename} (source unavailable: ${doc.sourceUrl || 'no sourceUrl'})`)
    return
  }
  for (const t of missing) {
    let body = src
    if (t !== targets[0] && t.width) {
      const format = formatOf(t.mime)
      const img = sharp(src).rotate().resize({ width: t.width, height: t.height || undefined, fit: 'cover' })
      body = format ? await img.toFormat(format).toBuffer() : await img.toBuffer()
    }
    await upload(t.pathname, body, t.mime)
    uploadedFiles++
  }
  repairedDocs++
}

const all: Media[] = []
for (let page = 1; ; page++) {
  const res = await payload.find({ collection: 'media', limit: 200, page, depth: 0, pagination: true })
  all.push(...(res.docs as Media[]))
  if (!res.hasNextPage) break
}
const existing = await existingPathnames()
log(`checking ${all.length} media documents against ${existing.size} files already in Blob`)

const queue = [...all]
await Promise.all(
  Array.from({ length: 6 }).map(async () => {
    while (queue.length) {
      const doc = queue.shift()!
      try {
        await repair(doc)
      } catch (e) {
        failures.push(`${doc.filename}: ${(e as Error).message}`)
      }
      if (checked % 50 === 0) log(`  ${checked}/${all.length} checked`)
    }
  }),
)

log(`done: ${checked} checked, ${repairedDocs} repaired, ${uploadedFiles} files uploaded, ${failures.length} failed`)
for (const f of failures) log('  !', f)
process.exit(0)
