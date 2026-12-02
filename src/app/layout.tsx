import type { ReactElement } from 'react'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Cursor } from '~/components/cursor.client'
import { ScrollProgress } from '~/components/scroll-progress.client'
import { TopBanner } from '~/components/top-banner.client'
import './globals.css'

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const siteUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Patricia Bayona — Senior Product Manager · B2B Platforms · UX & AI',
    template: '%s — Patricia Bayona',
  },
  description:
    "Portfolio of Patricia Bayona Bultó — Senior Product Manager who takes B2B products from zero to scale. Built LINK Mobility's MyLINK portal (25,700+ users, 6 markets) and co-founded Alqua (2M€+ raised).",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Patricia Bayona',
    title: 'Patricia Bayona — Senior Product Manager · B2B Platforms · UX & AI',
    description:
      "Portfolio of Patricia Bayona Bultó — Senior Product Manager who takes B2B products from zero to scale. Built LINK Mobility's MyLINK portal (25,700+ users, 6 markets) and co-founded Alqua (2M€+ raised).",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Patricia Bayona — Senior Product Manager · B2B Platforms · UX & AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patricia Bayona — Senior Product Manager · B2B Platforms · UX & AI',
    description:
      "Portfolio of Patricia Bayona Bultó — Senior Product Manager who takes B2B products from zero to scale. Built LINK Mobility's MyLINK portal (25,700+ users, 6 markets) and co-founded Alqua (2M€+ raised).",
    images: ['/opengraph-image'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): ReactElement {
  return (
    <html lang="en" className={`${jakartaSans.variable} ${cormorant.variable}`}>
      <body suppressHydrationWarning className="font-sans min-h-screen flex flex-col">
        <TopBanner />
        <Cursor />
        <ScrollProgress />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
