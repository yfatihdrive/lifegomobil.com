import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { ProductItem } from "@/data/products";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import AddToCartButton from "@/components/AddToCartButton";

interface CategoryLandingProps {
  slug: string;
  badge: string;
  h1: string;
  lead: string;
  quickAnswer: string;
  features: { title: string; desc: string }[];
  products: ProductItem[];
  faqs: { question: string; answer: string }[];
  defaultQuoteType: string;
  comparisonTitle?: string;
  comparisonHeaders?: string[];
  comparisonRows?: string[][];
  suitableFor?: string[];
  notSuitableFor?: string[];
  howToTitle?: string;
  howToSteps?: { name: string; text: string }[];
  relatedCategories?: { label: string; href: string; desc: string }[];
}

export default function CategoryLanding({
  slug,
  badge,
  h1,
  lead,
  quickAnswer,
  features,
  products,
  faqs,
  defaultQuoteType,
  comparisonTitle,
  comparisonHeaders,
  comparisonRows,
  suitableFor,
  notSuitableFor,
  howToTitle,
  howToSteps,
  relatedCategories,
}: CategoryLandingProps) {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h1,
    description: lead,
    url: `${SITE_CONFIG.domain}/${slug}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_CONFIG.domain}/urunler/${product.slug}`,
        name: product.name,
      })),
    },
  };

  const howToJsonLd =
    howToSteps && howToSteps.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: howToTitle || `${badge} Kurulum Adımları`,
          step: howToSteps.map((step, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: step.name,
            text: step.text,
          })),
        }
      : null;

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: badge, url: `/${slug}` },
        ])}
      />
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={getFaqJsonLd(faqs)} />
      {howToJsonLd && <JsonLd data={howToJsonLd} />}

      <section className="lifego-navy-hero text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            {badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">{h1}</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">{lead}</p>
        </div>
      </section>

      {/* GEO Quick Summary */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-white border border-sky-200/80 shadow-xs">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B4D8] mb-1">
              Kısa Özet
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{quickAnswer}</p>
          </div>
        </div>
      </section>

      {/* Recommended Products & Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Önerilen LifeGO Donanımları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {products.map((product) => (
                <article
                  key={product.slug}
                  className="rounded-3xl border border-slate-200 overflow-hidden bg-white hover:shadow-xl transition flex flex-col"
                >
                  <Link href={`/urunler/${product.slug}`} className="block bg-slate-50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={600}
                      height={450}
                      className="w-full aspect-[4/3] object-contain bg-slate-50"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-extrabold text-[#0B2545]">{product.shortTitle}</h3>
                      <p className="text-sm text-slate-600">{product.summary}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#0B2545]">{product.priceLabel}</span>
                        <Link
                          href={`/urunler/${product.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8] hover:text-[#0B2545]"
                        >
                          İncele <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <AddToCartButton slug={product.slug} size="sm" className="w-full py-2 text-xs rounded-xl bg-[#0B2545] hover:bg-[#00B4D8] text-white" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <CheckCircle2 className="w-5 h-5 text-[#F7941D]" />
                <h3 className="font-extrabold text-[#0B2545]">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          {comparisonHeaders && comparisonRows && comparisonRows.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                {comparisonTitle || `${badge} Teknik Karşılaştırma Tablosu`}
              </h2>
              <div className="rounded-2xl border border-slate-200 overflow-x-auto bg-white shadow-xs">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-[#0B2545] text-white">
                    <tr>
                      {comparisonHeaders.map((header) => (
                        <th key={header} className="text-left px-5 py-3.5 font-bold text-xs uppercase tracking-wider">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {comparisonRows.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-5 py-3.5 ${
                              cIdx === 0 ? "font-bold text-[#0B2545]" : "text-slate-600"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Suitable For / Not Suitable For */}
          {((suitableFor && suitableFor.length > 0) || (notSuitableFor && notSuitableFor.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suitableFor && suitableFor.length > 0 && (
                <div className="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                  <h2 className="text-lg font-extrabold text-[#0B2545]">Kimler İçin İdeal?</h2>
                  <ul className="space-y-2">
                    {suitableFor.map((item) => (
                      <li key={item} className="text-sm text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {notSuitableFor && notSuitableFor.length > 0 && (
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <h2 className="text-lg font-extrabold text-[#0B2545]">Hangi Durumda Farklı Model Seçilmeli?</h2>
                  <ul className="space-y-2">
                    {notSuitableFor.map((item) => (
                      <li key={item} className="text-sm text-slate-700 flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* HowTo Setup Steps */}
          {howToSteps && howToSteps.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                {howToTitle || `${badge} Kurulum Adımları`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {howToSteps.map((step, idx) => (
                  <div key={step.name} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-[#0B2545] text-[#F7941D] font-extrabold text-sm flex items-center justify-center">
                      {idx + 1}
                    </div>
                    <h3 className="font-extrabold text-sm text-[#0B2545]">{step.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Categories */}
          {relatedCategories && relatedCategories.length > 0 && (
            <div className="space-y-4 pt-2">
              <h2 className="text-xl font-extrabold text-[#0B2545]">İlgili Kategoriler ve Araçlar</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedCategories.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-[#00B4D8] hover:shadow-md transition flex flex-col justify-between gap-2 bg-white"
                  >
                    <div>
                      <div className="font-extrabold text-sm text-[#0B2545]">{rel.label}</div>
                      <p className="text-xs text-slate-600 mt-1">{rel.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8]">
                      İncele <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ + Quote */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">Sıkça Sorulan Sorular</h2>
            {faqs.map((faq) => (
              <div key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200">
                <h3 className="font-bold text-sm text-[#0B2545]">{faq.question}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <QuoteForm defaultType={defaultQuoteType} />
          </div>
        </div>
      </section>
    </>
  );
}
