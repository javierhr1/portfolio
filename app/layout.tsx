import type { Metadata, Viewport } from 'next'
import { Geist, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'javierh3r@dev ~ portfolio',
  description:
    'Portafolio interactivo de Javier Hernández — Full-Stack Developer.',
  metadataBase: new URL('https://javierh3r.dev'),
  openGraph: {
    title: 'Javier Hernández — Full-Stack Developer',
    description:
      'Desarrollador Full Stack especializado en desarrollo web y móvil, APIs REST y arquitecturas escalables.',
    url: 'https://javierh3r.dev',
    siteName: 'javierh3r@dev ~ portfolio',
    locale: 'es_PA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Javier Hernández — Full-Stack Developer',
    description:
      'Desarrollador Full Stack especializado en desarrollo web y móvil, APIs REST y arquitecturas escalables.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1a2e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`dark bg-background ${geistSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
