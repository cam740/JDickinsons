import Link from 'next/link'

import { getGlobals } from '@/lib/payload'

export default async function NotFound() {
  const { settings } = await getGlobals()
  return (
    <section className="section">
      <div className="container text-center">
        <p className="mb-2 font-bold text-primary md:text-xl">404</p>
        <h1>{settings.notFound?.heading || 'Sorry, we couldn’t find that page'}</h1>
        {settings.notFound?.text ? <p>{settings.notFound.text}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="button button--yellow">
            Back to home
          </Link>
          <Link href="/search" className="button button--red">
            Search
          </Link>
        </div>
      </div>
    </section>
  )
}
