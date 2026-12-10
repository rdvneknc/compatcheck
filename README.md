# CompatCheck

Community reports on how older printers, scanners and other devices work on Windows 11, macOS and Linux.
Static site built with [Astro](https://astro.build), search by [Pagefind](https://pagefind.app), 9 languages.

## Komutlar / Commands

```bash
npm install      # bağımlılıkları kur / install dependencies
npm run dev      # yerelde geliştirme sunucusu (arama dev modunda çalışmaz)
npm run build    # siteyi dist/ klasörüne üretir + arama dizinini oluşturur
npm run preview  # üretilen siteyi yerelde aç
```

## Vercel'e yayınlama

1. Bu klasörü bir GitHub deposuna yükle.
2. Vercel › Add New › Project › depoyu seç. Framework "Astro" olarak otomatik algılanır.
3. Build Command: `npm run build` · Output Directory: `dist` (varsayılanlar).
4. Deploy'dan sonra Settings › Domains › `compatcheck.com` ekle ve Vercel'in gösterdiği DNS kayıtlarını domain sağlayıcına gir.
5. Settings › Environment Variables › `GITHUB_TOKEN` = yalnızca bu depoda "Issues: Read and write" yetkisi olan GitHub anahtarı. "Rapor ekle" formu her raporu bu depoda bir Issue olarak açar (`api/report.js`).

> Not: Vercel Hobby planı reklam/ortaklık linki gibi ticari kullanıma izin vermez. Reklam eklemeden önce Pro plana geç veya Cloudflare Pages'e taşı (aynı build ayarları).

## Nerede ne var / Where things are

| Dosya | Ne işe yarar |
|---|---|
| `src/config.ts` | Diller (aç/kapat), cihaz türleri, işletim sistemleri, rapor adresi |
| `src/data/devices.ts` | Tüm cihaz verisi. Her rapor gerçek bir kaynağa link vermeli |
| `src/i18n/ui.ts` | 9 dilde arayüz metinleri |
| `src/views/` | Sayfa şablonları (ana sayfa, cihaz, kategori, rapor formu…) |
| `src/styles/global.css` | Açık/koyu tema renkleri ve ortak stiller |
| `src/pages/[...route].astro` | Her dilde tüm sayfaları üreten tek yönlendirme dosyası |

## Veri kuralları / Data rules

- Never invent a status. No source = "No reports yet".
- Every report links to a public source (forum post, manufacturer page, verified user submission).
- Drivers are only ever linked from the manufacturer's own website.

## Yayından önce yapılacaklar / Before launch

- [ ] `src/views/TextPage.astro` içindeki Impressum ve gizlilik metinlerinde `[YOUR …]` alanlarını doldur.
- [x] Rapor formu GitHub Issues'a bağlı (`GITHUB_TOKEN` Vercel'de tanımlı olmalı).
- [ ] Google Search Console'a siteyi ekle ve `https://compatcheck.com/sitemap.xml` adresini gönder.
