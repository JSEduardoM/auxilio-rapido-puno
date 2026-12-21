import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Auxilio Rápido Puno',
    short_name: 'Auxilio Puno',
    description:
      'Primeros auxilios para la realidad de Puno y del Perú: altura, frío, chacra, ceja de selva, escuela y casa. Funciona sin conexión.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f7f2',
    theme_color: '#0f5132',
    lang: 'es',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}
