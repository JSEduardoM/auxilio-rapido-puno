import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Auxilio Rápido Agro',
    short_name: 'Auxilio Rápido',
    description:
      'Primeros auxilios para el campo, el taller agroindustrial, la escuela y la casa. Funciona sin conexión.',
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
