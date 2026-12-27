import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Yat ve Tekne Takip Sistemi | IP68 Demir Tarama Alarmı",
  description:
    "Motoryat, yelkenli ve charter tekneler için IP68 su geçirmez deniz takip cihazı, demir tarama (Anchor Guard) ve sintine su alarmı.",
  alternates: { canonical: "/yat-ve-tekne-takip" },
};

export default function YatTekneTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-300-yat-ve-tekne-takip-cihazi", "lg-500-bataryali-miknatisli-gps-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="yat-ve-tekne-takip"
      badge="Yat & Tekne Takip"
      h1="IP68 Deniz Dayanımlı Yat, Tekne ve Charter Takip Sistemi"
      lead="Demir tarama (Anchor Guard), sintine su seviyesi, sahil elektriği kesintisi ve akü izleme tek uygulamada."
      quickAnswer="LifeGO LG-300 Marine, tuzlu suya tam dayanıklı IP68 gövdesi, tek dokunuşla kurulan demir tarama (Anchor Guard) çiti ve deniz mili (knot) bazlı seyir defteriyle teknenizi 7/24 korur. Ege, Akdeniz ve Marmara kıyılarında yüksek kazançlı antenle çalışır; GSM dışındaki açık deniz rotasını dahili belleğinde saklar."
      products={selected}
      defaultQuoteType="Motosiklet / Karavan / Yat"
      features={[
        { title: "Akıllı Demir Tarama (Anchor Guard)", desc: "Rüzgar veya akıntı nedeniyle tekneniz demir bölgesinden sürüklenirse anında alarm." },
        { title: "Sintine & Sahil Elektriği İzleme", desc: "Kışlama döneminde sintinede su yükseldiğinde veya marina elektriği kesildiğinde bildirim." },
        { title: "Charter Filo Seyir Defteri", desc: "Kiralık teknelerin rota, deniz mili ve hız geçmişini haritada net raporlayın." },
      ]}
      comparisonTitle="Deniz Takip Sistemleri Karşılaştırması"
      comparisonHeaders={["Model", "Deniz Koruması", "Özel Alarmlar", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-300 Marine", "IP68 Tuzlu Su & Korozyon Korumalı", "Demir tarama, sintine, sahil elektriği, akü", "3.890 ₺"],
        ["LG-500 Bataryalı", "IP67 Bağımsız • 90 Gün Pil", "Hareket, bölge & ışık/sökülme alarmı", "3.290 ₺"],
      ]}
      suitableFor={[
        "Motoryat, yelkenli ve özel gezi teknesi sahipleri",
        "Charter tekne kiralama ve filo işletmeleri",
        "Balıkçı tekneleri, jet ski ve su sporları araçları",
      ]}
      notSuitableFor={[
        "Kara araçları için OBD-II arıza kodu okuma gereken durumlar → LG-110 OBD önerilir",
      ]}
      howToTitle="Tekne & Yat Takip Sistemi Kurulum Adımları"
      howToSteps={[
        { name: "Marine Montaj Noktası", text: "Yüksek uydu görüşüne sahip, kuru ve gizli sintine/konsol üstü alan seçilir." },
        { name: "9–36V & Sensör Bağlantısı", text: "Tekne aküsü, sahil elektriği ve opsiyonel sintine şamandırası bağlanır." },
        { name: "Demir Tarama Yarıçapı", text: "Uygulamadan tek dokunuşla Anchor Guard çiti ve knot hız limiti tanımlanır." },
        { name: "Seyir Defteri & Alarm", text: "Tüm seyir koordinatları otomatik olarak deniz mili bazlı arşivlenir." },
      ]}
      relatedCategories={[
        { label: "Kablosuz / Bataryalı", href: "/kablosuz-arac-takip-cihazi", desc: "Ek yedek gizli güvenlik" },
        { label: "Karavan Takip", href: "/karavan-takip", desc: "Yaşam aküsü & AB roaming" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Paket ve yenileme tablosu" },
        { label: "Sıkça Sorulan Sorular", href: "/sss", desc: "Açık deniz & GSM yanıtları" },
      ]}
      faqs={[
        { question: "Yunan adaları veya açık deniz seyrinde çalışır mı?", answer: "Uluslararası roaming paketiyle kıyı şebekelerinde anlık, açık denizde ise dahili hafıza kaydıyla kesintisiz seyir defteri tutar." },
        { question: "Demir tarama alarmı ne kadar hassastır?", answer: "Çoklu uydu (GPS+GLONASS+Galileo) ile 1–2 metre hassasiyetle ölçüm yapar; belirlediğiniz metre yarıçapı aşıldığında anında yüksek sesli uyarı gönderir." },
        { question: "Marina elektriği (sahil beslemesi) kesilirse haberim olur mu?", answer: "Evet. Sahil elektriği kesintisi ve servis aküsü voltaj düşüşü anlık push bildirimi olarak iletilir." },
        { question: "Tuzlu su ve nem cihaza zarar verir mi?", answer: "Hayır. LG-300 Marine IP68 korozyon korumalı deniz standardı kasaya sahiptir." },
        { question: "Kışlama döneminde tekneyi uzaktan izleyebilir miyim?", answer: "Evet. Sintine su seviyesi, akü durumu ve konum tek uygulamada 7/24 takip edilir." },
      ]}
    />
  );
}
