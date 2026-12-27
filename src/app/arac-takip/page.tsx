import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Araç Takip Cihazı ve 4G LTE Araç Takip Sistemi",
  description:
    "Türkiye geneli 81 ilde yetkili montajlı 4G LTE araç takip cihazı ve araç takip sistemi. Motor blokaj, canlı harita, yakıt tasarrufu ve 12 ay M2M hat dahil.",
  alternates: { canonical: "/arac-takip" },
};

export default function AracTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-100-pro-arac-takip-cihazi", "lg-110-obd-bireysel-arac-takip-cihazi", "lg-700-tir-dorse-filo-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="arac-takip"
      badge="Araç Takip Sistemi"
      h1="Yeni Nesil 4G LTE Araç Takip Cihazı ve Akıllı Filo Sistemi"
      lead="Bireysel otomobillerden büyük ticari filolara kadar tüm araçlarınızı 1-2 metre GPS hassasiyeti, uzaktan motor blokaj ve anlık mobil bildirimlerle 7/24 koruyun."
      quickAnswer="LifeGO mobil araç takip cihazları, 4G LTE Cat-1 şebekesi ve çoklu uydu (GPS + GLONASS + Galileo) teknolojisiyle çalışır. İlk 12 ay M2M data hattı ve Türkçe iOS/Android/Web uygulaması pakete dahildir; 81 ilde yetkili montaj ve 2 yıl birebir değişim garantisi sunar."
      products={selected}
      defaultQuoteType="Kurumsal Filo Takip"
      features={[
        { title: "Uzaktan Motor Blokaj", desc: "Hırsızlık veya izinsiz kullanımda telefonunuzdan tek dokunuşla güvenli motor durdurma." },
        { title: "%22'ye Varan Yakıt Tasarrufu", desc: "Rölanti süresi, hız aşımı ve rota analizleriyle filo maliyetlerini ilk aydan düşürün." },
        { title: "81 İl Yetkili Montaj", desc: "Aracın orijinal elektrik tesisatına zarar vermeden gizli ve garantili profesyonel kurulum." },
      ]}
      comparisonTitle="Araç Takip Sistemi Modelleri Karşılaştırması"
      comparisonHeaders={["Model", "Kurulum Tipi", "Öne Çıkan Avantaj", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-100 Pro", "Kablolu Gizli Montaj", "Uzaktan motor blokaj, 9–90V, IP65", "2.490 ₺"],
        ["LG-110 OBD", "10 sn Tak-Çalıştır", "Garanti dostu, DTC arıza kodu okuma", "2.190 ₺"],
        ["LG-700 Heavy", "CAN-Bus Ağır Vasıta", "Yakıt & -40°C/+85°C soğuk zincir sensörü", "3.990 ₺ (Kurumsal)"],
      ]}
      suitableFor={[
        "Şirket, KOBİ ve kurumsal satış/dağıtım filoları",
        "Bireysel otomobilini hırsızlık ve izinsiz kullanıma karşı korumak isteyenler",
        "Rent a car, servis ve ağır vasıta taşımacılığı işletmeleri",
      ]}
      notSuitableFor={[
        "Elektrik bağlantısı olmayan konteyner ve dorseler → LG-500 Bataryalı GPS önerilir",
        "Motosiklet ve tekne gibi özel su dayanımlı taşıtlar → LG-200 Moto / LG-300 Marine önerilir",
      ]}
      howToTitle="Araç Takip Sistemi Nasıl Kurulur?"
      howToSteps={[
        { name: "İhtiyaç Analizi", text: "Araç sayısına ve kullanım amacına göre kablolu, OBD veya bataryalı model seçilir." },
        { name: "Hızlı Gönderim / Randevu", text: "Aynı gün ücretsiz kargo ile gönderim veya 81 il yetkili servis randevusu oluşturulur." },
        { name: "Kurulum & Aktivasyon", text: "12 ay M2M data hattı önceden aktif edilmiş olarak cihaz monte edilir." },
        { name: "Canlı İzleme & Rapor", text: "iOS, Android ve web panelinden canlı harita, alarm ve Excel/PDF raporlar açılır." },
      ]}
      relatedCategories={[
        { label: "Kablolu Araç Takip", href: "/kablolu-arac-takip-cihazi", desc: "Motor blokajlı & CAN-Bus" },
        { label: "Kablosuz Araç Takip", href: "/kablosuz-arac-takip-cihazi", desc: "90 gün bataryalı mıknatıslı" },
        { label: "OBD Tak-Çalıştır", href: "/obd-arac-takip-cihazi", desc: "10 sn montajsız garanti dostu" },
        { label: "Fiyat Hesaplayıcı", href: "/fiyat-hesapla", desc: "Yakıt tasarrufu & amortisman" },
      ]}
      faqs={[
        { question: "Araç takip sistemi hangi araçlara takılır?", answer: "9-90V geniş voltaj desteği sayesinde tüm binek otomobiller, hafif ticari araçlar, minibüsler, otobüsler ve tır/çekici filolarıyla %100 uyumludur." },
        { question: "Aylık zorunlu taahhüt var mı?", answer: "Hayır, cihaz mülkiyeti tamamen size aittir. İlk yıl data ve yazılım ücretsiz dahildir; sonraki yıllarda uygun yıllık yenileme yapılır." },
        { question: "2G kapanma sürecinden etkilenir mi?", answer: "Hayır. Tüm LifeGO donanımları 4G LTE Cat-1 şebekesiyle çalışır." },
        { question: "Geçmiş rota ve hız ihlallerini görebilir miyim?", answer: "Evet. Son 365 günün rota, duraklama, kontak ve hız raporları PDF/Excel olarak alınabilir." },
        { question: "Çoklu operatör M2M hattı ne işe yarar?", answer: "Turkcell, Vodafone ve Türk Telekom altyapılarıyla uyumlu çalışarak kırsal bölgelerde dahi yüksek kapsama sağlar." },
      ]}
    />
  );
}
