'use client'

import { useState } from 'react'

import { Media } from '@/components/Media'
import { youtubeId } from '@/lib/utils'

/** Poster image with the pulsing play button; loads the YouTube player on click. */
export function VideoEmbed({ url, poster }: { url: string; poster?: unknown }) {
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(url)
  if (!id) return null
  return (
    <div className="video relative h-0 w-full overflow-hidden pb-[56.25%]">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 h-full w-full" aria-label="Play video">
          {poster ? (
            <Media resource={poster} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />
          )}
          <span className="play-button">
            <span />
          </span>
        </button>
      )}
    </div>
  )
}
