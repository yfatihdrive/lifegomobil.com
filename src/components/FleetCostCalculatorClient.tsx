"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, MessageCircle, TrendingDown } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { calculateFleetEstimate } from "@/data/pricing";
import { buildWhatsappUrl } from "@/lib/site";

type VehicleGroup =
  | "binek"
  | "ticari"
  | "motosiklet"
  | "tekne"
  | "karavan"
  | "tir"
  | "servis";

type MountPref = "kablolu" | "obd" | "kablosuz";

const VEHICLE_GROUPS: { id: VehicleGroup; label: string; defaultFuel: number }[] = [
  { id: "binek", label: "Binek / Bireysel", defaultFuel: 4500 },
  { id: "ticari", label: "Ticari Filo / Hafif Ticari", defaultFuel: 11000 },
  { id: "motosiklet", label: "Motosiklet / Kurye", defaultFuel: 2500 },
  { id: "tekne", label: "Yat & Tekne", defaultFuel: 15000 },
  { id: "karavan", label: "Karavan", defaultFuel: 6000 },
  { id: "tir", label: "Tır / Soğuk Zincir", defaultFuel: 45000 },
  { id: "servis", label: "Servis (U-ETDS)", defaultFuel: 18000 },
];

const MOUNT_PREFS: { id: MountPref; label: string; desc: string }[] = [
  { id: "kablolu", label: "Kablolu (Motor Blokajlı)", desc: "7/24 şarj derdi yok" },
  { id: "obd", label: "Tak-Çalıştır OBD", desc: "10 sn, garanti dostu" },
  { id: "kablosuz", label: "Kablosuz Bataryalı", desc: "90 gün mıknatıslı" },
];

function pickRecommendedSlug(group: VehicleGroup, mount: MountPref): string {
  if (mount === "kablosuz") return "lg-500-bataryali-miknatisli-gps-takip";
  if (group === "motosiklet") return "lg-200-motosiklet-takip-cihazi";
  if (group === "tekne") return "lg-300-yat-ve-tekne-takip-cihazi";
  if (group === "karavan") return "lg-400-akilli-karavan-takip-sistemi";
  if (group === "tir") return "lg-700-tir-dorse-filo-takip";
  if (group === "servis") return "lg-800-uetds-servis-takip-cihazi";
  if (mount === "obd") return "lg-110-obd-bireysel-arac-takip-cihazi";
  return "lg-100-pro-arac-takip-cihazi";
}

export default function FleetCostCalculatorClient({ products }: { products: ProductItem[] }) {
  const [vehicleGroup, setVehicleGroup] = useState<VehicleGroup>("ticari");
  const [mountPref, setMountPref] = useState<MountPref>("kablolu");
  const [vehicleCount, setVehicleCount] = useState(5);
  const [monthlyFuel, setMonthlyFuel] = useState(11000);

  const recommended = useMemo(() => {
    const slug = pickRecommendedSlug(vehicleGroup, mountPref);
    return products.find((p) => p.slug === slug) ?? products[0];
  }, [products, vehicleGroup, mountPref]);

  const estimate = useMemo(
    () =>
      calculateFleetEstimate({
        unitPrice: recommended.priceNumeric,
        vehicleCount,
        monthlyFuelPerVehicle: monthlyFuel,
      }),
    [recommended.priceNumeric, vehicleCount, monthlyFuel]
  );

  const handleGroupChange = (group: VehicleGroup) => {
    setVehicleGroup(group);
    const meta = VEHICLE_GROUPS.find((g) => g.id === group);
    if (meta) setMonthlyFuel(meta.defaultFuel);
  };

  const waMessage = `Merhaba LifeGO mobil, fiyat hesaplayıcıdan ${vehicleCount} adet ${recommended.code} (${estimate.tier.discountLabel}) için yaklaşık ${estimate.totalPackagePrice.toLocaleString("tr-TR")} ₺ tahmini paket gördüm. Detaylı teklif alabilir miyim?`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Inputs */}
      <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#0B2545] text-[#F7941D] flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0B2545]">Parametrelerinizi Seçin</h2>
            <p className="text-xs text-slate-500">
              Hesaplama anlık olarak 2026 LifeGO paket fiyatları üzerinden yapılır.
            </p>
          </div>
        </div>

        {/* Vehicle Group */}
        <div className="space-y-2.5">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            1. Araç / Taşıt Tipi
          </label>
          <div className="flex flex-wrap gap-2">
            {VEHICLE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleGroupChange(g.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  vehicleGroup === g.id
                    ? "bg-[#0B2545] text-white shadow-sm"
                    : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-[#00B4D8]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mount Preference */}
        <div className="space-y-2.5">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            2. Kurulum Tercihi
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MOUNT_PREFS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMountPref(m.id)}
                className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  mountPref === m.id
                    ? "border-[#00B4D8] bg-sky-50 text-[#0B2545]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <div className="text-xs font-extrabold">{m.label}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Count */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              3. Araç Sayısı
            </label>
            <span className="text-sm font-extrabold text-[#0B2545]">{vehicleCount} Araç</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={100}
              value={Math.min(100, vehicleCount)}
              onChange={(e) => setVehicleCount(Number(e.target.value))}
              aria-label="Araç sayısı kaydırıcı"
              className="flex-1 accent-[#00B4D8]"
            />
            <input
              type="number"
              min={1}
              max={500}
              value={vehicleCount}
              onChange={(e) => setVehicleCount(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
              aria-label="Araç sayısı"
              className="w-24 px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2545] text-center"
            />
          </div>
        </div>

        {/* Fuel Spend */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              4. Araç Başı Aylık Ortalama Yakıt Gideri (₺)
            </label>
            <span className="text-sm font-extrabold text-[#0B2545]">
              {monthlyFuel.toLocaleString("tr-TR")} ₺
            </span>
          </div>
          <input
            type="number"
            min={0}
            max={250000}
            step={500}
            value={monthlyFuel}
            onChange={(e) => setMonthlyFuel(Math.max(0, Number(e.target.value) || 0))}
            aria-label="Araç başı aylık ortalama yakıt gideri"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2545] focus:outline-none focus:border-[#00B4D8]"
          />
          <p className="text-[11px] text-slate-500">
            5+ araçlık filolarda muhafazakâr %18, 1–4 araçta %12 yakıt &amp; rölanti optimizasyonu varsayılır.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-5 rounded-3xl bg-[#0B2545] text-white p-6 sm:p-8 shadow-xl space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            Önerilen Cihaz • {estimate.tier.discountLabel}
          </div>
          <h3 className="text-2xl font-extrabold">{recommended.code}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{recommended.summary}</p>
          <Link
            href={`/urunler/${recommended.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#00B4D8] hover:text-white pt-1"
          >
            Teknik Detayları İncele <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="border-t border-white/15 pt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Birim Paket Fiyatı (12 Ay M2M Dahil)</span>
            <span className="font-bold">{estimate.discountedUnitPrice.toLocaleString("tr-TR")} ₺</span>
          </div>
          <div className="flex items-center justify-between text-lg">
            <span className="font-bold">Toplam Tahmini Yatırım</span>
            <span className="font-extrabold text-[#F7941D]">
              {estimate.totalPackagePrice.toLocaleString("tr-TR")} ₺
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
            <TrendingDown className="w-4 h-4" />
            Tahmini Yakıt Tasarrufu (%{Math.round(estimate.savingsRate * 100)})
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <div className="text-[11px] text-slate-300">Aylık Tasarruf</div>
              <div className="text-lg font-extrabold text-white">
                {estimate.estimatedMonthlyFuelSavings.toLocaleString("tr-TR")} ₺
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-300">Yıllık Tasarruf</div>
              <div className="text-lg font-extrabold text-emerald-300">
                {estimate.estimatedAnnualFuelSavings.toLocaleString("tr-TR")} ₺
              </div>
            </div>
          </div>
          {estimate.paybackMonths !== null && (
            <div className="text-xs text-sky-200 pt-1 border-t border-white/10">
              Tahmini Amortisman Süresi: <strong>~{estimate.paybackMonths} ay</strong>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={buildWhatsappUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4" />
            Bu Hesabı WhatsApp&apos;a Gönder
          </a>
          <Link
            href="/iletisim"
            data-track="quote"
            className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm text-center transition"
          >
            Resmi Kurumsal Teklif Formuna Geç
          </Link>
        </div>
      </div>
    </div>
  );
}
