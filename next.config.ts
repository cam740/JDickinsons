import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

import { getServerURL } from './src/lib/serverURL'

const nextConfig: NextConfig = {
  // Inline the resolved site URL so client components (live preview) see the same origin as the server
  env: { NEXT_PUBLIC_SERVER_URL: getServerURL() },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/**' }],
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
