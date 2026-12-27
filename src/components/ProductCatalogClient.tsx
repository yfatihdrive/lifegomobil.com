"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Search, X } from "lucide-react";
import type { ProductItem } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

const FILTER_OPTIONS: { id: string; label: string; categories: ProductItem["category"][] }[] = [
  { id: "all", label: "Tümü (9)", categories: [] },
  { id: "kablolu", label: "Kablolu / Filo", categories: ["arac-takip", "kurumsal"] },
  { id: "bireysel", label: "Bireysel / OBD", categories: ["bireysel"] },
  { id: "bataryali", label: "Kablosuz / Bataryalı", categories: ["bataryali"] },
  { id: "motosiklet", label: "Motosiklet", categories: ["motosiklet"] },
  { id: "yat-tekne", label: "Yat & Tekne", categories: ["yat-tekne"] },
  { id: "karavan", label: "Karavan", categories: ["karavan"] },
  { id: "kamera", label: "4G AI Kamera", categories: ["kamera"] },
];

export default function ProductCatalogClient({ products }: { products: ProductItem[] }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const paramQ = searchParams.get("q") || "";
    if (!paramQ) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setQuery(paramQ);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const active = FILTER_OPTIONS.find((f) => f.id === selectedFilter);
    const normalizedQ = query.trim().toLocaleLowerCase("tr-TR");

    return products.filter((p) => {
      const matchesCat =
        !active || active.categories.length === 0 || active.categories.includes(p.category);
      if (!matchesCat) return false;
      if (!normalizedQ) return true;

      const haystack = [
        p.name,
        p.shortTitle,
        p.code,
        p.categoryLabel,
        p.summary,
        p.badge,
        ...p.highlights,
      ]
        .join(" ")
        .toLocaleLowerCase("tr-TR");

      return haystack.includes(normalizedQ);
    });
  }, [products, selectedFilter, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cihaz veya özellik ara (ör: OBD, bataryalı, motor blokaj, tekne)..."
              aria-label="Araç takip cihazı ara"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#0B2545] focus:outline-none focus:border-[#00B4D8]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Aramayı temizle"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2545]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="text-xs font-bold text-slate-500">
            {filteredProducts.length} / {products.length} ürün listeleniyor
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = selectedFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedFilter(opt.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? "bg-[#0B2545] text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#00B4D8] hover:text-[#00B4D8]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center space-y-3">
          <div className="text-lg font-extrabold text-[#0B2545]">
            Aramanızla eşleşen cihaz bulunamadı
          </div>
          <p className="text-sm text-slate-600">
            Farklı bir anahtar kelime deneyebilir veya tüm cihazları tekrar görüntüleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedFilter("all");
            }}
            className="px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-xs font-bold cursor-pointer"
          >
            Tüm Filtreleri Temizle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className="group rounded-3xl border border-slate-200 overflow-hidden bg-white hover:shadow-xl hover:border-[#00B4D8]/50 transition flex flex-col"
            >
              <Link href={`/urunler/${product.slug}`} className="relative block bg-slate-50">
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold bg-[#0B2545] text-white">
                  {product.badge}
                </span>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={450}
                  className="w-full aspect-[4/3] object-contain bg-slate-50"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-[#00B4D8] uppercase">
                    {product.categoryLabel}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0B2545]">
                    <Link href={`/urunler/${product.slug}`} className="hover:text-[#00B4D8]">
                      {product.shortTitle}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600">{product.summary}</p>
                  <ul className="space-y-1.5 pt-2">
                    {product.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#0B2545]">{product.priceLabel}</span>
                    <Link
                      href={`/urunler/${product.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8] hover:text-[#0B2545]"
                    >
                      Detay <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <AddToCartButton slug={product.slug} size="sm" className="w-full py-2 text-xs rounded-xl bg-[#0B2545] hover:bg-[#00B4D8] text-white" />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
