import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cortex | AI Psychology Companion',
    short_name: 'Cortex',
    description: 'Understand your mind with AI-powered insights and pattern recognition.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0a12',
    theme_color: '#7862ff',
    icons: [
      {
        src: 'https://picsum.photos/seed/cortex-pwa-1/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/cortex-pwa-2/512/512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
