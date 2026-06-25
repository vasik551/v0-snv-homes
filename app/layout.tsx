import React from "react"
import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { RegisterServiceWorker } from './register-sw'
import { fontDisplay, fontSans } from './fonts'
import './globals.css'

const SITE_URL = 'https://snvhomes.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SNV Homes | Luxury Holiday Homes & Property Management',
  description: 'Premium holiday homes with indoor heated pools, games rooms and exceptional facilities — plus hands-off short-let management for property owners.',
  generator: 'v0.app',
  keywords: ['luxury holiday homes', 'short-let management', 'serviced accommodation', 'property management', 'holiday lets', 'SNV Homes'],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: 'SNV Homes',
    title: 'SNV Homes | Luxury Holiday Homes & Property Management',
    description: 'Premium holiday homes with exceptional facilities — and hands-off short-let management for property owners.',
    images: [{ url: '/images/hero-pool.jpeg', width: 1200, height: 630, alt: 'SNV Homes luxury holiday home with indoor pool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SNV Homes | Luxury Holiday Homes & Property Management',
    description: 'Premium holiday homes with exceptional facilities — and hands-off short-let management for property owners.',
    images: ['/images/hero-pool.jpeg'],
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SNV Homes',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1410',
  width: 'device-width',
  initialScale: 1,
}

// Sitewide structured data for SNV Homes Ltd (Companies House #16290515).
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'SNV Homes',
  legalName: 'SNV Homes Ltd',
  description: 'Luxury holiday homes and hands-off short-let property management.',
  url: SITE_URL,
  logo: `${SITE_URL}/images/snvlogo-removebg-preview.png`,
  image: `${SITE_URL}/images/hero-pool.jpeg`,
  telephone: '+441494341443',
  email: 'spencer@snvhomes.com',
  priceRange: '££££',
  areaServed: ['Windsor', 'Hertfordshire', 'Buckinghamshire', 'Thames Valley'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '20 Wenlock Road',
    addressLocality: 'London',
    postalCode: 'N1 7GU',
    addressCountry: 'GB',
  },
  identifier: {
    '@type': 'PropertyValue',
    name: 'Companies House',
    value: '16290515',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c') }}
        />
        <RegisterServiceWorker />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
