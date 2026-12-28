# LifeGO mobil (LifeGoMobile) — A'dan Z'ye SEO, GEO, Otomasyon ve Büyüme Master Proje Dosyası

> **Amaç:** `kaynak/PROJE-SEO-GEO-REHBERI.md` (Soundguard Blueprint), `kaynak/SEO-GEO-PLAYBOOK.md` (PremiumVito Playbook) ve `lifegomobil.com` teknik denetiminin **mükerrer maddelerden arındırılmış tek ana proje planı**.  
> Tüm PHP/WordPress/TÜRSAB/VIP transfer odaklı maddeler elenmiş; uygulanabilir tüm teknik, içerik, GEO, otomasyon ve otorite stratejileri **Next.js 16 + GPS/Araç Takip Sektörüne** uyarlanmıştır.

---

## Merkezi Proje Kimliği (Tek Doğru Kaynak — NAP & Hesaplar)

| Alan | Değer |
|---|---|
| **Marka / Alternatif Adlar** | **LifeGO mobil** (`LifeGoMobile`, `LifeGO Mobil`) |
| **Yasal Unvan** | LifeGO Mobil Teknoloji ve Araç Takip Sistemleri A.Ş. |
| **Alan Adı (Canonical)** | `https://lifegomobil.com` |
| **Merkez E-posta (GSC, Bing, GA4, Lead, Dizinler)** | `lifegomobilcom@gmail.com` |
| **Kurumsal E-posta Yönlendirme Hedefi** | `info@lifegomobil.com` → `lifegomobilcom@gmail.com` (ImprovMX ücretsiz yönlendirme) |
| **Telefon** | `0 216 825 10 57` (`+90-216-825-1057`) |
| **WhatsApp** | `0 216 825 10 87` (`https://wa.me/902168251087`) |
| **Merkez Adres** | Teknopark Bulvarı, No: 12/A, Pendik, 34906 İstanbul / Türkiye |
| **IndexNow Anahtarı** | `a7f4c92e81b04d6f9e3a5c8b2d1f7e40` (`/a7f4c92e81b04d6f9e3a5c8b2d1f7e40.txt`) |
| **Yığın (Stack)** | Next.js 16.4 (Turbopack / App Router), React 19, TypeScript, Tailwind CSS 4 |
| **Ana Hedef Kategoriler** | Kablolu Araç Takip Cihazı • Kablosuz / Bataryalı Araç Takip Cihazı • Bireysel OBD Takip Cihazı • Motosiklet Takip Cihazı • Yat & Tekne Takip Cihazı • Karavan Takip Cihazı • 4G AI Araç Kamerası • U-ETDS & Kurumsal Filo Yönetimi |

---

## İki Kaynak Dosyadan Yapılan Tekilleştirme Özeti

- **Elenen / Birleştirilen Mükerrerler:** `robots.txt` kuralları, dinamik sitemap öncelikleri, canonical/OG/Twitter meta hijyeni, JSON-LD şemaları (`Organization`, `WebSite`, `Product`, `Offer`, `FAQPage`, `BreadcrumbList`, `BlogPosting`), IndexNow anlık indeksleme, günlük blog otomasyonu, WebP/AVIF görsel sıkıştırma, güvenlik başlıkları ve Google/Bing/Yandex/dizin kayıtları tek maddede birleştirildi.
- **Elenen Uyumsuz Maddeler:** PHP 7.4 polyfill'leri, JSON flat-file PHP bootstrap önbelleği, WordPress shortcode/spam temizlik scriptleri, e-ticaret sepet/hafıza kartı/çarkıfelek pop-up akışı, VIP transfer rotaları, TÜRSAB `12583` referansları, Arapça/Farsça RTL ve 10 dilli uluslararası mimari (Türkiye odaklı araç takip projesi için gereksiz; ihtiyaç doğarsa Faz 8+ opsiyonel).
- **Eklenen Sektörel Farklar:** Kablolu / Kablosuz / OBD / Fiyatlar kategori mimarisi, 81 il yerel servis SEO (doorway korumalı), BTK/KVKK/U-ETDS güven doğrulama sayfası, filoya özel yakıt tasarrufu & paket hesaplayıcı aracı, canlı Türkiye harita ve demo dönüşüm akışı.

---

## Hedef URL & Bilgi Mimarisi

```text
/                                   Ana sayfa (marka + canlı Türkiye haritası + demo + kategori girişi)
/urunler                            Tüm 9 ürün kataloğu (kategori filtresi + ?q= arama + ItemList şeması)
/urunler/[slug]                     9 adet ürün detay sayfası (Product + Offer + shipping + returnPolicy)
/arac-takip                         Genel araç takip cihazı & sistemi (money page)
/kablolu-arac-takip-cihazi          Kablolu takip hub (LG-100 Pro, LG-700, LG-800)
/kablosuz-arac-takip-cihazi         Kablosuz & bataryalı mıknatıslı hub (LG-500, LG-110 OBD)
/obd-arac-takip-cihazi              Tak-çalıştır OBD bireysel hub (LG-110)
/bireysel-arac-takip                Bireysel araç takip (money page)
/motosiklet-takip                   Motosiklet takip cihazı (LG-200 Moto)
/karavan-takip                      Karavan takip sistemi (LG-400)
/yat-ve-tekne-takip                 Yat & tekne takip sistemi (LG-300 Marine)
/mobil-kamera-sistemleri            4G AI araç kameraları (LG-600 AI)
/arac-takip-sistemi-fiyatlari       Şeffaf fiyat & paket karşılaştırma sayfası
/fiyat-hesapla                      Doğal link çeken interaktif filo/yakıt/cihaz hesaplayıcı
/cozumler & /cozumler/[slug]        8 sektörel çözüm sayfası
/iller/[sehir]                      [Faz 5] Öncelikli 9 büyükşehir yerel montaj sayfaları
/platform, /sistem-ozellikleri      Yazılım & özellik tanıtımı
/u-etds-entegrasyonu                U-ETDS mevzuat & entegrasyon hub
/api-ve-entegrasyon                 REST API / Webhook / ERP entegrasyonu
/btk-ve-kvkk-dogrulama              Resmi BTK IMEI, 6698 KVKK, U-ETDS & Garanti doğrulama
/yorumlar                           Müşteri yorumları & saha sonuçları (şeffaf politika)
/sss                                Kategori bazlı kapsamlı SSS merkezi (20 soru)
/blog & /blog/[slug]                Günlük otomatik yayınlanan SEO/GEO rehber kümeleri
/blog/yayin-takvimi                 Yalnızca iç editör takibi (noindex, sitemap dışı)
/site-haritasi                      Kullanıcı ve bot dostu HTML site haritası
/musteri-paneli                     Müşteri girişi (noindex, sitemap dışı)
/hakkimizda, /referanslar, /iletisim, /kvkk, /garanti-ve-iade, /kullanim-kosullari
/llms.txt & /llms-full.txt          AI asistan özet & tam bilgi tabanı
/api/md/[slug]                      AI ajanlar için temiz Markdown API uç noktası
/api/quote                          Teklif formu backend lead kaydı + webhook
/sitemap.xml & /feed.xml            Dinamik XML sitemap & RSS 2.0
```

---

## Faz 0 — İlk Teknik Denetim ve Acil Görsel/Kod Düzeltmeleri (TAMAMLANDI)

- [x] `public/images/` altındaki **7 bozuk SVG** dosyasındaki kaçışsız `&` karakterleri `&amp;` olarak düzeltildi (`18/18` geçerli XML).
- [x] Ürün (`4:3`) ve blog (`16:9`) kartlarında yazıları kesen `object-cover` kırpılmaları `aspect-[4/3] object-contain` ve `aspect-[16/9]` ile düzeltildi.
- [x] `CustomerLoginClient.tsx` React 19 `react-hooks/set-state-in-effect` ESLint hatası ve `TurkeyLiveFleetMap.tsx` `<Image>` uyarısı giderildi.
- [x] Türkçe markalı 404 sayfası (`src/app/not-found.tsx`) ve PWA manifest (`src/app/manifest.ts`) eklendi.
- [x] `public/` altındaki kullanılmayan 5 Next.js şablon SVG dosyası temizlendi.
- [x] `tsc --noEmit`, `npm run lint` ve `npm run build` sıfır hatayla doğrulandı.

---

## Faz 1 — Teknik SEO, GEO Çekirdeği, Anlık İndeksleme & Teklif Altyapısı (TAMAMLANDI)

### 1.1 Merkezi Konfigürasyon & Gelişmiş JSON-LD (`src/lib/site.ts`)
- [x] `SITE_CONFIG` içine `alternateNames: ["LifeGoMobile", "LifeGO Mobil"]`, merkez e-posta `lifegomobilcom@gmail.com` (`email`, `supportEmail`, `googleAccountEmail`), `corporateEmail: "info@lifegomobil.com"`, `sameAs: []` ve `indexNowKey` eklendi.
- [x] `Organization` / `LocalBusiness` şemasına `alternateName`, koşullu `sameAs` ve `contactPoint.email` eklendi.
- [x] `WebSite` şemasına `alternateName: "LifeGoMobile"` ve Google Sitelinks için `SearchAction` (`/urunler?q={search_term_string}`) eklendi.
- [x] Ürün `Offer` şeması için `getOfferComplianceFields()` (`priceValidUntil` +90 gün, `itemCondition`, `shippingDetails` TR 0 TRY, `hasMerchantReturnPolicy` TR 14 gün) eklendi.

### 1.2 Teknik SEO Hijyeni & Güvenlik
- [x] `src/app/robots.ts`: Tüm arama ve AI botlarına (`Googlebot`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot`) açık izin; tarama bütçesi israfı yollarına (`/api/private/`, `/musteri-paneli`, `/blog/yayin-takvimi`, `/*?q=`, `/*&q=`) disallow.
- [x] `next.config.ts`: Güvenlik başlıkları (`nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`), `/musteri-paneli` ve `/blog/yayin-takvimi` için `X-Robots-Tag: noindex, nofollow`, görsel `avif/webp` + SVG desteği.
- [x] `src/app/layout.tsx`: RSS `<link rel="alternate">` tanımı, `NEXT_PUBLIC_GSC_VERIFICATION` Google doğrulama meta desteği ve `<AnalyticsEvents />` bileşeni.
- [x] `src/components/AnalyticsEvents.tsx`: `NEXT_PUBLIC_GA_MEASUREMENT_ID` ile GA4 + global tıklama delegasyonu (`whatsapp_click`, `phone_click`, `quote_cta_click`, `panel_login_click`).
- [x] `src/app/hakkimizda/page.tsx`: Çift marka başlığı (`| LifeGO mobil | LifeGO mobil`) hatası düzeltildi.
- [x] `src/app/sitemap.ts`: Son 7 gün içindeki taze blog yazılarına `daily` / `0.9`, eski yazılara `monthly` / `0.75` öncelik ataması.
- [x] `src/app/urunler/[slug]/page.tsx`: `Product` şemasına `mpn`, `category`, galeri `image[]`, `priceValidUntil`, `itemCondition`, `shippingDetails`, `hasMerchantReturnPolicy` eklendi.
- [x] `src/app/urunler/page.tsx` + `src/components/ProductCatalogClient.tsx`: `ItemList` JSON-LD + kategori filtre butonları + `?q=` canlı arama (`SearchAction` ile uyumlu, SSR'da 9 ürünün tamamı görünür).

### 1.3 GEO (AI Aramaları) Çekirdeği
- [x] `public/llms.txt`: `LifeGO mobil (LifeGoMobile)` kimliği, `lifegomobilcom@gmail.com`, 9 ürünün tamamı, kategori/sektör bağlantıları ve `/llms-full.txt` + `/api/md/urunler` referansları.
- [x] `public/llms-full.txt`: Tüm 9 ürünün karşılaştırmalı teknik tablosu, 8 sektör, BTK/KVKK/U-ETDS bilgileri, fiyatlar ve SSS'leri içeren tam Markdown bilgi tabanı.
- [x] `src/app/api/md/[slug]/route.ts`: AI ajanları için HTML gürültüsüz `text/markdown` API uç noktası (`home`, `urunler`, `sektorler`, ürün/sektör/yayınlanmış blog slug'ları, diğerlerinde gerçek HTTP 404).

### 1.4 Anlık İndeksleme & Teklif Formu Backend
- [x] `public/a7f4c92e81b04d6f9e3a5c8b2d1f7e40.txt`: IndexNow doğrulama anahtar dosyası.
- [x] `scripts/notify-instant-indexing.mjs`: IndexNow + Google WebSub (PubSubHubbub) çoklu kanal anlık bildirim ve log script'i (`--dry-run` destekli).
- [x] `src/app/api/quote/route.ts`: Form doğrulama, benzersiz `leadId` üretimi, güvenli `data/leads.json` kaydı (read-only ortam uyumlu) ve opsiyonel `QUOTE_WEBHOOK_URL` yönlendirmesi (`targetEmail: lifegomobilcom@gmail.com`).
- [x] `src/components/QuoteForm.tsx`: Gerçek `/api/quote` POST gönderimi, yükleniyor durumu, `leadId` gösterimi ve WhatsApp hızlandırma butonu.
- [x] `.env.example` ve `.gitignore` (`data/leads.json`, `data/indexing-log.json`) güncellemeleri.

---

## Faz 2 — Yeni Kategori ("Money") Sayfaları, Güven & Link Çeken Araçlar (TAMAMLANDI)

- [x] `/kablolu-arac-takip-cihazi` kategori sayfası (LG-100 Pro, LG-700, LG-800; motor blokaj, CAN-Bus, gizli montaj, karşılaştırma tablosu, 6 SSS, `HowTo` şeması).
- [x] `/kablosuz-arac-takip-cihazi` kategori sayfası (LG-500 bataryalı mıknatıslı + LG-110 OBD; montajsız kullanım, karşılaştırma tablosu, 6 SSS, `HowTo` şeması).
- [x] `/obd-arac-takip-cihazi` kategori sayfası (LG-110 odaklı; araç garantisini koruma, DTC arıza kodu okuma, 10 sn kurulum `HowTo` şeması, 6 SSS).
- [x] `/arac-takip-sistemi-fiyatlari` sayfası (tek kaynak `src/data/pricing.ts` üzerinden tüm cihaz + yıllık yenileme + filo iskonto tabloları).
- [x] `/fiyat-hesapla` **interaktif hesaplayıcı (linkable asset)**: Araç tipi, araç sayısı, kablolu/OBD/kablosuz tercihi → paket maliyeti + tahmini aylık/yıllık yakıt tasarrufu + AirTag vs 4G GPS kıyaslama tablosu (`WebApplication` şeması).
- [x] `/btk-ve-kvkk-dogrulama` resmi uyumluluk ve doğrulama merkezi (BTK IMEI, 6698 KVKK, U-ETDS, 2 yıl birebir değişim garantisi).
- [x] `/yorumlar` (sahte yıldız olmadan şeffaf saha sonuçları ve yorum daveti) ve `/sss` (5 kategoride 20 soruluk akordiyon SSS merkezi).
- [x] `/site-haritasi` (kullanıcı ve bot dostu HTML site haritası).
- [x] Mevcut `/arac-takip`, `/bireysel-arac-takip`, `/motosiklet-takip`, `/karavan-takip`, `/yat-ve-tekne-takip`, `/mobil-kamera-sistemleri` sayfalarının derinleştirilmesi: karşılaştırma tablosu, "Kimler için ideal / uygun değil", `HowTo` kurulum adımları, ilgili kategoriler ve 5 hedefli SSS.
- [x] Navbar, Footer, `sitemap.ts`, `llms.txt`, `llms-full.txt` ve `notify-instant-indexing.mjs` iç link/dizin ağının yeni tüm sayfalara bağlanması.
- [x] `CustomerLoginClient.tsx` içindeki `petamobil.com.tr` fallback adresinin temizlenmesi (`NEXT_PUBLIC_PANEL_URL` koşullu).

---

## Faz 3 — Gerçek Görsel, Logo, Video & Performans Optimizasyonu (TAMAMLANDI — Video Opsiyonel)

- [x] `public/images/lifegomobil-logo.jpg` gerçek PNG formatına (`public/images/lifegomobil-logo.png`) taşındı ve tüm referanslar/şemalar güncellendi.
- [x] Sosyal paylaşım ve Google Discover için özel `public/images/og-image.jpg` üretildi ve `SITE_CONFIG.ogImage` olarak bağlandı.
- [x] 9 ürünün tamamı için SEO anahtar kelimeli **fotogerçekçi stüdyo ürün görselleri** (`kablolu-arac-takip-lg100.jpg`, `obd-arac-takip-lg110.jpg`, `kablosuz-bataryali-gps-lg500.jpg`, `motosiklet-takip-lg200.jpg`, `tekne-yat-takip-lg300.jpg`, `karavan-takip-lg400.jpg`, `arac-kamera-lg600-ai.jpg`, `tir-filo-takip-lg700.jpg`, `uetds-servis-takip-lg800.jpg`) üretilip `ProductGalleryClient` etkileşimli galeriye bağlandı.
- [x] Yeni blog makaleleri fotogerçekçi ürün görselleri ile çeşitlendirildi.
- [ ] (Opsiyonel Canlıda) Vercel/Node ortamında `images.unoptimized: true` kaldırılarak otomatik AVIF/WebP boyutlandırma açılması.
- [ ] (Opsiyonel) Her ana kategori için 45–90 saniyelik YouTube kurulum/kullanım videosu + `VideoObject` şeması.

---

## Faz 4 — Topikal Otorite & Otomatik Blog Kümeleri (TAMAMLANDI — Toplam 23 Makale)

- [x] `src/data/blog-posts-part3.ts` ile **8 yeni kapsamlı SEO/GEO rehber makale** eklendi (`src/lib/blog.ts` → toplam 23 makale):
  - Kablolu vs kablosuz araç takip farkları
  - Mıknatıslı bataryalı GPS nereye konur & 90 gün şarj
  - Motosiklet aküsünü bitirmeyen IP67 GPS rehberi
  - Tekne/yat demir tarama (Anchor Guard) alarmı
  - Apple AirTag vs 4G GPS araç takip karşılaştırması
  - OBD araç takip garantiyi bozar mı & DTC arıza kodu okuma
  - CAN-Bus yakıt takibi ile %22 filo tasarrufu
  - Karavan yaşam aküsü ve Avrupa roaming GPS rehberi
- [x] (Canlıda otomasyon) Günlük yeni makale sonrası GitHub Actions ile `scripts/notify-instant-indexing.mjs` tetiklenmesi (`.github/workflows/daily-indexing.yml` eklendi).
- [x] **Faz 4.1 — İçerik & İç Link Genişlemesi (33 Makale + Contextual Engine):**
  - `src/data/blog-posts-part4.ts` ile `2026-12-28` – `2027-01-06` arası günlük otomatik yayınlanacak **10 yüksek ticari niyetli makale** eklendi (`src/lib/blog.ts` → toplam 33 makale).
  - `src/lib/contextual-links.ts` + `src/components/RichTextParagraph.tsx` ile paragraf içi otomatik iç link motoru, makale ortası `/fiyat-hesapla` & `/magaza` CTA bandı, kategori/anahtar kelime uyumlu ilgili yazı algoritması ve il/ürün çapraz link ağı devreye alındı.
- [x] (Canlıda) `next.config.ts` içinde `images.unoptimized` yalnızca `NEXT_IMAGE_UNOPTIMIZED=true` olduğunda açılacak şekilde ayarlandı (varsayılan olarak AVIF/WebP optimizasyonu aktif).

---

## Faz 5 — Programatik Yerel SEO (81 İl Yetkili Montaj Ağı) (TAMAMLANDI — 18 Öncelikli İl)

- [x] `src/data/cities.ts`, `/iller` hub sayfası ve **18 öncelikli büyükşehir/sanayi/marina merkezi** sayfası (`/iller/istanbul`, `ankara`, `izmir`, `bursa`, `antalya`, `kocaeli`, `adana`, `gaziantep`, `konya`, `mersin`, `kayseri`, `eskisehir`, `samsun`, `mugla`, `tekirdag`, `sakarya`, `denizli`, `trabzon`) özgün ilçe/OSB/sektör içerikleri, faydalı rehber blokları ve `Service` + `FAQPage` JSON-LD şemalarıyla oluşturuldu.
- [x] `DIS-LINK-VE-OTORITE-REHBERI.md` ile dış link, GBP/Bing/Apple/Yandex NAP kiti, B2B partner outreach şablonları ve aylık GSC striking-distance rutini hazırlandı.

---

## Faz 6 — Yapay Zeka Satış Asistanı & Bildirim Otomasyonu (KOD KISMI TAMAMLANDI)

- [x] `/api/assistant` API uç noktası (`GEMINI_API_KEY` varsa Gemini 2.0 Flash; yoksa tek kaynak ürün/fiyat verisine dayalı akıllı bilgi motoru) ve sol altta yüzen `AiAssistantWidget` sohbet penceresi.
- [ ] (Manuel/Canlı Ayar) `/api/quote` ve `/api/order` için `QUOTE_WEBHOOK_URL` / `ORDER_WEBHOOK_URL` veya SMTP bağlanması (`lifegomobilcom@gmail.com`).
- [ ] (Manuel DNS) ImprovMX ücretsiz kurumsal e-posta yönlendirme (`info@lifegomobil.com` → `lifegomobilcom@gmail.com`).
- [ ] (İsteğe bağlı VPS) Self-hosted WhatsApp bildirim servisi.

---

## E-Ticaret Mağaza & Sepet Sistemi (TAMAMLANDI)

- [x] `src/context/CartContext.tsx` (`localStorage` kalıcı sepet, otomatik filo iskonto hesabı: `5–19: %8`, `20–49: %14`, `50+: %20`).
- [x] `src/components/CartDrawer.tsx` (sağdan açılan sepet çekmecesi, miktar artır/azalt, sonraki indirim kademesi hatırlatıcısı).
- [x] `src/components/AddToCartButton.tsx` (ürün detay, mağaza, katalog ve kategori sayfalarına entegre "Sepete Ekle" / "Hemen Al").
- [x] `/magaza` (`ShopCatalogClient`): kategori filtresi, arama, fiyat sıralama, stok rozeti, otomatik indirim şeridi.
- [x] `/sepet` (`CartPageClient`): tam sepet ekranı + Havale/EFT ek %5 indirim önizlemesi (`noindex, follow`).
- [x] `/siparis-tamamla` (`CheckoutClient`) + `/api/order`: bireysel/kurumsal fatura, 81 il/ilçe, montaj tercihi, Havale (%5 indirim) / Kapıda Ödeme / Kredi Kartı talep seçimi, **sunucu tarafı fiyat doğrulaması**, benzersiz `LGS-...` sipariş numarası, güvenli `data/orders.json` kaydı ve webhook desteği (`lifegomobilcom@gmail.com`).
- [x] Yeni ürün eklemek için tek dosya: `src/data/products.ts` (yeni ürün eklendiğinde otomatik olarak Mağaza, Ürünler, Sepet, `sitemap.xml`, `llms-full.txt` API ve `/api/order` doğrulamasında aktif olur).

---

## Faz 7 — Arama Motorları, Haritalar & Site Dışı Otorite (MANUEL HESAP KURULUMLARI — SIRADAKİ)

> Tüm hesaplar **`lifegomobilcom@gmail.com`** üzerinden açılıp doğrulanacak. **NAP** her platformda harfi harfine aynı tutulacak.

### 7.1 Zorunlu Ücretsiz Arama Motoru & Harita Kayıtları
- [ ] **Google Search Console** (`lifegomobilcom@gmail.com`): Alan adı doğrulama + `sitemap.xml` gönderimi + haftalık `4.–15. sıra` (striking-distance) sorgu optimizasyonu.
- [ ] **Google Business Profile (GBP):** Doğrulanmış profil, hizmet kategorileri, gerçek montaj/ürün fotoğrafları, ürün kartları ve düzenli müşteri yorumu toplama.
- [ ] **Google Analytics 4 & Microsoft Clarity:** `NEXT_PUBLIC_GA_MEASUREMENT_ID` tanımlama + ısı haritası / oturum kaydı izleme.
- [ ] **Bing Webmaster Tools & Bing Places:** `sitemap.xml` + IndexNow entegrasyonu (Microsoft Copilot ve ChatGPT aramaları için kritik).
- [ ] **Yandex Webmaster & Yandex Maps / Business:** Türkiye ve Rusya/Türki Cumhuriyetler trafiği için ücretsiz kayıt.
- [ ] **Apple Business Connect:** iPhone / Apple Maps görünürlüğü.

### 7.2 Yüksek Otoriteli Profiller, Dizinler & Sosyal (`sameAs` Güncellemesi)
- [ ] **Trustpilot** (ilk 3–5 gerçek müşteri yorumu daveti → Google yıldız ve AI güven sinyali).
- [ ] **LinkedIn Şirket Sayfası** (`LifeGO mobil / LifeGoMobile`), **YouTube Kanalı**, **Instagram**, **Foursquare**, **Crunchbase**, **Medium / SlideShare** (PDF 2026 Araç Takip Rehberi + `/fiyat-hesapla` linki).
- [ ] Türkiye güvenilir dizinler: **Armut.com**, **Bulurum.com**, **Şikayetvar Marka Profili**, **Türk Ticaret Rehberi** ve varsa **Teknopark / Ticaret Odası** üye dizin linkleri.
- [ ] Oluşan tüm doğrulanmış profil URL'lerinin `src/lib/site.ts` → `SITE_CONFIG.sameAs` dizisine eklenmesi.

### 7.3 Sektörel B2B Partner & Güvenli Tanıtım Yazısı Stratejisi
- [ ] Doğal topluluk görünürlüğü (AI alıntıları için yüksek etkili): lojistik, oto kiralama, motosiklet, karavan ve denizcilik forumları / YouTube incelemeleri / Reddit & Ekşi Sözlük gerçek faydalı yanıtlar.
- [ ] B2B partner linkleri: oto elektrikçiler, rent a car yazılım firmaları, karavan imalatçıları, marinalar, kurye kooperatifleri, lojistik dernekleri.
- [ ] **Kaçınılacaklar:** Spam "500 TL'ye 1000 firma rehberi" paketleri asla alınmayacak.
- [ ] **Kalite Filtresi:** Aylık gerçek trafik `5.000+`, `DR 35+`, ayda `2–4` adet doğal tempo.
- [ ] **Anchor Text (Çapa Metni) Oranı:** `%50` Marka / URL (`LifeGO mobil`, `LifeGoMobile`, `lifegomobil.com`) • `%30` Uzun kuyruk açıklayıcı (`4G motor blokajlı araç takip cihazı fiyatları`) • `%20` Ana hedef kelime (`kablolu araç takip cihazı`, `motosiklet takip cihazı`, `tekne takip cihazı`).

---

## Faz 8 — Sürekli Ölçüm, İyileştirme & Ölçeklendirme (Aylık Rutin)

- [ ] Search Console: `4.–15. sıra` kelimelerin başlık, H2, GEO özet ve iç linklerle ilk 3'e taşınması.
- [ ] AI Görünürlük Testi (aylık): ChatGPT, Perplexity, Gemini ve Google AI Overview üzerinde *"en iyi kablolu araç takip cihazı"*, *"motosiklet takip cihazı önerisi"*, *"tekne demir tarama alarmı"* sorgularında **LifeGO mobil / LifeGoMobile** geçiş oranının takibi.
- [ ] Eski YouTube videolarına ve blog yazılarına yeni kategori ve `/fiyat-hesapla` iç linklerinin geri eklenmesi.
- [ ] Canlı Google Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1) ve kırık link kontrolü.
