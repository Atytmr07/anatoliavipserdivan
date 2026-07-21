import { Clock, Instagram, MapPin, Phone } from 'lucide-react'
import FlowerMark from './FlowerMark'
import { NAV_LINKS, SITE } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-canvas">
      {/* Üst altın saç teli */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />

      <div className="container-luxe pb-10 pt-20 sm:pt-24">
        {/* Marka kilidi */}
        <div className="flex flex-col items-center text-center">
          <FlowerMark className="h-10 w-10 sm:h-12 sm:w-12" />
          <p className="mt-5 font-display text-5xl font-bold leading-none tracking-[0.2em] text-foil sm:text-7xl lg:text-8xl">
            ANATOLIA
          </p>
          <p className="flourish mt-5 text-xl text-gold/90 sm:text-2xl">
            {SITE.slogan}
          </p>
        </div>

        <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

        {/* Sütunlar */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {/* Hızlı menü */}
          <nav aria-label="Alt menü">
            <h2 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold">
              Menü
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={`${link.label} bölümüne git`}
                    className="inline-flex min-h-[28px] items-center text-[15px] text-muted transition-colors duration-300 hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* İletişim */}
          <div>
            <h2 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold">
              İletişim
            </h2>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold/80"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <a
                  href={SITE.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adresi Google Haritalar'da aç"
                  className="text-[15px] leading-[1.7] text-muted transition-colors duration-300 hover:text-gold-light"
                >
                  {SITE.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold/80"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <a
                  href={SITE.phoneHref}
                  aria-label={`Telefonla ara: ${SITE.phoneDisplay}`}
                  className="text-[15px] text-muted transition-colors duration-300 hover:text-gold-light"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold/80"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <span className="text-[15px] text-muted">{SITE.hours}</span>
              </li>
              <li className="flex gap-3">
                <Instagram
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold/80"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram sayfamızı ziyaret edin"
                  className="text-[15px] text-muted transition-colors duration-300 hover:text-gold-light"
                >
                  {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Salon notu */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold">
              Salon
            </h2>
            <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.8] text-muted">
              {SITE.legalName} — Serdivan&apos;da VIP hizmet anlayışıyla lazer
              epilasyon, bölgesel incelme, cilt bakımı ve saç tasarımı.
            </p>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp üzerinden randevu al"
              className="btn-gold mt-6 w-full !min-h-[48px] !text-[12px] sm:w-auto"
            >
              Randevu Al
            </a>
          </div>
        </div>

        {/* Alt şerit */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-hairline pt-7 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-[13px] tracking-[0.06em] text-muted">
            © 2026 Anatolia VIP Serdivan · Serdivan, Sakarya
          </p>
          <p className="text-[13px] tracking-[0.06em] text-muted">
            Randevu:{' '}
            <a
              href={SITE.phoneHref}
              aria-label={`Randevu için ara: ${SITE.phoneDisplay}`}
              className="text-gold transition-colors duration-300 hover:text-gold-light"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
