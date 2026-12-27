import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG, getBreadcrumbJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import ShopCatalogClient from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Online Mağaza — 4G Araç Takip Cihazı Satın Al",
  description:
    "Kablolu motor blokajlı, kablosuz 90 gün bataryalı mıknatıslı, OBD tak-çalıştır, motosiklet, tekne/yat, karavan takip cihazlarını sepete ekleyip hemen sipariş verin. Ücretsiz kargo ve 12 ay M2M dahil.",
  alternates: { canonical: "/magaza" },
};

export default function ShopPage() {
  const shopJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LifeGO mobil Online Mağaza",
    url: `${SITE_CONFIG.domain}/magaza`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: `${SITE_CONFIG.domain}/urunler/${p.slug}`,
      })),
    },
  };

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Online Mağaza", url: "/magaza" },
        ])}
      />
      <JsonLd data={shopJsonLd} />

      <section className="lifego-navy-hero text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <ShoppingBag className="w-3.5 h-3.5" />
            Güvenli Sipariş • 81 İl Hizmet
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            LifeGO mobil Online Mağaza
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Tüm cihazlar <strong>12 ay M2M data hattı + mobil yazılım + ücretsiz kargo</strong>{" "}
            dahil satılır. Çoklu alımlarda otomatik filo iskontosu sepette hesaplanır.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ShopCatalogClient products={PRODUCTS} />
        </div>
      </section>
    </>
  );
}
