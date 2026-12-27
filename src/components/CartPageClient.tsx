"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag, Truck, Percent, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPageClient() {
  const {
    items,
    totalItems,
    subtotal,
    fleetTier,
    nextTier,
    itemsToNextTier,
    fleetDiscountAmount,
    totalAfterDiscount,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const havalePreviewDiscount = Math.round(totalAfterDiscount * 0.05);
  const havalePreviewTotal = totalAfterDiscount - havalePreviewDiscount;

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#0B2545]">Sepetinizde ürün bulunmuyor</h2>
        <p className="text-sm text-slate-600">
          Kablolu, kablosuz, OBD, motosiklet, tekne/yat veya karavan araç takip cihazlarımızı
          mağazadan inceleyip sepete ekleyebilirsiniz.
        </p>
        <Link
          href="/magaza"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm shadow-lg"
        >
          Online Mağazaya Git <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Items List */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B2545]">Sepetteki Ürünler ({totalItems})</h2>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-bold text-slate-500 hover:text-rose-600 transition cursor-pointer"
          >
            Sepeti Temizle
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-[#0B2545] flex items-center gap-2.5">
          <Percent className="w-4 h-4 text-[#00B4D8] shrink-0" />
          {nextTier ? (
            <span>
              <strong>{nextTier.discountLabel}</strong> kazanmak için{" "}
              <strong>{itemsToNextTier} adet daha</strong> ürün ekleyin.
            </span>
          ) : (
            <span>
              Harika! <strong>{fleetTier.discountLabel}</strong> maksimum filo indiriminiz aktif.
            </span>
          )}
        </div>

        <div className="space-y-4">
          {items.map(({ product, quantity, lineTotal }) => (
            <div
              key={product.slug}
              className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <Link href={`/urunler/${product.slug}`} className="shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={120}
                  height={90}
                  className="w-full sm:w-28 h-24 rounded-2xl object-contain bg-slate-50 border border-slate-100"
                />
              </Link>

              <div className="flex-1 space-y-1">
                <div className="text-xs font-bold text-[#00B4D8] uppercase">{product.categoryLabel}</div>
                <Link
                  href={`/urunler/${product.slug}`}
                  className="text-base font-extrabold text-[#0B2545] hover:text-[#00B4D8]"
                >
                  {product.name}
                </Link>
                <div className="text-xs text-slate-500">
                  Birim Fiyat: {product.priceNumeric.toLocaleString("tr-TR")} ₺ • 12 Ay M2M Dahil
                </div>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3">
                <div className="inline-flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.slug, quantity - 1)}
                    aria-label="Adet azalt"
                    className="px-3 py-2 hover:bg-slate-200 text-[#0B2545] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 py-2 text-sm font-extrabold text-[#0B2545] min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.slug, quantity + 1)}
                    aria-label="Adet artır"
                    className="px-3 py-2 hover:bg-slate-200 text-[#0B2545] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-extrabold text-[#0B2545]">
                    {lineTotal.toLocaleString("tr-TR")} ₺
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(product.slug)}
                    aria-label="Ürünü kaldır"
                    className="p-2 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <aside className="lg:col-span-4 rounded-3xl bg-[#0B2545] text-white p-6 sm:p-7 space-y-5 shadow-xl">
        <h2 className="text-xl font-extrabold">Sipariş Özeti</h2>

        <div className="space-y-3 text-sm border-b border-white/15 pb-4">
          <div className="flex items-center justify-between text-slate-300">
            <span>Ara Toplam ({totalItems} ürün)</span>
            <span className="font-bold text-white">{subtotal.toLocaleString("tr-TR")} ₺</span>
          </div>
          {fleetDiscountAmount > 0 && (
            <div className="flex items-center justify-between text-emerald-300 font-bold">
              <span>{fleetTier.discountLabel}</span>
              <span>-{fleetDiscountAmount.toLocaleString("tr-TR")} ₺</span>
            </div>
          )}
          <div className="flex items-center justify-between text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4" /> Kargo
            </span>
            <span className="font-bold">Ücretsiz</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xl font-extrabold">
            <span>Toplam</span>
            <span className="text-[#F7941D]">{totalAfterDiscount.toLocaleString("tr-TR")} ₺</span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 text-xs text-sky-200">
            Havale / EFT ile öderseniz ek <strong>%5 indirim</strong> ({havalePreviewDiscount.toLocaleString("tr-TR")} ₺) ile{" "}
            <strong className="text-white">{havalePreviewTotal.toLocaleString("tr-TR")} ₺</strong>
          </div>
        </div>

        <Link
          href="/siparis-tamamla"
          className="w-full py-3.5 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition"
        >
          Siparişi Tamamla <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/magaza"
          className="block text-center text-xs font-bold text-sky-300 hover:text-white transition"
        >
          Alışverişe Devam Et
        </Link>

        <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-300">
          <ShieldCheck className="w-4 h-4 text-[#00B4D8] shrink-0" />
          BTK IMEI kayıtlı • 2 yıl birebir garanti • 14 gün yasal iade
        </div>
      </aside>
    </div>
  );
}
