import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Motosiklet Takip Cihazı | IP67 Su Geçirmez ve Akü Korumalı",
  description:
    "Motosiklet, scooter ve kurye filoları için IP67 su geçirmez, eğim/devrilme sensörlü ve motosiklet aküsünü bitirmeyen 4G GPS takip cihazı.",
  alternates: { canonical: "/motosiklet-takip" },
};

export default function MotosikletTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-200-motosiklet-takip-cihazi", "lg-500-bataryali-miknatisli-gps-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="motosiklet-takip"
      badge="Motosiklet Takip Sistemi"
      h1="IP67 Su Geçirmez ve Akü Korumalı Motosiklet Takip Cihazı"
      lead="Motosiklet hırsızlıklarına karşı eğim, darbe, kamyonete yükleme alarmı ve uzaktan motor blokaj koruması."
      quickAnswer="LifeGO LG-200 Moto, 3 mA altındaki ultra düşük uyku akımıyla motosiklet aküsünü korur; IP67 tam su geçirmez yapısıyla yağmur ve yıkamadan etkilenmez. Kamyonete yükleme, gidon kilidi zorlama veya devrilme anında 3-eksenli ivmeölçer ile anlık mobil alarm üretir."
      products={selected}
      defaultQuoteType="Motosiklet / Karavan / Yat"
      features={[
        { title: "3-Eksenli Eğim & Darbe Sensörü", desc: "Motorunuz yerinden oynatıldığında veya devrildiğinde saniyeler içinde acil bildirim." },
        { title: "Motosiklet Akü Koruma Devresi", desc: "Kış aylarında dahi akü voltajını izleyerek akünün bitmesini önler." },
        { title: "Grenaj İçi Tam Gizli Montaj", desc: "Ultra ince gövdesiyle dışarıdan fark edilmez, basınçlı suya dayanıklıdır." },
      ]}
      comparisonTitle="Motosiklet Takip Modelleri Karşılaştırması"
      comparisonHeaders={["Model", "Koruma Sınıfı", "Akü / Enerji", "Motor Blokaj", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-200 Moto", "IP67 Tam Su Geçirmez", "9–90V DC (<3 mA uyku)", "Var", "2.390 ₺"],
        ["LG-500 Bataryalı", "IP67 Tam Su Geçirmez", "10.000 mAh (90 gün)", "Yok (Yedek gizli)", "3.290 ₺"],
      ]}
      suitableFor={[
        "Bireysel motosiklet, maxi scooter ve touring motor sahipleri",
        "Kurye ve paket servis işletmeleri (rota ve hız analizi)",
        "Elektrikli motosiklet, scooter ve ATV/UTV kullanıcıları",
      ]}
      notSuitableFor={[
        "OBD soketi arayan binek otomobil sahipleri → LG-110 OBD önerilir",
      ]}
      howToTitle="Motosiklet Takip Cihazı Kurulum Adımları"
      howToSteps={[
        { name: "Grenaj İçi Gizli Nokta", text: "Suya ve ısıya en uygun gizli iç nokta belirlenir." },
        { name: "Akü Koruma Bağlantısı", text: "9–90V sigortalı hat üzerinden motor aküsüne zarar vermeden bağlanır." },
        { name: "Eğim & Darbe Kalibrasyonu", text: "Ayak kaldırma, kamyonete yükleme ve devrilme hassasiyeti ayarlanır." },
        { name: "Canlı Test & Alarm", text: "Mobil bildirim ve opsiyonel motor blokaj testi ile teslim edilir." },
      ]}
      relatedCategories={[
        { label: "Kablosuz / Bataryalı", href: "/kablosuz-arac-takip-cihazi", desc: "Yedek ikinci gizli cihaz" },
        { label: "Bireysel Araç Takip", href: "/bireysel-arac-takip", desc: "Otomobil için çözümler" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Paket ve filo iskontosu" },
        { label: "Sıkça Sorulan Sorular", href: "/sss", desc: "Akü ve montaj yanıtları" },
      ]}
      faqs={[
        { question: "Elektrikli motosiklet ve scooterlarda çalışır mı?", answer: "Evet, 9-90V geniş voltaj desteği sayesinde tüm elektrikli motosiklet ve scooterlara uyumludur." },
        { question: "Kışın motor 1–2 ay garajda yatarsa aküyü bitirir mi?", answer: "Hayır. <3 mA ultra düşük uyku akımı ve düşük voltaj eşiği koruması sayesinde akü zarar görmeden korunur." },
        { question: "Motor kamyonete yüklendiğinde alarm çalar mı?", answer: "Evet. 3-eksenli ivmeölçer ve Geofence çiti sayesinde kontak açılmadan hareket edildiği saniye bildirim gelir." },
        { question: "Tazyikli suyla yıkamada cihaz bozulur mu?", answer: "LG-200 Moto IP67 tam su ve toz geçirmez gövdeye sahiptir." },
        { question: "Kurye filolarında çoklu motosiklet aynı ekrandan izlenir mi?", answer: "Evet. Tek web ve mobil panelde yüzlerce motosikletin canlı konumu ve teslimat rotaları takip edilir." },
      ]}
    />
  );
}
