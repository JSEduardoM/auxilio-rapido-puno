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
  title: 'Auxilio Rápido Agro | Primeros auxilios para el campo, el taller y la escuela',
  description:
    'Guía interactiva de primeros auxilios para actividades agroindustriales y la vida diaria: protocolo P.A.S., triaje, RCP, agroquímicos, botiquín y ficha ICE. Funciona sin conexión.',
  applicationName: 'Auxilio Rápido Agro',
  generator: 'v0.app',
  keywords: [
    'primeros auxilios',
    'agroindustria',
    'protocolo P.A.S.',
    'RCP',
    'agroquímicos',
    'botiquín',
    'ficha ICE',
    'salud escolar',
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Auxilio Rápido',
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
