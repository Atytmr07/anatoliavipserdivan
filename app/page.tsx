import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Pricing from '@/components/Pricing'
import Gallery from '@/components/Gallery'
import Testimonial from '@/components/Testimonial'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'
import Divider from '@/components/Divider'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Anatolia VIP Serdivan | Sakarya Güzellik & Bakım Salonu',
  description:
    "Serdivan'da VIP güzellik salonu. Lazer epilasyon, bölgesel incelme, cilt bakımı, Dubai ışıltısı, manikür-pedikür ve saç tasarımı. Randevu: 0552 363 54 04.",
  alternates: { canonical: SITE.url },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Anatolia VIP Serdivan | Sakarya Güzellik & Bakım Salonu',
    description:
      "Serdivan'da VIP güzellik salonu. Lazer epilasyon, bölgesel incelme, cilt bakımı, Dubai ışıltısı, manikür-pedikür ve saç tasarımı. Randevu: 0552 363 54 04.",
    images: [
      {
        url: '/images/og-anatolia-vip-serdivan.jpg',
        width: 1200,
        height: 630,
        alt: 'Anatolia VIP Serdivan — Bir Güzellik Yap.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anatolia VIP Serdivan | Sakarya Güzellik & Bakım Salonu',
    description:
      "Serdivan'da VIP güzellik salonu. Lazer epilasyon, bölgesel incelme, cilt bakımı, Dubai ışıltısı, manikür-pedikür ve saç tasarımı. Randevu: 0552 363 54 04.",
    images: ['/images/og-anatolia-vip-serdivan.jpg'],
  },
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Pricing />
        <Gallery />
        <Testimonial />
        <About />
        <Divider className="bg-canvas py-10" />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  )
}
