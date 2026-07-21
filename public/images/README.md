# Görseller — Yer Tutucular

Bu klasördeki tüm `.jpg` dosyaları **geçici yer tutuculardır**. Üzerlerinde
"YER TUTUCU GÖRSEL" yazısı görünür. Salonun gerçek fotoğraflarıyla
değiştirilmesi gerekir.

## Nasıl değiştirilir?

Kendi fotoğrafını **aynı dosya adıyla** bu klasöre kopyala — kodda hiçbir
değişiklik yapman gerekmez.

| Dosya | Kullanıldığı yer | Önerilen ölçü | Yön |
|---|---|---|---|
| `hero-salon.jpg` | Ana sayfa açılış arka planı | 1920 × 1280 | Yatay |
| `galeri-1.jpg` | Galeri — "Cilt Bakımı" | 1000 × 1250 | Dikey |
| `galeri-2.jpg` | Galeri — "Saç" | 1600 × 1100 | Yatay |
| `galeri-3.jpg` | Galeri — "Lazer" | 1100 × 1100 | Kare |
| `galeri-4.jpg` | Galeri — "Manikür" | 1100 × 1100 | Kare |
| `galeri-5.jpg` | Galeri — "Dubai Işıltısı" | 1100 × 1100 | Kare |
| `galeri-6.jpg` | Galeri — geniş "Salon" şeridi | 1920 × 600 | Panoramik |
| `og-anatolia-vip-serdivan.jpg` | WhatsApp/Instagram/Google paylaşım önizlemesi | 1200 × 630 | Yatay |

## İpuçları

- **Koyu tonlu fotoğraflar** seçin; site koyu zeminli olduğu için altın
  yazılar koyu görsellerin üzerinde çok daha iyi okunur.
- Açılış görseli (`hero-salon.jpg`) üzerine zaten koyu bir katman
  uygulanır, o yüzden parlak bir fotoğraf da kullanılabilir.
- Dosya boyutunu 500 KB altında tutun (Next.js ayrıca otomatik
  optimize eder).
- `.webp` kullanmak isterseniz dosya adlarını değiştirip
  `components/Hero.tsx` ve `components/Gallery.tsx` içindeki uzantıları
  güncellemeniz yeterli.

## Alternatif metinler (SEO)

Fotoğrafları değiştirdikten sonra `components/Gallery.tsx` içindeki `alt`
metinlerini gerçek içeriğe göre güncelleyin — Google görsel aramasında ve
ekran okuyucularda bu metinler kullanılır.
