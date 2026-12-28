import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { CITIES } from "@/data/cities";
import { SITE_CONFIG, getBreadcrumbJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "81 İl Yetkili Montaj Ağı & Şehir Bazlı Araç Takip Hizmeti",
  description:
    "İstanbul, Ankara, İzmir, Bursa, Antalya, Kocaeli, Adana, Gaziantep, Konya, Mersin, Kayseri, Eskişehir, Samsun, Muğla, Tekirdağ, Sakarya, Denizli ve Trabzon başta olmak üzere 81 ilde 4G LTE araç takip montaj ağı.",
  alternates: { canonical: "/iller" },
};

export default function CitiesHubPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "LifeGO mobil Öncelikli Hizmet İlleri",
    numberOfItems: CITIES.length,
    itemListElement: CITIES.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${c.name} Araç Takip Cihazı ve Montaj`,
      url: `${SITE_CONFIG.domain}/iller/${c.slug}`,
    })),
  };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "81 İl Montaj Ağı", url: "/iller" },
        ])}
      />
      <JsonLd data={itemListJsonLd} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <MapPin className="w-4 h-4" />
            Türkiye Geneli 81 İl Hizmet
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            81 İlde Yetkili Araç Takip Cihazı Montaj &amp; Servis Ağı
          </h1>
          <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
            İstanbul Teknopark genel merkezimiz ve yurt geneline yayılmış yetkili teknik servis
            noktalarımızla kablolu, motor blokajlı, CAN-Bus, motosiklet ve marine GPS sistemlerini
            aynı hafta içinde kuruyoruz. OBD ve bataryalı modeller aynı gün ücretsiz kargolanır.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/iller/${city.slug}`}
                className="group p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#00B4D8] hover:shadow-xl transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0B2545] text-[#F7941D] font-extrabold text-sm">
                      {city.plateCode}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3" />
                      {city.mountingTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0B2545] group-hover:text-[#00B4D8] transition">
                    {city.name} Araç Takip &amp; Montaj
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {city.localSummary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {city.topSectors.slice(0, 2).map((sec) => (
                      <span
                        key={sec}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8]">
                  {city.name} Detayları <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
                <ShieldCheck className="w-4 h-4" />
                Diğer 63 İlde Aynı Gün Kargo &amp; Servis Koordinasyonu
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                Farklı Bir İlde misiniz?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yukarıdaki 18 öncelikli büyükşehir ve sanayi/marina merkezimizin dışındaki tüm illerimizde de anlaşmalı yetkili
                oto elektrik servis ağımızla montaj planlıyoruz. Kablosuz LG-500 veya tak-çalıştır
                LG-110 OBD siparişleriniz ise Türkiye&apos;nin her noktasına ücretsiz kargo ile
                1–3 iş gününde teslim edilir.
              </p>
              <Link
                href="/magaza"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2545] hover:bg-[#00B4D8] text-white text-sm font-bold transition"
              >
                Online Mağazayı İncele <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <QuoteForm defaultType="Kurumsal Filo Takip" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
