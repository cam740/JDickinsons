'use client'

import { type ReactNode, useState } from 'react'

import { cn } from '@/lib/utils'

/** Tab headers with the sliding red underline; one panel visible at a time. */
export function Tabs({ labels, panels }: { labels: string[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0)
  return (
    <>
      <div className="flex w-full" role="tablist">
        {labels.map((l, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={cn('tab text-sm xl:text-lg', active === i && 'is-active')}
          >
            {l}
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={i} className={cn('mt-6 lg:mt-12', active !== i && 'hidden')} role="tabpanel">
          {p}
        </div>
      ))}
    </>
  )
}
