import type { Metadata } from "next";
import Link from "next/link";
import { Map, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { SECTORS } from "@/data/sectors";
import { CITIES } from "@/data/cities";
import { getPublishedPosts, formatTurkishDate } from "@/lib/blog";
import { getBreadcrumbJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Site Haritası — Tüm Kategoriler, Ürünler, Sektörler ve Blog",
  description:
    "LifeGO mobil (LifeGoMobile) HTML site haritası: kablolu, kablosuz, OBD, motosiklet, tekne, karavan takip kategorileri, 9 ürün, 8 sektör, fiyatlar ve güncel rehber makaleler.",
  alternates: { canonical: "/site-haritasi" },
};

const CATEGORY_LINKS = [
  { label: "Araç Takip Sistemi", href: "/arac-takip" },
  { label: "Kablolu Araç Takip Cihazı", href: "/kablolu-arac-takip-cihazi" },
  { label: "Kablosuz / Bataryalı Araç Takip", href: "/kablosuz-arac-takip-cihazi" },
  { label: "OBD Tak-Çalıştır Araç Takip", href: "/obd-arac-takip-cihazi" },
  { label: "Bireysel Araç Takip Cihazı", href: "/bireysel-arac-takip" },
  { label: "Motosiklet Takip Cihazı", href: "/motosiklet-takip" },
  { label: "Karavan Takip Sistemi", href: "/karavan-takip" },
  { label: "Yat ve Tekne Takip Sistemi", href: "/yat-ve-tekne-takip" },
  { label: "4G AI Mobil Kamera Sistemleri", href: "/mobil-kamera-sistemleri" },
  { label: "Araç Takip Sistemi Fiyatları 2026", href: "/arac-takip-sistemi-fiyatlari" },
  { label: "Fiyat & Yakıt Tasarrufu Hesaplayıcı", href: "/fiyat-hesapla" },
];

const CORPORATE_LINKS = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Online Mağaza (Satın Al)", href: "/magaza" },
  { label: "Tüm Ürünler", href: "/urunler" },
  { label: "81 İl Yetkili Montaj Ağı", href: "/iller" },
  { label: "Sektörel Çözümler", href: "/cozumler" },
  { label: "Mobil & Web Platform", href: "/platform" },
  { label: "Sistem Özellikleri", href: "/sistem-ozellikleri" },
  { label: "U-ETDS Entegrasyonu", href: "/u-etds-entegrasyonu" },
  { label: "API & ERP Web Servisleri", href: "/api-ve-entegrasyon" },
  { label: "BTK IMEI & KVKK Doğrulama", href: "/btk-ve-kvkk-dogrulama" },
  { label: "Müşteri Deneyimleri & Yorumlar", href: "/yorumlar" },
  { label: "Sıkça Sorulan Sorular (SSS)", href: "/sss" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Referanslar", href: "/referanslar" },
  { label: "İletişim & Teklif Al", href: "/iletisim" },
  { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
  { label: "Garanti & İade Şartları", href: "/garanti-ve-iade" },
  { label: "Kullanım Koşulları", href: "/kullanim-kosullari" },
];

export default function HtmlSitemapPage() {
  const publishedPosts = getPublishedPosts();

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Site Haritası", url: "/site-haritasi" },
        ])}
      />

      <section className="lifego-navy-hero text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <Map className="w-3.5 h-3.5" />
            HTML Site Haritası &amp; Hızlı Gezinme
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">LifeGO mobil Site Haritası</h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            Tüm ürün kategorilerine, donanımlara, sektörel çözümlere, güven sayfalarına ve yayındaki
            blog makalelerine tek ekrandan ulaşın.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Categories */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Kategoriler &amp; Fiyat Araçları ({CATEGORY_LINKS.length})
            </h2>
            <ul className="space-y-2 text-sm">
              {CATEGORY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#00B4D8] font-medium transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#00B4D8]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Donanım Ürünleri ({PRODUCTS.length})
            </h2>
            <ul className="space-y-2 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/urunler/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#00B4D8] font-medium transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#F7941D]" />
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Sektörel Çözümler ({SECTORS.length})
            </h2>
            <ul className="space-y-2 text-sm">
              {SECTORS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/cozumler/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#00B4D8] font-medium transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate & Trust */}
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Kurumsal, Platform &amp; Güven ({CORPORATE_LINKS.length})
            </h2>
            <ul className="space-y-2 text-sm">
              {CORPORATE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#00B4D8] font-medium transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#0B2545]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div className="md:col-span-2 lg:col-span-3 p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Öncelikli Hizmet İlleri ({CITIES.length})
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {CITIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/iller/${c.slug}`}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#00B4D8] text-xs font-bold text-[#0B2545] transition"
                >
                  {c.plateCode} • {c.name} Araç Takip &amp; Montaj
                </Link>
              ))}
            </div>
          </div>

          {/* Published Blog Posts */}
          <div className="md:col-span-2 p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2545]">
              Yayındaki Blog &amp; Rehber Makaleleri ({publishedPosts.length})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {publishedPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block p-3 rounded-xl bg-white border border-slate-200 hover:border-[#00B4D8] transition"
                  >
                    <div className="font-bold text-[#0B2545] text-xs line-clamp-2">{post.title}</div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {post.category} • {formatTurkishDate(post.publishDate)}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/sitemap.xml" className="text-[#00B4D8] hover:underline">
                XML Sitemap
              </Link>
              <Link href="/feed.xml" className="text-[#00B4D8] hover:underline">
                RSS Akışı
              </Link>
              <a href="/llms.txt" className="text-[#00B4D8] hover:underline">
                llms.txt
              </a>
              <a href="/llms-full.txt" className="text-[#00B4D8] hover:underline">
                llms-full.txt
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
