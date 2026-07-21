import type { Metadata, Viewport } from 'next'
import { Cinzel, Cormorant_Garamond, Jost } from 'next/font/google'
import MotionProvider from '@/components/MotionProvider'
import { SITE } from '@/lib/site'
import './globals.css'

/* --- Tipografi ------------------------------------------------------------ */
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

/* --- SEO ------------------------------------------------------------------ */
const TITLE = 'Anatolia VIP Serdivan | Sakarya Güzellik & Bakım Salonu'
const DESCRIPTION =
  "Serdivan'da VIP güzellik salonu. Lazer epilasyon, bölgesel incelme, cilt bakımı, Dubai ışıltısı, manikür-pedikür ve saç tasarımı. Randevu: 0552 363 54 04."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  generator: 'Next.js',
  keywords: [
    'Serdivan güzellik salonu',
    'Sakarya güzellik merkezi',
    'lazer epilasyon Serdivan',
    'bölgesel incelme Sakarya',
    'EMS bölgesel incelme',
    'G5 bölgesel incelme',
    'cilt bakımı Serdivan',
    'Dubai ışıltısı',
    'manikür pedikür Serdivan',
    'kuaför Serdivan',
    'ombre boya Sakarya',
    'Anatolia VIP Serdivan',
  ],
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/images/og-anatolia-vip-serdivan.jpg',
        width: 1200,
        height: 630,
        alt: 'Anatolia VIP Serdivan — Bir Güzellik Yap. Sakarya Serdivan VIP güzellik salonu.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/og-anatolia-vip-serdivan.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'beauty',
}

export const viewport: Viewport = {
  themeColor: '#0E0D0B',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

/* --- Yapısal veri (JSON-LD) ----------------------------------------------- */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': `${SITE.url}/#beautysalon`,
  name: SITE.name,
  alternateName: SITE.legalName,
  description: DESCRIPTION,
  slogan: SITE.slogan,
  url: SITE.url,
  telephone: SITE.phoneIntl,
  image: `${SITE.url}/images/og-anatolia-vip-serdivan.jpg`,
  priceRange: '₺₺₺',
  currenciesAccepted: 'TRY',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.district,
    addressRegion: SITE.address.city,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: [
    { '@type': 'Place', name: 'Serdivan' },
    { '@type': 'Place', name: 'Sakarya' },
  ],
  sameAs: [SITE.instagram, SITE.instagramKuafor],
  openingHours: 'Mo-Su 10:00-19:30',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '19:30',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'VIP Bakım Menüsü',
    itemListElement: [
      'EMS Bölgesel İncelme',
      'G5 Bölgesel İncelme',
      'Yüz Germe & Gıdı Toparlama',
      'Tüm Vücut Lazer Epilasyon',
      'Cilt Bakımı',
      'Dubai Işıltısı',
      'Manikür & Pedikür',
      'Saç Kesim',
      'Ombre & Boya',
      'Masaj',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="tr"
      className={`${cinzel.variable} ${jost.variable} ${cormorant.variable}`}
    >
      <head>
        <link rel="canonical" href={SITE.url} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-canvas font-body text-ivory antialiased">
        {/* İnce film grenli doku katmanı */}
        <div className="grain-overlay" aria-hidden="true" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
