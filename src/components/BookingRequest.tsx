'use client'

import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import type { Form } from '@/payload-types'
import { cn, formatPrice } from '@/lib/utils'

import { FormRenderer } from './Form/FormRenderer'

export type BookingProduct = {
  id: number
  title: string
  kind: 'skip' | 'permit' | 'extra'
  wasteType?: string | null
  price?: number | null
  description?: string | null
  image?: string | null
}

type Labels = {
  postcode?: string | null
  wasteType?: string | null
  skip?: string | null
  permit?: string | null
  extras?: string | null
  details?: string | null
  priceNote?: string | null
  noPermit?: string | null
}

type Props = {
  products: BookingProduct[]
  wasteTypes: string[]
  form: Form
  labels: Labels
}

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h3 className="mb-5 flex items-center gap-3">
      <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-primary text-lg text-white">{n}</span>
      {title}
    </h3>
    {children}
  </div>
)

/**
 * Online skip booking request (replaces the WooCommerce checkout). Visitors pick a skip,
 * permit and extras; the selection is saved with their details as a form submission and
 * the office confirms the price and takes payment by phone.
 */
export function BookingRequest({ products, wasteTypes, form, labels }: Props) {
  const params = useSearchParams()
  const [postcode, setPostcode] = useState((params.get('postcode') || '').toUpperCase())
  const [waste, setWaste] = useState(params.get('waste_type') || wasteTypes[0] || '')
  const [skipId, setSkipId] = useState<number | null>(null)
  const [permitId, setPermitId] = useState<number | null>(null)
  const [extras, setExtras] = useState<number[]>([])

  const skips = products.filter((p) => p.kind === 'skip' && (!p.wasteType || p.wasteType === waste))
  const permits = products.filter((p) => p.kind === 'permit')
  const extraItems = products.filter((p) => p.kind === 'extra')
  const skip = skips.find((s) => s.id === skipId) || null
  const permit = permits.find((p) => p.id === permitId) || null
  const chosenExtras = extraItems.filter((e) => extras.includes(e.id))
  const total = [skip, permit, ...chosenExtras].reduce((sum, p) => sum + (p?.price || 0), 0)

  const extraData = useMemo(
    () => ({
      postcode,
      waste_type: waste,
      skip: skip?.title || '',
      permit: permit?.title || 'None',
      extras: chosenExtras.map((e) => e.title).join(', ') || 'None',
      estimated_total: formatPrice(total) || '',
    }),
    [postcode, waste, skip, permit, chosenExtras, total],
  )

  return (
    <div className="lg:flex lg:gap-12">
      <div className="lg:w-2/3">
        <Step n={1} title={`${labels.postcode || 'Delivery postcode'} & ${labels.wasteType || 'waste type'}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              className="form-input"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value.toUpperCase())}
              placeholder="Postcode"
              aria-label={labels.postcode || 'Postcode'}
            />
            <select className="form-input" value={waste} onChange={(e) => (setWaste(e.target.value), setSkipId(null))} aria-label={labels.wasteType || 'Waste type'}>
              {wasteTypes.map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>
          </div>
        </Step>
        <Step n={2} title={labels.skip || 'Choose your skip'}>
          <div className="grid gap-4 sm:grid-cols-3">
            {skips.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSkipId(s.id)}
                className={cn(
                  'border-2 bg-tertiary/5 p-4 text-left transition-all',
                  skipId === s.id ? 'border-primary bg-white shadow-xl' : 'border-transparent hover:border-tertiary/20',
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {s.image ? <img src={s.image} alt="" className="mb-3 h-32 w-full object-contain" /> : null}
                <span className="block font-bold">{s.title}</span>
                {s.price != null ? <span className="block text-xl font-bold text-primary">{formatPrice(s.price)}</span> : null}
              </button>
            ))}
          </div>
        </Step>
        <Step n={3} title={labels.permit || 'Will the skip go on the road?'}>
          <div className="grid gap-2">
            <label className="flex items-center gap-3">
              <input type="radio" name="permit" checked={permitId === null} onChange={() => setPermitId(null)} className="accent-primary" />
              {labels.noPermit || 'No permit needed'}
            </label>
            {permits.map((p) => (
              <label key={p.id} className="flex items-center gap-3">
                <input type="radio" name="permit" checked={permitId === p.id} onChange={() => setPermitId(p.id)} className="accent-primary" />
                <span className="flex-1">{p.title}</span>
                <span className="font-semibold">{formatPrice(p.price)}</span>
              </label>
            ))}
          </div>
          {extraItems.length ? (
            <>
              <p className="mb-2 mt-6 font-bold">{labels.extras || 'Anything extra to collect?'}</p>
              <div className="grid gap-2">
                {extraItems.map((e) => (
                  <label key={e.id} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={extras.includes(e.id)}
                      onChange={(ev) => setExtras(ev.target.checked ? [...extras, e.id] : extras.filter((x) => x !== e.id))}
                      className="accent-primary"
                    />
                    <span className="flex-1">{e.title}</span>
                    <span className="font-semibold">{formatPrice(e.price)}</span>
                  </label>
                ))}
              </div>
            </>
          ) : null}
        </Step>
        <Step n={4} title={labels.details || 'Your details'}>
          {skip ? (
            <FormRenderer form={form} extraData={extraData} />
          ) : (
            <p className="bg-secondary/40 p-4 font-semibold">Please choose a skip first.</p>
          )}
        </Step>
      </div>
      <aside className="lg:w-1/3">
        <div className="sticky top-40 bg-tertiary p-8 text-white">
          <p className="mb-4 text-2xl font-bold">Your booking</p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt>Postcode</dt>
              <dd className="font-semibold">{postcode || '–'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Waste type</dt>
              <dd className="font-semibold">{waste || '–'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{skip?.title || 'Skip'}</dt>
              <dd className="font-semibold">{skip ? formatPrice(skip.price) : '–'}</dd>
            </div>
            {permit ? (
              <div className="flex justify-between gap-4">
                <dt>{permit.title}</dt>
                <dd className="font-semibold">{formatPrice(permit.price)}</dd>
              </div>
            ) : null}
            {chosenExtras.map((e) => (
              <div key={e.id} className="flex justify-between gap-4">
                <dt>{e.title}</dt>
                <dd className="font-semibold">{formatPrice(e.price)}</dd>
              </div>
            ))}
          </dl>
          <p className="mb-2 mt-6 flex justify-between border-t border-dashed border-white/50 pt-4 text-xl font-bold">
            <span>Estimated total</span>
            <span className="text-secondary">{formatPrice(total)}</span>
          </p>
          {labels.priceNote ? <p className="mb-0 text-xs opacity-80">{labels.priceNote}</p> : null}
        </div>
      </aside>
    </div>
  )
}
