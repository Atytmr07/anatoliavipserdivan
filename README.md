# ANATOLİA VİP SERDİVAN

VIP güzellik & bakım salonu web sitesi — **Serdivan / Sakarya**.
Slogan: _"Bir Güzellik Yap."_

Koyu zemin üzerinde metalik altın aksanlı, mobil öncelikli, tek sayfalık
tanıtım ve randevu sitesi. Randevu akışı tamamen **WhatsApp** üzerinden
ilerler — ödeme veya rezervasyon altyapısı yoktur.

---

## Teknoloji

| | |
|---|---|
| Çatı | Next.js 14 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS v3 |
| Animasyon | Framer Motion |
| İkonlar | lucide-react |
| Yazı tipleri | Cinzel · Jost · Cormorant Garamond (`next/font`) |

## Çalıştırma

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # üretim derlemesi
npm start       # üretim sunucusu
```

---

## Sık güncellenen bilgiler

Telefon, adres, çalışma saatleri, Instagram ve **fiyatlar** tek bir yerde
tutulur:

### 📄 `lib/site.ts`

- `SITE` — telefon, WhatsApp bağlantısı, adres, saatler, Instagram
- `PRICES` — fiyat listesi
- `NAV_LINKS` — menü bağlantıları

Fiyat değiştirmek için sadece `lib/site.ts` içindeki `PRICES` dizisini
düzenlemek yeterlidir; hem menü hem fiyat tablosu otomatik güncellenir.

### 🖼️ Görseller

Tüm görseller şu an **yer tutucudur**. Değiştirme talimatları:
[`public/images/README.md`](public/images/README.md)

---

## Bölümler

| Bölüm | Dosya | Çapa |
|---|---|---|
| Menü / Navigasyon | `components/Navbar.tsx` | — |
| Açılış | `components/Hero.tsx` | `#hero` |
| Hizmetler | `components/Services.tsx` | `#hizmetler` |
| Fiyatlar | `components/Pricing.tsx` | `#fiyatlar` |
| Galeri | `components/Gallery.tsx` | `#galeri` |
| Yorumlar | `components/Testimonial.tsx` | `#yorumlar` |
| Hakkımızda | `components/About.tsx` | `#hakkimizda` |
| İletişim + Harita | `components/Contact.tsx` | `#iletisim` |
| Alt bilgi | `components/Footer.tsx` | — |
| WhatsApp butonu (mobil) | `components/WhatsAppFab.tsx` | — |

Ortak parçalar: `FlowerMark` (logo çiçeği), `Wordmark` (❋ ANATOLIA
kilidi), `SectionHeading`, `Divider`, `MotionProvider`.

---

## Tasarım sistemi

| Rol | Değer |
|---|---|
| Zemin | `#0E0D0B` |
| Yüzey / Panel | `#1A1917` / `#211F1B` |
| Ana metin (fildişi) | `#F3EEE3` |
| İkincil metin | `#A79F8F` |
| Altın | `#C29539` (varak: `#E8C86B` → `#C29539` → `#9A7628`) |
| Saç teli çizgi | `rgba(194,149,57,0.25)` |

CSS değişkenleri `app/globals.css` içinde tanımlıdır.

---

## SEO

- `lang="tr"`, canonical, Open Graph + Twitter kartları
- `BeautySalon` tipinde JSON-LD (adres, telefon, Instagram, her gün
  10:00–19:30 çalışma saatleri)
- Tüm görsellerde Türkçe `alt`, tüm etkileşimli ögelerde `aria-label`

> **Not:** Sitede hiçbir yerde ortalama yıldız puanı gösterilmez ve
> JSON-LD içinde `aggregateRating` **yoktur** — bu bilinçli bir tercihtir.

### Yayına almadan önce

`lib/site.ts` içindeki `url` alanını gerçek alan adıyla değiştirin
(şu an `https://anatoliavipserdivan.com`). Bu değer canonical, Open Graph
ve JSON-LD bağlantılarını besler.

---

## Erişilebilirlik & mobil

- Mobilde tam ekran hamburger menü: gövde kaydırma kilidi, `Escape` ile
  kapanma, boş alana dokunarak kapanma, `AnimatePresence` ile giriş/çıkış
- Tüm dokunma hedefleri ≥ 44 px
- 375 / 768 / 1280 / 1920 px genişliklerde yatay kaydırma yoktur
- `prefers-reduced-motion` desteklenir — hareket kapatıldığında yalnızca
  opaklık geçişleri kalır

---

## İletişim

**Anatolia VIP Serdivan** · Anatolia Kuaför & Güzellik
İstiklal Mahallesi, Bağlar Caddesi No: 93/C, Serdivan / Sakarya
Telefon / WhatsApp: **0552 363 54 04** · Her gün 10:00–19:30
Instagram: [@anatoliavipserdivann](https://www.instagram.com/anatoliavipserdivann/) ·
[@anatoliavipserdivan_kuafor](https://www.instagram.com/anatoliavipserdivan_kuafor/)
