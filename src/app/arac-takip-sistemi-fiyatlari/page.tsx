import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import {
  ANNUAL_RENEWAL_INFO,
  FLEET_DISCOUNT_TIERS,
  PACKAGE_INCLUSIONS,
} from "@/data/pricing";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Araç Takip Sistemi Fiyatları 2026 | Paketler, Aylık Ücret & Filo İskontosu",
  description:
    "2026 güncel araç takip cihazı fiyatları: 2.190 ₺ OBD tak-çalıştır, 2.490 ₺ motor blokajlı 4G kablolu, 3.290 ₺ bataryalı GPS. 12 ay M2M hat ve yazılım dahil, taahhütsüz.",
  alternates: { canonical: "/arac-takip-sistemi-fiyatlari" },
};

const PRICING_FAQS = [
  {
    question: "2026 yılında en ucuz araç takip cihazı hangisidir?",
    answer:
      "LifeGO mobil kataloğunda en ekonomik paket 2.190 ₺ başlangıç fiyatıyla tak-çalıştır LG-110 OBD modelidir. 12 ay M2M data hattı ve mobil yazılım dahildir.",
  },
  {
    question: "Araç takip sisteminde aylık zorunlu ücret var mı?",
    answer:
      "Hayır. İlk 12 ay veri hattı ve yazılım pakete dahildir; aylık sürpriz fatura veya uzun vadeli taahhüt yoktur. 12 ay sonunda yalnızca yıllık yenileme yapılır.",
  },
  {
    question: "Filo alımlarında ne kadar indirim uygulanır?",
    answer:
      "5–19 araçta %8, 20–49 araçta %14, 50 ve üzeri araçlık kurumsal projelerde %20'ye varan filo iskontosu uygulanır.",
  },
  {
    question: "Kablolu montaj ücreti fiyata dahil mi?",
    answer:
      "Kablolu modellerde il ve araç tipine göre 81 ildeki yetkili servis ağımızda uygun sabit montaj bedeli uygulanır. OBD ve bataryalı modellerde montaj maliyeti sıfırdır.",
  },
  {
    question: "Kendi operatör SIM kartımı kullanabilir miyim?",
    answer:
      "Evet. Dilerseniz LifeGO'nun çoklu operatör kurumsal M2M hattını kullanabilir, dilerseniz kendi Turkcell/Vodafone/Türk Telekom data hattınızla devam edebilirsiniz.",
  },
  {
    question: "Fiyatlara KDV, kargo ve garanti dahil mi?",
    answer:
      "Türkiye içi kargo ücretsizdir, tüm cihazlar BTK IMEI kayıtlıdır ve 2 yıl birebir değişim garantisi ile 14 gün yasal iade hakkına sahiptir. Güncel KDV ve proje teklifleri için formu doldurabilirsiniz.",
  },
];

export default function PricingPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2026 Araç Takip Cihazı Fiyat Listesi",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${p.name} — ${p.priceLabel}`,
      url: `${SITE_CONFIG.domain}/urunler/${p.slug}`,
    })),
  };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Fiyatlar 2026", url: "/arac-takip-sistemi-fiyatlari" },
        ])}
      />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={getFaqJsonLd(PRICING_FAQS)} />

      <section className="lifego-navy-hero text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
              2026 Şeffaf Fiyat Listesi
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Araç Takip Sistemi Fiyatları 2026
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Tüm LifeGO mobil paketleri <strong>4G LTE donanım + 12 ay M2M data hattı + iOS/Android/Web yazılım</strong> dahil şeffaf fiyatlarla sunulur.
            </p>
          </div>
          <Link
            href="/fiyat-hesapla"
            className="px-6 py-3.5 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm inline-flex items-center gap-2 shrink-0 shadow-lg hover:opacity-95 transition"
          >
            <Calculator className="w-4 h-4" />
            Filo &amp; Yakıt Tasarrufu Hesapla
          </Link>
        </div>
      </section>

      {/* GEO Quick Summary */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-white border border-sky-200/80 shadow-xs">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B4D8] mb-1">
              Kısa Cevap — 2026 Fiyat Özeti
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              2026 yılı itibarıyla LifeGO mobil araç takip cihazı fiyatları; tak-çalıştır OBD (LG-110) için{" "}
              <strong>2.190 ₺</strong>, motosiklet takip (LG-200) için <strong>2.390 ₺</strong>, motor blokajlı kablolu (LG-100 Pro) için{" "}
              <strong>2.490 ₺</strong>, U-ETDS servis takip (LG-800) için <strong>2.990 ₺</strong> ve 90 gün bataryalı mıknatıslı GPS (LG-500) için{" "}
              <strong>3.290 ₺</strong>&apos;den başlar. Tüm fiyatlara ilk 12 ay M2M hat ve mobil uygulama dahildir.
            </p>
          </div>
        </div>
      </section>

      {/* Full 9-Product Price Table */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Tüm Modeller ve Başlangıç Paket Fiyatları
            </h2>
            <div className="rounded-3xl border border-slate-200 overflow-x-auto shadow-xs">
              <table className="w-full text-sm min-w-[700px]">
                <thead className="bg-[#0B2545] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="text-left px-5 py-4">Model</th>
                    <th className="text-left px-5 py-4">Kategori</th>
                    <th className="text-left px-5 py-4">Öne Çıkan Özellik</th>
                    <th className="text-left px-5 py-4">Başlangıç Fiyatı</th>
                    <th className="text-right px-5 py-4">Detay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRODUCTS.map((p, idx) => (
                    <tr key={p.slug} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                      <td className="px-5 py-4 font-extrabold text-[#0B2545]">
                        <div>{p.code}</div>
                        <div className="text-xs font-medium text-slate-500">{p.badge}</div>
                      </td>
                      <td className="px-5 py-4 text-slate-700">{p.categoryLabel}</td>
                      <td className="px-5 py-4 text-slate-600 max-w-xs">{p.highlights[0]}</td>
                      <td className="px-5 py-4 font-extrabold text-[#0B2545] whitespace-nowrap">
                        {p.priceLabel}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <Link
                          href={`/urunler/${p.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8] hover:text-[#0B2545]"
                        >
                          İncele <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fleet Discount Tiers */}
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Kademeli Filo İskonto Tablosu
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FLEET_DISCOUNT_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-6 rounded-3xl border border-slate-200 bg-slate-50 space-y-2.5"
                >
                  <div className="text-xs font-bold text-[#00B4D8] uppercase tracking-wider">
                    {tier.label}
                  </div>
                  <div className="text-2xl font-extrabold text-[#0B2545]">{tier.discountLabel}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{tier.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions + Renewal Policy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-7 rounded-3xl bg-emerald-50/70 border border-emerald-200 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                <ShieldCheck className="w-4 h-4" />
                Her Pakete Dahil
              </div>
              <h2 className="text-xl font-extrabold text-[#0B2545]">
                Fiyata Dahil Olan Standart Hizmetler
              </h2>
              <ul className="space-y-2.5">
                {PACKAGE_INCLUSIONS.map((item) => (
                  <li key={item} className="text-sm text-slate-700 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-[#0B2545] text-white space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#F7941D]">
                Taahhütsüz Şeffaflık
              </div>
              <h2 className="text-xl font-extrabold">{ANNUAL_RENEWAL_INFO.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {ANNUAL_RENEWAL_INFO.summary}
              </p>
              <ul className="space-y-2.5">
                {ANNUAL_RENEWAL_INFO.points.map((pt) => (
                  <li key={pt} className="text-sm text-slate-200 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00B4D8] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Calculator CTA */}
          <div className="rounded-3xl border border-[#00B4D8]/40 bg-sky-50 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-extrabold text-[#0B2545]">
                Aracınız veya Filonuz İçin Kaç Ayda Amorti Eder?
              </h2>
              <p className="text-sm text-slate-600">
                İnteraktif hesaplayıcımızla araç sayısını ve aylık ortalama yakıt giderinizi girin;
                iskontolu paket tutarını ve tahmini yıllık yakıt tasarrufunuzu saniyeler içinde görün.
              </p>
            </div>
            <Link
              href="/fiyat-hesapla"
              className="px-6 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#00B4D8] text-white font-extrabold text-sm inline-flex items-center gap-2 shrink-0 transition"
            >
              Hesaplayıcıyı Aç <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs + Quote */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">Fiyatlar Hakkında SSS</h2>
            {PRICING_FAQS.map((faq) => (
              <div key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-bold text-sm text-[#0B2545]">{faq.question}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <QuoteForm defaultType="Kurumsal Filo Takip" />
          </div>
        </div>
      </section>
    </>
  );
}
