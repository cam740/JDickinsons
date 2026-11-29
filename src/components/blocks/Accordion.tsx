'use client'

import { type ReactNode, useState } from 'react'

import { cn } from '@/lib/utils'

type Item = { id: string; title: string; content: ReactNode }

/** FAQ accordion: red-bordered rows with a plus that turns into a minus. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div>
      {items.map((it) => {
        const isOpen = open === it.id
        return (
          <div key={it.id} className="mb-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : it.id)}
              className={cn(
                'flex w-full items-center justify-between border border-primary text-left transition-colors duration-300',
                isOpen ? 'bg-primary text-white' : 'hover:bg-primary/5',
              )}
            >
              <h3 className="m-0 px-6 py-5 text-base lg:py-8">{it.title}</h3>
              <span className="relative mr-6 h-5 w-5 flex-none">
                <span className={cn('absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2', isOpen ? 'bg-white' : 'bg-primary')} />
                <span
                  className={cn(
                    'absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 transition-transform duration-300',
                    isOpen ? 'rotate-90 bg-white' : 'bg-primary',
                  )}
                />
              </span>
            </button>
            {isOpen ? <div className="my-6">{it.content}</div> : null}
          </div>
        )
      })}
    </div>
  )
}
