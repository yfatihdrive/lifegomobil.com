import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, Clock, CheckCircle2, ArrowLeft, ArrowRight, Phone, Calculator, ShieldCheck, BookOpen } from "lucide-react";
import { CITIES, getCityBySlug } from "@/data/cities";
import { PRODUCTS } from "@/data/products";
import { getPublishedPosts } from "@/lib/blog";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";

export async function generateStaticParams() {
  return CITIES.map((c) => ({ sehir: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sehir: string }>;
}): Promise<Metadata> {
  const { sehir } = await params;
  const city = getCityBySlug(sehir);
  if (!city) return { title: "İl Sayfası Bulunamadı" };

  return {
    title: `${city.name} Araç Takip Cihazı ve Yetkili Montaj (${city.plateCode})`,
    description: `${city.name} (${city.plateCode}) genelinde ${city.mountingTime.toLowerCase()} yetkili montaj ile kablolu, kablosuz, OBD, motosiklet ve tekne GPS araç takip cihazları.`,
    alternates: { canonical: `/iller/${city.slug}` },
  };
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ sehir: string }>;
}) {
  const { sehir } = await params;
  const city = getCityBySlug(sehir);
  if (!city) notFound();

  const recProducts = PRODUCTS.filter((p) => city.recommendedSlugs.includes(p.slug));
  const otherCities = CITIES.filter((c) => c.slug !== city.slug).slice(0, 8);
  const cityGuides = getPublishedPosts().slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${city.name} 4G LTE Araç Takip Cihazı & Yetkili Montaj`,
    description: city.localSummary,
    provider: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "Country",
        name: "Türkiye",
      },
    },
    url: `${SITE_CONFIG.domain}/iller/${city.slug}`,
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "81 İl Montaj Ağı", url: "/iller" },
          { name: `${city.name} (${city.plateCode})`, url: `/iller/${city.slug}` },
        ])}
      />
      <JsonLd data={getFaqJsonLd(city.faqs)} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/iller"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Tüm Hizmet İlleri
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
              <MapPin className="w-3.5 h-3.5" />
              {city.plateCode} • {city.region} Bölgesi
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
              <Clock className="w-3.5 h-3.5" />
              Montaj: {city.mountingTime}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            {city.name} Araç Takip Cihazı ve Yetkili Montaj Hizmeti
          </h1>
          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">{city.localSummary}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={SITE_CONFIG.phoneHref}
              className="px-5 py-3 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              {city.name} Montaj Hattı: {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/magaza"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm"
            >
              Mağazadan Satın Al
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Local Advantage & Districts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-7 rounded-3xl bg-sky-50 border border-sky-200 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
                {city.name} Saha Avantajı
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B2545]">
                Neden {city.name} İçin LifeGO mobil?
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{city.localAdvantage}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {city.topSectors.map((sec) => (
                  <div key={sec} className="flex items-center gap-2 text-sm font-semibold text-[#0B2545]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{sec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-7 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <h2 className="text-lg font-extrabold text-[#0B2545]">
                Öncelikli İlçe &amp; OSB Noktaları
              </h2>
              <div className="flex flex-wrap gap-2">
                {city.districts.map((dist) => (
                  <span
                    key={dist}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    {dist}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">
              {city.name} Bölgesinde En Çok Tercih Edilen Cihazlar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/urunler/${p.slug}`}
                  className="rounded-3xl border border-slate-200 overflow-hidden bg-white hover:border-[#00B4D8] hover:shadow-lg transition flex flex-col justify-between"
                >
                  <Image
                    src={p.image}
                    alt={`${city.name} ${p.name}`}
                    width={600}
                    height={450}
                    className="w-full aspect-[4/3] object-contain bg-slate-50"
                  />
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-bold text-[#00B4D8] uppercase">{p.categoryLabel}</div>
                    <h3 className="font-extrabold text-[#0B2545]">{p.shortTitle}</h3>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-sm font-extrabold text-[#0B2545]">{p.priceLabel}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8]">
                        İncele <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Useful Guides & Calculation */}
          <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
                  <BookOpen className="w-4 h-4" />
                  Planlama &amp; Bilgi Merkezi
                </div>
                <h2 className="text-xl font-extrabold text-[#0B2545] mt-1">
                  Faydalı Rehberler &amp; Hesaplama
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/fiyat-hesapla"
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#00B4D8] text-xs font-bold text-[#0B2545] inline-flex items-center gap-1.5 transition"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#00B4D8]" />
                  Fiyat Hesaplayıcı
                </Link>
                <Link
                  href="/arac-takip-sistemi-fiyatlari"
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#00B4D8] text-xs font-bold text-[#0B2545] transition"
                >
                  Araç Takip Fiyatları
                </Link>
                <Link
                  href="/btk-ve-kvkk-dogrulama"
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#00B4D8] text-xs font-bold text-[#0B2545] inline-flex items-center gap-1.5 transition"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  BTK &amp; KVKK Doğrulama
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cityGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#00B4D8] transition space-y-1.5"
                >
                  <div className="text-[11px] font-bold text-[#00B4D8] uppercase">
                    {guide.category}
                  </div>
                  <h3 className="font-bold text-sm text-[#0B2545] line-clamp-2 leading-snug">
                    {guide.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>

          {/* Other Cities */}
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B2545]">Diğer Öncelikli Hizmet İlleri</h2>
            <div className="flex flex-wrap gap-2.5">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/iller/${c.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#0B2545] hover:text-white text-xs font-bold text-[#0B2545] transition"
                >
                  {c.plateCode} • {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">
              {city.name} Araç Takip SSS
            </h2>
            {city.faqs.map((faq) => (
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
