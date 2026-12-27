"use client";

import Link from "next/link";
import Image from "next/image";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Truck, Percent } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    fleetTier,
    nextTier,
    itemsToNextTier,
    fleetDiscountAmount,
    totalAfterDiscount,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Alışveriş Sepeti">
      <div
        className="absolute inset-0 bg-[#061529]/60 backdrop-blur-xs"
        onClick={() => setDrawerOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B2545] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F7941D]" />
            <div>
              <div className="text-base font-extrabold leading-tight">Sepetim ({totalItems})</div>
              <div className="text-[11px] text-sky-300">Ücretsiz Kargo • 12 Ay M2M Dahil</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Sepeti Kapat"
            className="p-2 rounded-xl hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fleet Discount Hint */}
        {totalItems > 0 && (
          <div className="px-5 py-2.5 bg-sky-50 border-b border-sky-100 text-xs text-[#0B2545] flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#00B4D8] shrink-0" />
            {nextTier ? (
              <span>
                <strong>{nextTier.discountLabel}</strong> için sepete{" "}
                <strong>{itemsToNextTier} adet daha</strong> ürün ekleyebilirsiniz.
              </span>
            ) : (
              <span>
                Tebrikler! <strong>{fleetTier.discountLabel}</strong> maksimum indirimi aktif.
              </span>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <div className="font-extrabold text-[#0B2545]">Sepetiniz şu an boş</div>
                <p className="text-xs text-slate-500 max-w-xs">
                  Mağazamızdan kablolu, kablosuz, OBD, motosiklet veya tekne GPS takip cihazı ekleyebilirsiniz.
                </p>
              </div>
              <Link
                href="/magaza"
                onClick={() => setDrawerOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-xs font-extrabold hover:bg-[#00B4D8] transition"
              >
                Mağazaya Git
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity, lineTotal }) => (
              <div
                key={product.slug}
                className="flex gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-white"
              >
                <Link
                  href={`/urunler/${product.slug}`}
                  onClick={() => setDrawerOpen(false)}
                  className="shrink-0"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={84}
                    height={63}
                    className="w-20 h-16 rounded-xl object-contain bg-slate-50 border border-slate-100"
                  />
                </Link>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/urunler/${product.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="text-xs font-extrabold text-[#0B2545] hover:text-[#00B4D8] line-clamp-2"
                    >
                      {product.shortTitle}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(product.slug)}
                      aria-label={`${product.code} sepetten çıkar`}
                      className="text-slate-400 hover:text-rose-600 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.slug, quantity - 1)}
                        aria-label="Adet azalt"
                        className="px-2 py-1 hover:bg-slate-100 text-[#0B2545] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 py-1 text-xs font-bold text-[#0B2545] min-w-[28px] text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.slug, quantity + 1)}
                        aria-label="Adet artır"
                        className="px-2 py-1 hover:bg-slate-100 text-[#0B2545] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-sm font-extrabold text-[#0B2545]">
                      {lineTotal.toLocaleString("tr-TR")} ₺
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Ara Toplam</span>
                <span className="font-semibold">{subtotal.toLocaleString("tr-TR")} ₺</span>
              </div>
              {fleetDiscountAmount > 0 && (
                <div className="flex items-center justify-between text-emerald-700 font-bold">
                  <span>{fleetTier.discountLabel}</span>
                  <span>-{fleetDiscountAmount.toLocaleString("tr-TR")} ₺</span>
                </div>
              )}
              <div className="flex items-center justify-between text-emerald-700">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Kargo
                </span>
                <span className="font-bold">Ücretsiz</span>
              </div>
              <div className="flex items-center justify-between text-base font-extrabold text-[#0B2545] pt-2 border-t border-slate-200">
                <span>Toplam</span>
                <span>{totalAfterDiscount.toLocaleString("tr-TR")} ₺</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/sepet"
                onClick={() => setDrawerOpen(false)}
                className="py-3 rounded-xl bg-white border border-slate-200 text-[#0B2545] font-bold text-xs text-center hover:border-[#00B4D8] transition"
              >
                Sepete Git
              </Link>
              <Link
                href="/siparis-tamamla"
                onClick={() => setDrawerOpen(false)}
                className="py-3 rounded-xl lifego-gradient-bg text-white font-extrabold text-xs inline-flex items-center justify-center gap-1 shadow-md hover:opacity-95 transition"
              >
                Siparişi Tamamla
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
