'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { getServerURL } from '@/lib/serverURL'

const serverURL = getServerURL()

/**
 * Keeps the page in Payload's live preview pane in sync with the editor.
 * - RefreshRouteOnSave handles the handshake and explicit saves/publishes.
 * - While typing, Payload posts `payload-live-preview` messages; drafts autosave
 *   every ~0.8s, so we re-render shortly after typing pauses.
 */
export function LivePreviewListener() {
  const router = useRouter()

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const onMessage = (event: MessageEvent) => {
      if (serverURL && event.origin !== serverURL) return
      if (event.data?.type !== 'payload-live-preview') return
      clearTimeout(timer)
      timer = setTimeout(() => router.refresh(), 1500)
    }
    window.addEventListener('message', onMessage)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('message', onMessage)
    }
  }, [router])

  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
}
