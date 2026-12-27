import { Suspense } from "react";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG, getBreadcrumbJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import ProductCatalogClient from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "4G Araç Takip Cihazları ve GPS Donanımları",
  description:
    "Kablolu motor blokajlı 4G LTE araç takip cihazı, kablosuz 90 gün bataryalı mıknatıslı GPS, tak-çalıştır OBD bireysel takip, motosiklet, karavan, tekne ve AI araç kameraları.",
  alternates: { canonical: "/urunler" },
};

export default function ProductsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "LifeGO mobil 4G LTE Araç Takip Cihazları",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_CONFIG.domain}/urunler/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Ürünler", url: "/urunler" },
        ])}
      />
      <JsonLd data={itemListJsonLd} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
            LifeGO mobil (LifeGoMobile) 4G LTE Donanım Kataloğu
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Araç Takip Cihazları ve Akıllı IoT Donanımları
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Bireysel otomobillerden uluslararası lojistik filolarına, motosikletlerden yat ve
            karavanlara kadar tüm taşıtlar için BTK IMEI kayıtlı, 2 yıl garantili 4G GPS cihazları.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-slate-500">
                Ürün kataloğu yükleniyor...
              </div>
            }
          >
            <ProductCatalogClient products={PRODUCTS} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
