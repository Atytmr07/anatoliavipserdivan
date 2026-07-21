/**
 * Anatolia VIP Serdivan — merkezi işletme verisi.
 * Telefon, adres, fiyat gibi bilgiler yalnızca burada güncellenir.
 */

export const SITE = {
  name: 'Anatolia VIP Serdivan',
  legalName: 'Anatolia Kuaför & Güzellik',
  wordmark: 'ANATOLIA',
  tagline: 'VIP SERDİVAN',
  slogan: 'Bir Güzellik Yap.',
  url: 'https://anatoliavipserdivan.com',
  phoneDisplay: '0552 363 54 04',
  phoneHref: 'tel:+905523635404',
  phoneIntl: '+90 552 363 54 04',
  whatsapp:
    "https://wa.me/905523635404?text=Merhaba%2C%20Anatolia%20VIP%20Serdivan'dan%20randevu%20almak%20istiyorum.",
  instagram: 'https://www.instagram.com/anatoliavipserdivann/',
  instagramHandle: '@anatoliavipserdivann',
  instagramKuafor: 'https://www.instagram.com/anatoliavipserdivan_kuafor/',
  instagramKuaforHandle: '@anatoliavipserdivan_kuafor',
  followers: '3.200+ takipçi',
  hours: 'Her gün 10:00–19:30',
  hoursLong: 'Hafta içi & hafta sonu — her gün 10:00–19:30',
  address: {
    street: 'İstiklal Mahallesi, Bağlar Caddesi No: 93/C',
    district: 'Serdivan',
    city: 'Sakarya',
    country: 'TR',
    postalCode: '54100',
    short: 'Serdivan, Bağlar Caddesi',
    full: 'İstiklal Mahallesi, Bağlar Caddesi No: 93/C, Serdivan / Sakarya',
  },
  mapEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent(
      'İstiklal Mahallesi Bağlar Caddesi No 93/C Serdivan Sakarya'
    ) +
    '&hl=tr&z=16&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'İstiklal Mahallesi Bağlar Caddesi No 93/C Serdivan Sakarya'
    ),
} as const

export const NAV_LINKS = [
  { label: 'Anasayfa', href: '#hero' },
  { label: 'Hizmetler', href: '#hizmetler' },
  { label: 'Fiyatlar', href: '#fiyatlar' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'İletişim', href: '#iletisim' },
] as const

/** Fiyat listesi — salonun kendi menüsündeki gerçek fiyatlar. */
export const PRICES: {
  service: string
  price: string
  note?: string
  onRequest?: boolean
}[] = [
  { service: 'EMS Bölgesel İncelme', price: '3.000₺' },
  { service: 'G5 Bölgesel İncelme', price: '2.000₺' },
  { service: 'Yüz Germe & Gıdı Toparlama', price: '2.000₺' },
  { service: 'Tüm Vücut Lazer Epilasyon', price: '6.000₺' },
  {
    service: '3 Seans Cilt Bakımı + 2 Seans Dubai Işıltısı',
    price: '5.000₺',
  },
  { service: 'Manikür & Pedikür', price: '999₺' },
  {
    service: 'Saç Kesim / Ombre & Boya / Masaj',
    price: "WhatsApp'tan güncel fiyat alın",
    note: 'Kişiye özel danışmanlık ile belirlenir',
    onRequest: true,
  },
]
