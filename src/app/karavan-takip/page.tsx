import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Karavan Takip Cihazı ve Akıllı Yaşam Aküsü İzleme",
  description:
    "Motokaravan ve çekme karavanlar için GPS güvenlik, yaşam aküsü voltaj takibi, solar telemetri ve Avrupa roaming destekli takip sistemi.",
  alternates: { canonical: "/karavan-takip" },
};

export default function KaravanTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-400-akilli-karavan-takip-sistemi", "lg-500-bataryali-miknatisli-gps-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="karavan-takip"
      badge="Karavan Takip Sistemi"
      h1="Motokaravan ve Çekme Karavanlar İçin Akıllı GPS Takip"
      lead="Konum güvenliği, yaşam aküsü doluluk izleme, kapı/hareket alarmları ve Avrupa rotalarında kesintisiz roaming."
      quickAnswer="LifeGO LG-400 Karavan, hem araç aküsünü hem yaşam aküsünü canlı izler; çekme karavanlarda izinsiz hareket alarmı, BLE sıcaklık/nem/kapı sensörü ve 45+ ülke roaming desteği sunar."
      products={selected}
      defaultQuoteType="Motosiklet / Karavan / Yat"
      features={[
        { title: "Yaşam Aküsü & Solar Telemetri", desc: "Karavanınız uzaktayken bile akü voltajını ve doluluğunu telefonunuzdan takip edin." },
        { title: "Çekme Karavan Hareket Alarmı", desc: "Bağlı olduğu park yerinden oynatıldığı saniye yüksek sesli mobil uyarı." },
        { title: "Avrupa & Balkanlar Roaming", desc: "Yurt dışı seyahatlerinde SIM kart değiştirmeden kesintisiz konum takibi." },
      ]}
      comparisonTitle="Karavan Takip Modelleri Karşılaştırması"
      comparisonHeaders={["Model", "Voltaj & Sensör", "Uluslararası Roaming", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-400 Karavan", "Çift Kanal Akü + BLE Isı/Kapı/Gaz", "TR + Opsiyonel 45 Ülke AB", "3.490 ₺"],
        ["LG-500 Bataryalı", "10.000 mAh Bağımsız • IP67", "4G LTE TR / Opsiyonel Roaming", "3.290 ₺"],
      ]}
      suitableFor={[
        "Motokaravan ve çekme karavan sahipleri",
        "Karavan kiralama filoları (sözleşme km & sınır kontrolü)",
        "Tiny house ve off-grid güneş enerjili yaşam alanları",
      ]}
      notSuitableFor={[
        "Sadece standart binek otomobil için OBD cihazı arayanlar → LG-110 OBD önerilir",
      ]}
      howToTitle="Karavan Takip Sistemi Kurulum Adımları"
      howToSteps={[
        { name: "Enerji Hattı Seçimi", text: "Araç ve/veya yaşam aküsü çift kanal girişlerine bağlantı yapılır." },
        { name: "BLE Sensör Eşleştirme", text: "İsteğe bağlı kapı, sıcaklık, nem veya gaz sensörleri kablosuz eşlenir." },
        { name: "Park Güvenlik Çiti", text: "Kışlama otoparkı veya kamp alanı için hareket alarm çiti kurulur." },
        { name: "Yurt Dışı Roaming Aktivasyonu", text: "Avrupa seyahati öncesi tek taleple SIM değiştirmeden roaming açılır." },
      ]}
      relatedCategories={[
        { label: "Yat & Tekne Takip", href: "/yat-ve-tekne-takip", desc: "IP68 deniz & demir tarama" },
        { label: "Kablosuz / Bataryalı", href: "/kablosuz-arac-takip-cihazi", desc: "90 gün bağımsız yedek GPS" },
        { label: "Akıllı Karavan Sektörü", href: "/cozumler/akilli-karavan-sistemi", desc: "Detaylı enerji senaryoları" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Paket ve roaming detayları" },
      ]}
      faqs={[
        { question: "Çekme karavanda güneş paneli sistemiyle uyumlu mu?", answer: "Evet, 12V/24V yaşam aküsü ve solar regülatör sistemleriyle tam uyumlu çalışır." },
        { question: "Avrupa'ya çıktığımda yeni SIM kart almam gerekir mi?", answer: "Hayır. Opsiyonel Avrupa/Balkanlar roaming paketiyle tek SIM üzerinden kesintisiz takip yapılır." },
        { question: "Kabin içi sıcaklık ve donma riski izlenebilir mi?", answer: "Evet. Opsiyonel BLE sıcaklık/nem sensörü ile kritik düşüşlerde mobil alarm alabilirsiniz." },
        { question: "Kapı açıldığında anında uyarı gelir mi?", answer: "Evet. Kablosuz kapı manyetik sensörüyle izinsiz girişlerde saniyeler içinde bildirim gönderilir." },
        { question: "Kışlama döneminde otoparkta dururken aküyü bitirir mi?", answer: "Düşük enerji uyku modu ve çift voltaj eşik kontrolü sayesinde akünüz güvenle korunur." },
      ]}
    />
  );
}
