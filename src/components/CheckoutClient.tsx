"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  AlertCircle,
  ShieldCheck,
  Truck,
  ArrowLeft,
  CreditCard,
  Banknote,
  Building2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsappUrl } from "@/lib/site";

const TURKEY_CITIES = [
  "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Kocaeli", "Mersin",
  "Diyarbakır", "Hatay", "Manisa", "Kayseri", "Samsun", "Balıkesir", "Kahramanmaraş", "Van", "Aydın", "Denizli",
  "Sakarya", "Tekirdağ", "Muğla", "Eskişehir", "Mardin", "Malatya", "Trabzon", "Erzurum", "Ordu", "Afyonkarahisar",
  "Sivas", "Adıyaman", "Zonguldak", "Tokat", "Elazığ", "Şanlıurfa", "Çanakkale", "Kütahya", "Isparta", "Edirne",
  "Aksaray", "Düzce", "Giresun", "Kastamonu", "Çorum", "Uşak", "Niğde", "Bolu", "Rize", "Yalova",
  "Amasya", "Batman", "Siirt", "Şırnak", "Kars", "Ağrı", "Muş", "Bitlis", "Hakkari", "Bingöl",
  "Tunceli", "Erzincan", "Bayburt", "Gümüşhane", "Artvin", "Ardahan", "Iğdır", "Sinop", "Bartın", "Karabük",
  "Kırıkkale", "Kırşehir", "Nevşehir", "Yozgat", "Çankırı", "Karaman", "Kırklareli", "Bilecik", "Burdur", "Osmaniye", "Kilis",
];

type PaymentMethod = "havale" | "kapida" | "kart";

export default function CheckoutClient() {
  const { items, totalItems, subtotal, fleetTier, fleetDiscountAmount, totalAfterDiscount, clearCart } =
    useCart();

  const [customerType, setCustomerType] = useState<"bireysel" | "kurumsal">("bireysel");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("İstanbul");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [taxOffice, setTaxOffice] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [mountingPreference, setMountingPreference] = useState("81 İl Yetkili Montaj İstiyorum");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("havale");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    orderId: string;
    grandTotal: number;
    paymentMethod: PaymentMethod;
    customerName: string;
  } | null>(null);

  const havaleDiscount = paymentMethod === "havale" ? Math.round(totalAfterDiscount * 0.05) : 0;
  const grandTotal = Math.max(0, totalAfterDiscount - havaleDiscount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || items.length === 0) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerType,
          fullName,
          phone,
          email,
          city,
          district,
          address,
          companyName,
          taxOffice,
          taxNumber,
          mountingPreference,
          paymentMethod,
          notes,
          items: items.map((i) => ({ slug: i.product.slug, quantity: i.quantity })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        orderId?: string;
        summary?: { grandTotal?: number };
        error?: string;
      };
      if (!res.ok || !data.ok || !data.orderId) {
        setErrorMsg(data.error || "Sipariş oluşturulamadı. Lütfen bilgileri kontrol edin.");
        return;
      }

      setOrderResult({
        orderId: data.orderId,
        grandTotal: data.summary?.grandTotal ?? grandTotal,
        paymentMethod,
        customerName: fullName,
      });
      clearCart();
    } catch {
      setErrorMsg("Bağlantı hatası oluştu. Lütfen tekrar deneyin veya WhatsApp üzerinden sipariş verin.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderResult) {
    const payLabel =
      orderResult.paymentMethod === "havale"
        ? "Havale / EFT (%5 indirimli)"
        : orderResult.paymentMethod === "kapida"
          ? "Kapıda Ödeme"
          : "Kredi Kartı / Online Ödeme Talebi";
    const waText = `Merhaba LifeGO mobil, yeni siparişim oluşturuldu. Sipariş No: ${orderResult.orderId}, Ad: ${orderResult.customerName}, Tutar: ${orderResult.grandTotal.toLocaleString("tr-TR")} ₺, Ödeme: ${payLabel}. Onay ve kargo bilgisi alabilir miyim?`;

    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-emerald-200 shadow-xl p-8 sm:p-10 text-center space-y-5">
        <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
        <h2 className="text-3xl font-extrabold text-[#0B2545]">Siparişiniz Alındı!</h2>
        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-sm font-extrabold text-emerald-800">
          Sipariş No: {orderResult.orderId}
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Teşekkürler <strong>{orderResult.customerName}</strong>. Toplam{" "}
          <strong>{orderResult.grandTotal.toLocaleString("tr-TR")} ₺</strong> tutarındaki siparişiniz{" "}
          <strong>{payLabel}</strong> tercihiyle kaydedildi. Satış temsilcimiz ödeme ve kargo/montaj
          planlaması için en kısa sürede sizi arayacaktır.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={buildWhatsappUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm inline-flex items-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp&apos;tan Siparişi Hızlandır
          </a>
          <Link
            href="/magaza"
            className="px-6 py-3.5 rounded-xl bg-[#0B2545] text-white font-bold text-sm"
          >
            Mağazaya Dön
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-14 space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0B2545]">Sepetiniz boş</h2>
        <p className="text-sm text-slate-600">
          Sipariş tamamlamak için önce mağazamızdan en az bir cihaz ekleyin.
        </p>
        <Link
          href="/magaza"
          className="inline-flex px-6 py-3 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm"
        >
          Mağazaya Git
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <Link
          href="/sepet"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0B2545]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Sepete Dön
        </Link>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm font-semibold text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Customer Type */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#0B2545]">1. Fatura &amp; Müşteri Tipi</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCustomerType("bireysel")}
              className={`py-3 rounded-xl border text-sm font-bold transition cursor-pointer ${
                customerType === "bireysel"
                  ? "bg-[#0B2545] text-white border-[#0B2545]"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              Bireysel
            </button>
            <button
              type="button"
              onClick={() => setCustomerType("kurumsal")}
              className={`py-3 rounded-xl border text-sm font-bold transition cursor-pointer ${
                customerType === "kurumsal"
                  ? "bg-[#0B2545] text-white border-[#0B2545]"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              Kurumsal / Şirket
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Ad Soyad *</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Telefon *</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">E-Posta (Fatura &amp; Panel)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
            />
          </div>

          {customerType === "kurumsal" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-600 mb-1.5">Firma Unvanı</label>
                <input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">Vergi Dairesi</label>
                <input
                  value={taxOffice}
                  onChange={(e) => setTaxOffice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1.5">Vergi No</label>
                <input
                  value={taxNumber}
                  onChange={(e) => setTaxNumber(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Shipping & Mounting */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#0B2545]">2. Teslimat &amp; Montaj Tercihi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">İl *</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00B4D8]"
              >
                {TURKEY_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">İlçe</label>
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Açık Adres *</label>
            <textarea
              required
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Mahalle, sokak, bina ve daire numarası"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Montaj Tercihi</label>
            <select
              value={mountingPreference}
              onChange={(e) => setMountingPreference(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00B4D8]"
            >
              <option>81 İl Yetkili Montaj İstiyorum</option>
              <option>Kendim Takacağım (OBD / Bataryalı)</option>
              <option>Kurumsal Toplu Yerinde Montaj</option>
            </select>
          </div>
        </div>

        {/* Payment */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#0B2545]">3. Ödeme Yöntemi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("havale")}
              className={`p-4 rounded-2xl border text-left space-y-1.5 transition cursor-pointer ${
                paymentMethod === "havale"
                  ? "border-emerald-500 bg-emerald-50 text-[#0B2545]"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <Building2 className="w-5 h-5 text-emerald-600" />
              <div className="text-xs font-extrabold">Havale / EFT</div>
              <div className="text-[11px] text-emerald-700 font-bold">Ek %5 İndirim</div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("kapida")}
              className={`p-4 rounded-2xl border text-left space-y-1.5 transition cursor-pointer ${
                paymentMethod === "kapida"
                  ? "border-[#00B4D8] bg-sky-50 text-[#0B2545]"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <Banknote className="w-5 h-5 text-[#00B4D8]" />
              <div className="text-xs font-extrabold">Kapıda Ödeme</div>
              <div className="text-[11px] text-slate-500">Nakit / POS</div>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("kart")}
              className={`p-4 rounded-2xl border text-left space-y-1.5 transition cursor-pointer ${
                paymentMethod === "kart"
                  ? "border-[#F7941D] bg-amber-50 text-[#0B2545]"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <CreditCard className="w-5 h-5 text-[#F7941D]" />
              <div className="text-xs font-extrabold">Kredi Kartı</div>
              <div className="text-[11px] text-slate-500">3D Secure Link</div>
            </button>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">Sipariş Notu (İsteğe bağlı)</label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Araç marka/model veya teslimat notu"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B4D8]"
            />
          </div>
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <aside className="lg:col-span-5 rounded-3xl bg-[#0B2545] text-white p-6 sm:p-8 space-y-5 shadow-xl">
        <h2 className="text-xl font-extrabold">Sipariş Özeti ({totalItems} ürün)</h2>

        <ul className="space-y-3 border-b border-white/15 pb-4 text-xs">
          {items.map(({ product, quantity, lineTotal }) => (
            <li key={product.slug} className="flex items-start justify-between gap-3">
              <span className="text-slate-200">
                <strong>{quantity}x</strong> {product.shortTitle}
              </span>
              <span className="font-bold whitespace-nowrap">{lineTotal.toLocaleString("tr-TR")} ₺</span>
            </li>
          ))}
        </ul>

        <div className="space-y-2.5 text-sm border-b border-white/15 pb-4">
          <div className="flex justify-between text-slate-300">
            <span>Ara Toplam</span>
            <span>{subtotal.toLocaleString("tr-TR")} ₺</span>
          </div>
          {fleetDiscountAmount > 0 && (
            <div className="flex justify-between text-emerald-300 font-bold">
              <span>{fleetTier.discountLabel}</span>
              <span>-{fleetDiscountAmount.toLocaleString("tr-TR")} ₺</span>
            </div>
          )}
          {havaleDiscount > 0 && (
            <div className="flex justify-between text-emerald-300 font-bold">
              <span>Havale / EFT Ek %5 İndirim</span>
              <span>-{havaleDiscount.toLocaleString("tr-TR")} ₺</span>
            </div>
          )}
          <div className="flex justify-between text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4" /> Kargo
            </span>
            <span className="font-bold">Ücretsiz</span>
          </div>
        </div>

        <div className="flex justify-between text-2xl font-extrabold">
          <span>Ödenecek Tutar</span>
          <span className="text-[#F7941D]">{grandTotal.toLocaleString("tr-TR")} ₺</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-xl lifego-gradient-bg text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 disabled:opacity-60 transition cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sipariş Oluşturuluyor...
            </>
          ) : (
            <>Siparişi Onayla ve Gönder</>
          )}
        </button>

        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <ShieldCheck className="w-4 h-4 text-[#00B4D8] shrink-0" />
          Sunucu tarafı fiyat doğrulaması • BTK IMEI kayıtlı • 14 gün iade
        </div>
      </aside>
    </form>
  );
}
