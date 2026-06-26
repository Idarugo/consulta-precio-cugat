import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

import { ConsultaProviders } from '@/components/providers'
import { PWARegister } from '@/components/pwa-register'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Consulta Precio · Cugat',
  description:
    'Escanea el código de barras y consulta el precio de cualquier producto de Cugat al instante.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Consulta Precio',
  },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

/** Aplica el tema guardado antes del primer paint (evita parpadeo). */
const themeScript = `(function(){try{var t=localStorage.getItem('cugat:consulta:theme');var r=document.documentElement;r.classList.remove('dark','light');if(t==='dark')r.classList.add('dark');else if(t==='light')r.classList.add('light');}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <ConsultaProviders>{children}</ConsultaProviders>
        <PWARegister />
      </body>
    </html>
  )
}
