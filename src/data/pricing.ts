export interface FleetDiscountTier {
  id: string;
  label: string;
  minVehicles: number;
  maxVehicles: number | null;
  discountRate: number; // e.g., 0.08 = 8%
  discountLabel: string;
  note: string;
}

export const PACKAGE_INCLUSIONS = [
  "İlk 12 ay çoklu operatör (Turkcell / Vodafone / Türk Telekom uyumlu) M2M data hattı",
  "Türkçe iOS, Android ve Web canlı takip uygulaması + 365 gün geçmiş rota",
  "BTK IMEI kayıtlı orijinal 4G LTE Cat-1 donanım",
  "2 yıl birebir cihaz değişim garantisi",
  "Türkiye geneli ücretsiz kargo (1–3 iş günü) ve 14 gün yasal iade hakkı",
  "7/24 Türkçe teknik destek ve 81 ilde yetkili montaj koordinasyonu",
];

export const FLEET_DISCOUNT_TIERS: FleetDiscountTier[] = [
  {
    id: "tier-1",
    label: "1 – 4 Araç",
    minVehicles: 1,
    maxVehicles: 4,
    discountRate: 0,
    discountLabel: "Liste Fiyatı",
    note: "Bireysel ve küçük işletme paketleri (12 ay M2M dahil)",
  },
  {
    id: "tier-2",
    label: "5 – 19 Araç",
    minVehicles: 5,
    maxVehicles: 19,
    discountRate: 0.08,
    discountLabel: "%8 Filo İskontosu",
    note: "KOBİ satış, servis ve dağıtım filoları için toplu alım indirimi",
  },
  {
    id: "tier-3",
    label: "20 – 49 Araç",
    minVehicles: 20,
    maxVehicles: 49,
    discountRate: 0.14,
    discountLabel: "%14 Filo İskontosu",
    note: "Özel müşteri temsilcisi + öncelikli 81 il yerinde montaj planlaması",
  },
  {
    id: "tier-4",
    label: "50+ Araç",
    minVehicles: 50,
    maxVehicles: null,
    discountRate: 0.2,
    discountLabel: "%20 Kurumsal Proje",
    note: "Özel API/ERP entegrasyonu, SLA ve yıllık sabit yenileme garantisi",
  },
];

export const ANNUAL_RENEWAL_INFO = {
  title: "İlk Yıl Sonrası Yenileme & Taahhüt Politikası",
  summary:
    "Tüm LifeGO mobil paketlerinde cihaz mülkiyeti tamamen size aittir. İlk 12 ay M2M data hattı ve yazılım ücretsiz dahildir; uzun vadeli zorunlu taahhüt veya aylık sürpriz fatura aşımı yoktur.",
  points: [
    "12 ay sonunda yalnızca yıllık M2M veri hattı + bulut yazılım yenileme bedeli ödenir.",
    "Dilerseniz LifeGO'nun sabit fiyatlı kurumsal M2M hattını kullanmaya devam edebilir, dilerseniz kendi kurumsal data hattınızı takabilirsiniz.",
    "Filo sayısı arttıkça yıllık yenilemede ek kademeli iskonto uygulanır.",
  ],
};

export const AIRTAG_VS_GPS_COMPARISON = {
  headers: ["Özellik", "Apple AirTag / Bluetooth Etiket", "LifeGO 4G LTE Araç Takip Cihazı"],
  rows: [
    ["Çekim Menzili & Şebeke", "Yalnızca yakındaki iPhone Bluetooth ağı (kırsalda çalışmaz)", "Türkiye geneli 4G LTE Cat-1 M2M + GPS/GLONASS/Galileo"],
    ["Gerçek Zamanlı Harita & Hız", "Yok — gecikmeli ve yaklaşık konum", "1–2 metre hassasiyetle saniyelik canlı konum, hız ve yön"],
    ["Uzaktan Motor Blokaj", "Yok", "Var (LG-100 Pro, LG-200 Moto vb. hız kontrollü güvenli blokaj)"],
    ["Çekici / Eğim / Sökülme Alarmı", "Yok", "Anlık yüksek öncelikli push & dahili yedek batarya alarmı"],
    ["Hırsıza Uyarı Gönderme Riski", "Var — hırsızın telefonuna 'bilinmeyen etiket' bildirimi düşer", "Yok — tamamen gizli çalışır, hırsızı uyarmaz"],
    ["Geçmiş Rota & Raporlama", "Yok (365 gün rota ve Excel/PDF alınamaz)", "365 gün animasyonlu geçmiş rota, km, rölanti ve yakıt raporu"],
    ["Yasal Filo / U-ETDS Uyumu", "Yok", "BTK IMEI kayıtlı, 6698 KVKK ve U-ETDS %100 uyumlu"],
  ],
};

export function getDiscountTier(vehicleCount: number): FleetDiscountTier {
  const count = Math.max(1, Math.round(vehicleCount));
  for (let i = FLEET_DISCOUNT_TIERS.length - 1; i >= 0; i--) {
    if (count >= FLEET_DISCOUNT_TIERS[i].minVehicles) {
      return FLEET_DISCOUNT_TIERS[i];
    }
  }
  return FLEET_DISCOUNT_TIERS[0];
}

export function calculateFleetEstimate({
  unitPrice,
  vehicleCount,
  monthlyFuelPerVehicle,
}: {
  unitPrice: number;
  vehicleCount: number;
  monthlyFuelPerVehicle: number;
}) {
  const safeCount = Math.min(5000, Math.max(1, Math.round(vehicleCount || 1)));
  const safeFuel = Math.max(0, Number(monthlyFuelPerVehicle) || 0);
  const tier = getDiscountTier(safeCount);
  const discountedUnitPrice = Math.round(unitPrice * (1 - tier.discountRate));
  const totalPackagePrice = discountedUnitPrice * safeCount;
  // Conservative average fuel & idling optimization estimate: 18%
  const savingsRate = safeCount >= 5 ? 0.18 : 0.12;
  const estimatedMonthlyFuelSavings = Math.round(safeFuel * safeCount * savingsRate);
  const estimatedAnnualFuelSavings = estimatedMonthlyFuelSavings * 12;
  const paybackMonths =
    estimatedMonthlyFuelSavings > 0
      ? Number((totalPackagePrice / estimatedMonthlyFuelSavings).toFixed(1))
      : null;

  return {
    tier,
    discountRate: tier.discountRate,
    discountedUnitPrice,
    totalPackagePrice,
    estimatedMonthlyFuelSavings,
    estimatedAnnualFuelSavings,
    savingsRate,
    paybackMonths,
  };
}
