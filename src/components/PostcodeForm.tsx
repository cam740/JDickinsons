'use client'

import { useRouter } from 'next/navigation'
import { type FormEvent, useState } from 'react'

import { cn } from '@/lib/utils'

import { ArrowUpRight } from './Icons'

export type PostcodeFormLabels = {
  postcodeLabel?: string | null
  postcodePlaceholder?: string | null
  error?: string | null
  wasteTypeLabel?: string | null
  wasteTypePlaceholder?: string | null
  buttonLabel?: string | null
  wasteTypes?: { label: string; id?: string | null }[] | null
  bookingPage?: string | null
}

const POSTCODE = /^([Gg][Ii][Rr] ?0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9][A-Za-z]?)))) ?[0-9][A-Za-z]{2})$/

/** Postcode + waste type form from the heroes. Sends visitors to the booking request page. */
export function PostcodeForm({ labels, className, light = true }: { labels: PostcodeFormLabels; className?: string; light?: boolean }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const postcode = String(fd.get('postcode') || '').trim().toUpperCase()
    const waste = String(fd.get('waste_type') || '')
    if (!POSTCODE.test(postcode)) return setError(labels.error || 'Please enter a valid UK postcode')
    setError(null)
    const qs = new URLSearchParams({ postcode, waste_type: waste })
    router.push(`${labels.bookingPage || '/checkout'}?${qs}`)
  }
  const labelCls = cn('mb-2 block font-semibold', light ? 'text-white' : 'text-tertiary')
  return (
    <form onSubmit={onSubmit} className={cn('mx-auto w-full max-w-[1000px] text-left', className)} noValidate>
      <div className="flex flex-col items-end gap-x-10 gap-y-3 lg:flex-row">
        <label className="w-full">
          <span className={labelCls}>{labels.postcodeLabel || 'Delivery Postcode:*'}</span>
          <input
            className="form-input !bg-white !py-4"
            name="postcode"
            required
            autoComplete="postal-code"
            placeholder={labels.postcodePlaceholder || 'Postcode'}
            onInput={(e) => (e.currentTarget.value = e.currentTarget.value.toUpperCase())}
          />
        </label>
        <label className="w-full">
          <span className={labelCls}>{labels.wasteTypeLabel || 'Waste Type*'}</span>
          <select className="form-input !bg-[#f3f4f6] !py-4" name="waste_type" required defaultValue="">
            <option value="" disabled>
              {labels.wasteTypePlaceholder || 'Choose waste type'}
            </option>
            {(labels.wasteTypes || []).map((w) => (
              <option key={w.id || w.label} value={w.label}>
                {w.label}
              </option>
            ))}
          </select>
        </label>
        <div className="mt-3 w-full lg:mt-auto">
          <button type="submit" className="button button--yellow !w-full !py-4">
            <span>{labels.buttonLabel || 'Get a price'}</span>
            <ArrowUpRight />
          </button>
        </div>
      </div>
      {error ? (
        <p className="mb-0 mt-4 rounded-[10px] bg-white/90 px-3 py-3 text-center font-semibold text-tertiary">{error}</p>
      ) : null}
    </form>
  )
}
