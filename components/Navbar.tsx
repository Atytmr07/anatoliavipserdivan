'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Menu, MessageCircle, Phone, X } from 'lucide-react'
import Wordmark from './Wordmark'
import FlowerMark from './FlowerMark'
import { NAV_LINKS, SITE } from '@/lib/site'
import { goldSpring, LUXE_EASE } from '@/lib/motion'

export default function Navbar() {
  /** Menünün TEK kaynağı — açık/kapalı durumu yalnızca burada tutulur. */
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('#hero')

  /* --- Kaydırma durumu: 40px sonrası navbar zemin + altın saç teli kazanır --- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* --- Menü açıkken sayfa kaydırmasını kilitle, kapanınca eski haline döndür --- */
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  /* --- Escape tuşu menüyü kapatır --- */
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  /* --- Aktif bölümü izle (masaüstü ve mobil bağlantı vurgusu) --- */
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /**
   * Bağlantıya dokunulduğunda: ÖNCE menüyü kapat, SONRA yumuşak kaydır.
   * Çift rAF, gövde kaydırma kilidi kalktıktan sonra kaydırmayı garantiler.
   */
  const goTo = useCallback((href: string) => {
    setOpen(false)

    const scroll = () => {
      if (href === '#hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      document
        .getElementById(href.slice(1))
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    requestAnimationFrame(() => requestAnimationFrame(scroll))
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ease-luxe ${
        scrolled
          ? 'border-b border-b-[rgba(194,149,57,0.25)] bg-canvas/85 backdrop-blur-md'
          : 'border-b border-b-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Ana menü"
        className="container-luxe flex h-[72px] items-center justify-between gap-4 lg:h-[84px]"
      >
        {/* Marka kilidi */}
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault()
            goTo('#hero')
          }}
          aria-label="Anatolia VIP Serdivan — anasayfa"
          className="shrink-0"
        >
          <Wordmark showTagline size="md" />
        </a>

        {/* Masaüstü bağlantıları */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => {
                  event.preventDefault()
                  goTo(link.href)
                }}
                aria-current={active === link.href ? 'true' : undefined}
                className={`relative py-2 font-body text-[13px] uppercase tracking-[0.16em] transition-colors duration-300 hover:text-gold-light ${
                  active === link.href ? 'text-gold-light' : 'text-ivory/85'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-luxe ${
                    active === link.href ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Masaüstü CTA */}
        <motion.a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp üzerinden randevu al"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={goldSpring}
          className="btn-gold hidden !min-h-[46px] !px-6 !text-[12px] lg:inline-flex"
        >
          Randevu Al
        </motion.a>

        {/* Mobil hamburger — 48×48 dokunma hedefi */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menüyü aç"
          aria-expanded={open}
          aria-controls="mobil-menu"
          className="flex h-12 w-12 shrink-0 items-center justify-center border border-hairline text-gold transition-colors duration-300 hover:border-gold hover:text-gold-light lg:hidden"
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </nav>

      {/* ================= TAM EKRAN MOBİL MENÜ ================= */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobil-menu"
            key="mobil-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXE_EASE }}
            className="fixed inset-0 z-[60] bg-canvas lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
            onClick={(event) => {
              // Boş bir alana dokunuş menüyü kapatır; bağlantı ve
              // butonlara dokunuş kendi işini yapmaya devam eder.
              if (!(event.target as HTMLElement).closest('a, button')) {
                setOpen(false)
              }
            }}
          >
            {/* İnce altın çerçeve motifi */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-hairline"
            />

            <div className="relative z-10 flex h-full flex-col overflow-y-auto px-7 pb-10 pt-6">
              {/* Üst satır: marka + kapat */}
              <div className="flex items-start justify-between">
                <Wordmark showTagline size="md" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Menüyü kapat"
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-hairline text-gold transition-colors duration-300 hover:border-gold hover:text-gold-light"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              {/* Bağlantılar */}
              <ul className="flex flex-1 flex-col items-center justify-center gap-1 py-10">
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: LUXE_EASE,
                      delay: 0.08 + index * 0.07,
                    }}
                    className="w-full text-center"
                  >
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault()
                        goTo(link.href)
                      }}
                      className={`block py-2.5 font-display text-3xl uppercase tracking-[0.1em] transition-colors duration-300 ${
                        active === link.href ? 'text-gold-light' : 'text-ivory'
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Alt bilgi + CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: LUXE_EASE,
                  delay: 0.08 + NAV_LINKS.length * 0.07,
                }}
                className="flex flex-col items-center gap-5"
              >
                <FlowerMark className="h-5 w-5" />

                <a
                  href={SITE.phoneHref}
                  aria-label={`Telefonla ara: ${SITE.phoneDisplay}`}
                  className="flex min-h-[44px] items-center gap-2.5 font-body text-lg tracking-[0.08em] text-ivory transition-colors duration-300 hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>

                <p className="flex items-center gap-2.5 font-body text-sm tracking-[0.08em] text-muted">
                  <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                  {SITE.hours}
                </p>

                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  aria-label="WhatsApp üzerinden randevu al"
                  className="btn-gold w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp&apos;tan Randevu
                </a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
