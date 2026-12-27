import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { AIRTAG_VS_GPS_COMPARISON } from "@/data/pricing";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import FleetCostCalculatorClient from "@/components/FleetCostCalculatorClient";

export const metadata: Metadata = {
  title: "Araç Takip Fiyat ve Yakıt Tasarrufu Hesaplama Aracı (2026)",
  description:
    "Araç sayısını, kurulum tercihini ve aylık yakıt giderinizi girerek 2026 araç takip cihazı paket maliyetini, filo iskontosunu ve amortisman süresini anında hesaplayın.",
  alternates: { canonical: "/fiyat-hesapla" },
};

const CALC_FAQS = [
  {
    question: "Yakıt tasarrufu hesabı neye göre yapılıyor?",
    answer:
      "Lojistik ve ticari filolarda gereksiz rölanti, hız aşımı ve rota dışı kullanımın azaltılmasıyla ortalama %12–%22 yakıt tasarrufu gözlemlenir. Hesaplayıcı muhafazakâr olarak 1–4 araçta %12, 5+ araçta %18 oranını kullanır.",
  },
  {
    question: "AirTag veya Bluetooth takip cihazı araç takip cihazı yerine geçer mi?",
    answer:
      "Hayır. AirTag yalnızca yakındaki iPhone Bluetooth ağıyla çalışır, kırsalda ve yolda gerçek zamanlı konum vermez, motor blokaj yapamaz ve hırsızın telefonuna 'bilinmeyen etiket' bildirimi göndererek yerini belli eder.",
  },
  {
    question: "Hesaplayıcıda çıkan fiyatlara ilk yıl data hattı dahil mi?",
    answer:
      "Evet. Görünen birim ve toplam paket tutarlarının tamamına 12 aylık çoklu operatör M2M data hattı ve Türkçe iOS/Android/Web yazılımı dahildir.",
  },
];

export default function PriceCalculatorPage() {
  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "LifeGO mobil Araç Takip Fiyat ve Tasarruf Hesaplayıcı",
    url: `${SITE_CONFIG.domain}/fiyat-hesapla`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
  };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Fiyat & Tasarruf Hesaplayıcı", url: "/fiyat-hesapla" },
        ])}
      />
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={getFaqJsonLd(CALC_FAQS)} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            Ücretsiz İnteraktif Hesaplama Aracı
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            Araç Takip Fiyatı &amp; Yakıt Tasarrufu Hesaplayıcı (2026)
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Aracınız veya filonuz için en uygun 4G GPS modelini, kademeli filo iskontosunu, aylık
            tahmini yakıt tasarrufunu ve yatırım geri dönüş süresini anında hesaplayın.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <FleetCostCalculatorClient products={PRODUCTS} />

          {/* AirTag vs 4G GPS Comparison Table */}
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
                Doğru Teknoloji Karşılaştırması
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                Apple AirTag mi, Gerçek 4G LTE Araç Takip Cihazı mı?
              </h2>
            </div>
            <div className="rounded-3xl border border-slate-200 overflow-x-auto bg-white shadow-xs">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="bg-[#0B2545] text-white text-xs uppercase tracking-wider">
                  <tr>
                    {AIRTAG_VS_GPS_COMPARISON.headers.map((h) => (
                      <th key={h} className="text-left px-5 py-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {AIRTAG_VS_GPS_COMPARISON.rows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                      <td className="px-5 py-4 font-bold text-[#0B2545]">{row[0]}</td>
                      <td className="px-5 py-4 text-slate-600">{row[1]}</td>
                      <td className="px-5 py-4 font-semibold text-emerald-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-4xl space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">Sıkça Sorulan Sorular</h2>
            {CALC_FAQS.map((faq) => (
              <div key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-bold text-sm text-[#0B2545]">{faq.question}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
