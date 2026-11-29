/**
 * Public origin of the site, without a trailing slash.
 * 1. NEXT_PUBLIC_SERVER_URL if set (e.g. your custom domain)
 * 2. On Vercel: the production domain for production builds, the stable branch URL for previews
 * 3. http://localhost:3000
 * next.config.ts inlines the result as NEXT_PUBLIC_SERVER_URL, so client code sees the same value.
 */
export const getServerURL = (): string => {
  const explicit = process.env.NEXT_PUBLIC_SERVER_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const host =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
  if (host) return `https://${host}`
  return 'http://localhost:3000'
}
