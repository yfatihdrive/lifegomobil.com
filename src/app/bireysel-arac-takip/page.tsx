import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Bireysel Araç Takip Cihazı | Tak-Çalıştır OBD ve Gizli Montaj",
  description:
    "Şahsi otomobiliniz ve ailenizin güvenliği için en iyi bireysel araç takip cihazı. Kablo kesmeden 10 saniyede takılan OBD-II, motor blokajlı ve 90 gün bataryalı modeller.",
  alternates: { canonical: "/bireysel-arac-takip" },
};

export default function BireyselAracTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-110-obd-bireysel-arac-takip-cihazi", "lg-100-pro-arac-takip-cihazi", "lg-500-bataryali-miknatisli-gps-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="bireysel-arac-takip"
      badge="Bireysel Araç Takip Cihazı"
      h1="Bireysel Araç Takip Cihazı: Aracınız 7/24 Cebinizde Güvende"
      lead="Sıfır garanti kapsamındaki aracınız için 10 saniyede takılan OBD-II cihazı, maksimum hırsızlık koruması için motor blokajlı gizli montaj veya kablosuz 90 gün bataryalı takip."
      quickAnswer="Bireysel araç takip cihazı seçerken araç garantisini koruyan tak-çalıştır OBD-II (LG-110), uzaktan motor durdurma sunan gizli kablolu (LG-100 Pro) veya kablosuz mıknatıslı bataryalı (LG-500) modeller öne çıkar. Tüm LifeGO bireysel paketleri 4G LTE destekli, BTK IMEI kayıtlı ve ilk 12 ay M2M data hattı dahildir."
      products={selected}
      defaultQuoteType="Bireysel Araç Takip"
      features={[
        { title: "Kablo Kesmeden 10 Sn Kurulum", desc: "LG-110 OBD modelini direksiyon altındaki sokete kendiniz takın, araç garantisini %100 koruyun." },
        { title: "Çekici & İzinsiz Hareket Alarmı", desc: "Aracınız park halindeyken çekiciye yüklendiğinde veya darbe aldığında telefonunuza anında alarm gelir." },
        { title: "Aküyü Bitirmeyen Akıllı Uyku", desc: "Kontak kapandığında ultra düşük enerji moduna geçer; aracınız haftalarca yatsa dahi akü korunur." },
      ]}
      comparisonTitle="Bireysel Araç Takip Modelleri Kıyaslaması"
      comparisonHeaders={["Model", "Kurulum", "Öne Çıkan Özellik", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-110 OBD", "10 sn (kendiniz)", "Araç garantisini korur, arıza kodu okur", "2.190 ₺"],
        ["LG-100 Pro", "Gizli montaj", "Uzaktan motor blokaj + yedek batarya", "2.490 ₺"],
        ["LG-500 Bataryalı", "Mıknatıslı (kablosuz)", "90 gün bekleme, IP67, ışık alarmı", "3.290 ₺"],
      ]}
      suitableFor={[
        "Şahsi otomobilini hırsızlık ve çekici riskine karşı korumak isteyen sürücüler",
        "Eşinin veya genç sürücü çocuklarının hız/bölge güvenliğini takip eden aileler",
        "Sıfır garanti kapsamındaki aracına müdahale ettirmek istemeyen kullanıcılar",
      ]}
      notSuitableFor={[
        "10+ ticari araç için CAN-Bus yakıt ve U-ETDS raporu gereken işletmeler → LG-700 / LG-800",
        "Kişisel çanta/anahtar takibi için küçük Bluetooth etiket arayanlar (GPS yerine)",
      ]}
      howToTitle="Bireysel Takip Cihazı Kurulum Süreci"
      howToSteps={[
        { name: "Cihaz Tipini Seçin", text: "Garanti dostu LG-110 OBD, blokajlı LG-100 Pro veya kablosuz LG-500 seçilir." },
        { name: "Ücretsiz Kargo ile Teslim", text: "Aynı gün kargolanır; hazır kurulu M2M hat kutu içinden çıkar." },
        { name: "Takın veya Monte Ettirin", text: "OBD ve mıknatıslı modelleri saniyeler içinde siz takarsınız; kabloluyu 81 il servisimiz kurar." },
        { name: "Alarm & Bölge Ayarlayın", text: "Mobil uygulamadan park kilidi, hız limiti ve çekici uyarılarını aktifleştirin." },
      ]}
      relatedCategories={[
        { label: "OBD Araç Takip", href: "/obd-arac-takip-cihazi", desc: "10 sn tak-çalıştır detay" },
        { label: "Kablosuz / Bataryalı", href: "/kablosuz-arac-takip-cihazi", desc: "90 gün şarjlı mıknatıslı" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Paket ve yenileme tablosu" },
        { label: "BTK & KVKK Doğrulama", href: "/btk-ve-kvkk-dogrulama", desc: "IMEI & yasal uyum rehberi" },
      ]}
      faqs={[
        { question: "Bireysel araç takip cihazı için aylık fatura öder miyim?", answer: "Hayır. Paketi aldığınızda 12 aylık M2M SIM kart ve mobil yazılım dahildir; her ay operatör faturası veya aşım ücreti çıkmaz." },
        { question: "Aracımı eşim veya çocuğum kullanırken hız limiti uyarısı alabilir miyim?", answer: "Evet. LifeGO mobil uygulamasından özel hız limiti ve bölge (Geofence) bildirimleri tanımlayabilirsiniz." },
        { question: "Otomobili sattığımda cihazı yeni aracıma taşıyabilir miyim?", answer: "Evet. LG-110 OBD ve LG-500 saniyeler içinde taşınır; LG-100 Pro ise yetkili servisimizde yeni aracınıza aktarılır." },
        { question: "Yedek anahtar veya vale modunda takip yapılabilir mi?", answer: "Evet. Geçici park çiti ve hız limiti kurarak aracınızı servise veya valeye bıraktığınızda anlık bildirim alabilirsiniz." },
        { question: "Apple AirTag'e göre farkı nedir?", answer: "AirTag hırsızın telefonuna uyarı gönderir ve yakında iPhone yoksa çalışmaz; LifeGO 4G GPS gizli ve gerçek zamanlıdır." },
      ]}
    />
  );
}
