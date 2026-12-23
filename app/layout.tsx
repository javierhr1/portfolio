import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ui } from '@/lib/i18n'
import { bootScript } from '@/lib/preferences'
import { getLang } from './lang'
import './globals.css'
import '@/components/horizon/hero.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  const { title, description } = ui[lang]
  return {
    title,
    description,
    metadataBase: new URL('https://javierh3r.dev'),
    alternates: { canonical: '/' },
    openGraph: {
      title,
      description,
      url: '/',
      siteName: 'Javier Hernández',
      locale: lang === 'es' ? 'es_PA' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // El script de arranque añade data-theme y data-phase antes de hidratar.
    <html
      lang={await getLang()}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
