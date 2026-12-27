"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Percent, Search, ShieldCheck, Truck, X } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { FLEET_DISCOUNT_TIERS } from "@/data/pricing";
import AddToCartButton from "@/components/AddToCartButton";

const SHOP_CATEGORIES: { id: string; label: string; categories: ProductItem["category"][] }[] = [
  { id: "all", label: "Tümü", categories: [] },
  { id: "kablolu", label: "Kablolu / Filo", categories: ["arac-takip", "kurumsal"] },
  { id: "bireysel", label: "Bireysel / OBD", categories: ["bireysel"] },
  { id: "bataryali", label: "Kablosuz / Bataryalı", categories: ["bataryali"] },
  { id: "motosiklet", label: "Motosiklet", categories: ["motosiklet"] },
  { id: "yat-tekne", label: "Yat & Tekne", categories: ["yat-tekne"] },
  { id: "karavan", label: "Karavan", categories: ["karavan"] },
  { id: "kamera", label: "4G AI Kamera", categories: ["kamera"] },
];

type SortMode = "featured" | "price-asc" | "price-desc";

export default function ShopCatalogClient({ products }: { products: ProductItem[] }) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const visibleProducts = useMemo(() => {
    const active = SHOP_CATEGORIES.find((c) => c.id === selectedCat);
    const normalizedQ = query.trim().toLocaleLowerCase("tr-TR");

    const list = products.filter((p) => {
      const catOk =
        !active || active.categories.length === 0 || active.categories.includes(p.category);
      if (!catOk) return false;
      if (!normalizedQ) return true;
      const hay = [p.name, p.shortTitle, p.code, p.categoryLabel, p.summary, ...p.highlights]
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return hay.includes(normalizedQ);
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    return list;
  }, [products, selectedCat, query, sortBy]);

  return (
    <div className="space-y-8">
      {/* Discount & Trust Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-center gap-3">
          <Percent className="w-6 h-6 text-[#00B4D8] shrink-0" />
          <div className="text-xs text-[#0B2545]">
            <div className="font-extrabold">Otomatik Filo İndirimi</div>
            <div>{FLEET_DISCOUNT_TIERS.slice(1).map((t) => `${t.minVehicles}+ %${Math.round(t.discountRate * 100)}`).join(" • ")}</div>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
          <Truck className="w-6 h-6 text-emerald-600 shrink-0" />
          <div className="text-xs text-[#0B2545]">
            <div className="font-extrabold">Ücretsiz Kargo &amp; Havale Ek %5</div>
            <div>1–3 iş gününde teslim • 12 ay M2M hat dahil</div>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#F7941D] shrink-0" />
          <div className="text-xs text-[#0B2545]">
            <div className="font-extrabold">BTK IMEI Kayıtlı • 2 Yıl Garanti</div>
            <div>14 gün yasal iade &amp; 81 il servis desteği</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mağazada ara (OBD, bataryalı, motor blokaj, tekne)..."
              aria-label="Mağazada ürün ara"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2545] focus:outline-none focus:border-[#00B4D8]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Aramayı temizle"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2545] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500">
              {visibleProducts.length} ürün
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label="Sıralama"
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0B2545] focus:outline-none focus:border-[#00B4D8]"
            >
              <option value="featured">Önerilen Sıralama</option>
              <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
              <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SHOP_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedCat === cat.id
                  ? "bg-[#0B2545] text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#00B4D8] hover:text-[#00B4D8]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {visibleProducts.map((product) => {
          const isAvailable = product.inStock !== false;
          return (
            <article
              key={product.slug}
              className="group rounded-3xl border border-slate-200 overflow-hidden bg-white hover:shadow-xl hover:border-[#00B4D8]/50 transition flex flex-col"
            >
              <Link href={`/urunler/${product.slug}`} className="relative block bg-slate-50">
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[11px] font-bold bg-[#0B2545] text-white">
                  {product.badge}
                </span>
                <span
                  className={`absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    isAvailable
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-500 text-white"
                  }`}
                >
                  {isAvailable ? "Stokta" : "Tükendi"}
                </span>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={450}
                  className="w-full aspect-[4/3] object-contain bg-slate-50 group-hover:scale-103 transition duration-300"
                />
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-[#00B4D8] uppercase">
                    {product.categoryLabel}
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B2545] leading-snug">
                    <Link href={`/urunler/${product.slug}`} className="hover:text-[#00B4D8] transition">
                      {product.shortTitle}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-600 line-clamp-2">{product.summary}</p>
                  <ul className="space-y-1 pt-1">
                    {product.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="text-[11px] text-slate-700 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-slate-500">
                        {product.shippingLabel || "Ücretsiz Kargo • 12 Ay M2M Dahil"}
                      </div>
                      <div className="text-2xl font-extrabold text-[#0B2545]">
                        {product.priceNumeric.toLocaleString("tr-TR")} ₺
                      </div>
                    </div>
                    <Link
                      href={`/urunler/${product.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8] hover:text-[#0B2545]"
                    >
                      Detay <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <AddToCartButton slug={product.slug} size="sm" />
                    <AddToCartButton
                      slug={product.slug}
                      label="Hemen Al"
                      redirectToCheckout
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
