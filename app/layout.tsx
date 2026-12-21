import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Auxilio Rápido Puno | Primeros auxilios para el altiplano, la ceja de selva y la escuela',
  description:
    'Guía interactiva de primeros auxilios adaptada al Perú y a Puno: soroche, hipotermia, agroquímicos, jergón, ahogamiento en el Titicaca, RCP, triaje, botiquín, ficha ICE y directorio de hospitales de Puno, Juliaca y Ayaviri. Funciona sin conexión.',
  applicationName: 'Auxilio Rápido Puno',
  generator: 'v0.app',
  keywords: [
    'primeros auxilios',
    'Puno',
    'Perú',
    'soroche',
    'mal de altura',
    'hipotermia',
    'protocolo P.A.S.',
    'RCP',
    'agroquímicos',
    'Lago Titicaca',
    'SAMU 106',
    'botiquín',
    'ficha ICE',
    'salud escolar',
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Auxilio Puno',
  },
  icons: {
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0f5132',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
