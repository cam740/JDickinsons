import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Ask Next.js to rebuild affected routes after content changes.
 * Wrapped in try/catch because hooks also run outside Next (seed/import scripts),
 * where revalidatePath is unavailable.
 */
const safeRevalidate = async (paths: string[], layout = false) => {
  for (const p of paths) {
    if (process.env.DEBUG_REVALIDATE) console.log(`[revalidate] ${p}${layout ? ' (layout)' : ''}`)
    try {
      // Concrete URLs take no type; 'layout' on '/' refreshes every page
      if (layout) revalidatePath(p, 'layout')
      else revalidatePath(p)
    } catch (err) {
      // Expected when running outside Next.js (e.g. `payload run` scripts)
      console.warn(`[revalidate] could not revalidate ${p}: ${(err as Error).message}`)
    }
  }
}

export const revalidateDoc =
  (pathFor: (doc: Record<string, unknown>) => string | null | undefined): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, context }) => {
    if (context?.disableRevalidate) return doc
    const paths = [pathFor(doc), previousDoc ? pathFor(previousDoc) : null].filter(
      (p): p is string => Boolean(p),
    )
    await safeRevalidate([...new Set(paths)])
    return doc
  }

export const revalidateDelete =
  (pathFor: (doc: Record<string, unknown>) => string | null | undefined): CollectionAfterDeleteHook =>
  async ({ doc, context }) => {
    if (context?.disableRevalidate) return doc
    const p = pathFor(doc)
    if (p) await safeRevalidate([p])
    return doc
  }

/** For data that appears on many pages (menus, reviews, products...). */
export const revalidateEverything: CollectionAfterChangeHook = async ({ doc, context }) => {
  if (!context?.disableRevalidate) await safeRevalidate(['/'], true)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, context }) => {
  if (!context?.disableRevalidate) await safeRevalidate(['/'], true)
  return doc
}
