'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'

import { SmartLink } from './CMSLink'

type Group = { title: string; links: { label: string; url: string }[] }

/** "Skip Hire Near Me +" style toggles that reveal a list of local links. */
export function FooterNearMe({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="py-12">
      <div className="flex flex-wrap gap-3 lg:gap-4">
        {groups.map((g, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className={cn(
              'inline-flex items-center gap-2 border border-tertiary/20 px-2 py-1 text-sm font-semibold transition-colors',
              open === i ? 'bg-tertiary text-white' : 'hover:border-primary',
            )}
          >
            {g.title}
            <span>{open === i ? '–' : '+'}</span>
          </button>
        ))}
      </div>
      {open !== null ? (
        <div className="flex flex-wrap gap-2 pt-8 text-sm lg:gap-4">
          {groups[open].links.map((l, i) => (
            <span key={i} className="inline-flex items-center">
              <SmartLink href={l.url} className="hover:text-primary hover:underline">
                {l.label}
              </SmartLink>
              {i < groups[open].links.length - 1 ? <span className="ml-2 lg:ml-4">•</span> : null}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
