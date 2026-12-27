import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, BarChart3, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, buildWhatsappUrl, getBreadcrumbJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Müşteri Deneyimleri, Saha Sonuçları ve Yorumlar",
  description:
    "LifeGO mobil (LifeGoMobile) saha kullanım senaryoları, lojistik/rent a car/bireysel/motosiklet/tekne sonuç göstergeleri ve şeffaf doğrulanmış yorum politikamız.",
  alternates: { canonical: "/yorumlar" },
};

const FIELD_BENCHMARKS = [
  {
    sector: "Lojistik & Dağıtım Filoları",
    metric: "%22'ye kadar",
    metricLabel: "Yakıt & Rölanti Tasarrufu",
    summary:
      "CAN-Bus yakıt verisi, rölanti uyarıları ve sürücü skorlama ile filo yakıt ve bakım giderlerinde ölçülebilir iyileşme sağlanır.",
    href: "/cozumler/lojistik-arac-takip",
  },
  {
    sector: "Rent a Car & Oto Kiralama",
    metric: "7/24",
    metricLabel: "Motor Blokaj & Sınır Koruması",
    summary:
      "Kablolu LG-100 Pro + gizli bataryalı LG-500 ikili güvenlik kurgusu ile il/gümrük sınır ihlalleri ve sökülme girişimleri anında tespit edilir.",
    href: "/cozumler/rent-a-car-arac-takip",
  },
  {
    sector: "Servis Taşımacılığı (U-ETDS)",
    metric: "%100",
    metricLabel: "Otomatik Veri Aktarımı",
    summary:
      "Manuel bildirim yükü ortadan kalkar; Ulaştırma Bakanlığı U-ETDS sistemine kesintisiz konum ve sefer verisi aktarılır.",
    href: "/u-etds-entegrasyonu",
  },
  {
    sector: "Bireysel, Motosiklet & Deniz",
    metric: "1–2 m",
    metricLabel: "GPS/GLONASS Hassasiyeti",
    summary:
      "10 saniyede takılan OBD-II, IP67 eğim alarmlı motosiklet cihazı ve IP68 demir tarama alarmlı tekne cihazı ile kişisel varlık güvenliği.",
    href: "/bireysel-arac-takip",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Müşteri Deneyimleri & Yorumlar", url: "/yorumlar" },
        ])}
      />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <BarChart3 className="w-4 h-4" />
            Şeffaf Deneyim &amp; Yorum Politikası
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            Müşteri Deneyimleri ve Saha Sonuçları
          </h1>
          <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
            Sitemizde yapay/sahte yıldız puanlarına yer vermiyoruz. Bu sayfada saha kullanım
            hedeflerimizi ve yalnızca doğrulanmış platformlardan (Google İşletme Profili, Trustpilot)
            yorum paylaşma sürecimizi bulabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FIELD_BENCHMARKS.map((item) => (
              <div
                key={item.sector}
                className="p-7 rounded-3xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-[#00B4D8]">
                    {item.metric} • {item.metricLabel}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0B2545]">{item.sector}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2545] hover:text-[#00B4D8]"
                >
                  Çözümü İncele <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-sky-200 bg-sky-50 p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
                <ShieldCheck className="w-4 h-4" />
                Doğrulanmış Müşteri Yorumu Paylaşın
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B2545]">
                LifeGO mobil Kullanıcısı mısınız?
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Deneyiminizi ve önerilerinizi doğrudan ekibimizle{" "}
                <strong>{SITE_CONFIG.email}</strong> adresinden veya WhatsApp destek hattımızdan
                paylaşabilirsiniz. Doğrulanmış kurulum sonrası yorum bağlantımız Google İşletme
                Profili ve Trustpilot açılışında doğrudan müşterilerimize iletilir.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Sahte yorum yok
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Gerçek IMEI / sipariş doğrulamalı
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={buildWhatsappUrl("Merhaba, LifeGO mobil deneyimimi ve yorumumu paylaşmak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp&apos;tan Geri Bildirim
              </a>
              <Link
                href="/referanslar"
                className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-[#0B2545] font-bold text-sm text-center hover:border-[#00B4D8] transition"
              >
                Sektörel Referanslar
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
