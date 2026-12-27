import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Kablolu Araç Takip Cihazı | Motor Blokajlı 4G LTE & Gizli Montaj",
  description:
    "Binek otomobil, hafif ticari, servis ve tır filoları için 9-90V kablolu araç takip cihazı. Uzaktan motor blokaj, CAN-Bus yakıt okuma, U-ETDS ve 81 ilde yetkili montaj.",
  alternates: { canonical: "/kablolu-arac-takip-cihazi" },
};

export default function KabloluAracTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    [
      "lg-100-pro-arac-takip-cihazi",
      "lg-700-tir-dorse-filo-takip",
      "lg-800-uetds-servis-takip-cihazi",
    ].includes(p.slug)
  );

  return (
    <CategoryLanding
      slug="kablolu-arac-takip-cihazi"
      badge="Kablolu Araç Takip Cihazı"
      h1="Kablolu 4G LTE Araç Takip Cihazı: Motor Blokaj & CAN-Bus Güvencesi"
      lead="Aracın elektrik tesisatına gizli olarak bağlanan, şarj derdi olmadan 7/24 kesintisiz çalışan, uzaktan motor blokaj ve yakıt analizi sunan profesyonel GPS takip donanımları."
      quickAnswer="Kablolu araç takip cihazı, aracın 12V/24V (9-90V DC) elektrik sistemine gizli şekilde bağlandığı için şarj gerektirmez ve uzun yıllar kesintisiz çalışır. LifeGO LG-100 Pro (motor blokajlı), LG-700 Heavy (CAN-Bus yakıt ve soğuk zincir) ve LG-800 U-ETDS (servis taşımacılığı) modellerinin tamamı 4G LTE Cat-1 modemli, BTK IMEI kayıtlı ve ilk 12 ay M2M hat dahildir."
      products={selected}
      defaultQuoteType="Kurumsal Filo Takip"
      features={[
        {
          title: "Şarj Derdi Olmadan 7/24 Çalışma",
          desc: "Araç aküsünden beslenir; kontak kapandığında akıllı uyku modu devreye girer ve akü kesilirse dahili yedek bataryadan alarm üretir.",
        },
        {
          title: "Uzaktan Hız Kontrollü Motor Blokaj",
          desc: "Hırsızlık veya izinsiz kullanımda telefon uygulamasından güvenli röle üzerinden motorun yeniden çalıştırılmasını engeller.",
        },
        {
          title: "CAN-Bus, Yakıt ve U-ETDS Uyumu",
          desc: "Ağır vasıtalarda gerçek yakıt ve kilometre okuma, soğuk zincir ısı takibi ve Ulaştırma Bakanlığı U-ETDS otomatik aktarımı destekler.",
        },
      ]}
      comparisonTitle="Kablolu Araç Takip Cihazları Karşılaştırma Tablosu"
      comparisonHeaders={["Model", "Voltaj & Koruma", "Öne Çıkan Özellik", "Kullanım Alanı", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-100 Pro", "9–90V DC • IP65", "Motor blokaj, 350 mAh yedek pil", "Otomobil, KOBİ & Rent a Car", "2.490 ₺"],
        ["LG-700 Heavy", "12/24V • J1939 CAN-Bus", "Yakıt & -40°C/+85°C ısı sensörü", "Tır, Dorse & Soğuk Zincir", "3.990 ₺ (Kurumsal)"],
        ["LG-800 U-ETDS", "9–90V DC • SSL API", "Otomatik Bakanlık U-ETDS, RFID", "Okul/Personel Servisi, K1/C2", "2.990 ₺"],
      ]}
      suitableFor={[
        "Şarj veya pil takibiyle uğraşmadan kalıcı 7/24 güvenlik isteyen araç sahipleri",
        "Uzaktan motor blokaj (durdurma) koruması arayan bireysel ve rent a car kullanıcıları",
        "Yakıt, rölanti, kilometre ve sürücü skorlama raporu isteyen kurumsal filolar",
        "U-ETDS veya soğuk zincir sıcaklık raporu zorunluluğu olan taşımacılık işletmeleri",
      ]}
      notSuitableFor={[
        "Hiç kablo bağlantısı veya servis montajı istemeyen sıfır garantili araçlar → LG-110 OBD seçin",
        "Elektrik kaynağı olmayan dorse, konteyner veya jeneratörler → LG-500 Bataryalı seçin",
        "Kısa süreli taşınır yedek takip arayanlar → Kablosuz mıknatıslı modeller daha uygundur",
      ]}
      howToTitle="Kablolu Araç Takip Cihazı Montaj Süreci (4 Adım)"
      howToSteps={[
        {
          name: "Model & Paket Seçimi",
          text: "Aracın tipine göre (binek, rent a car, servis veya ağır vasıta) uygun 4G LTE modeli belirlenir.",
        },
        {
          name: "81 İl Montaj Randevusu",
          text: "Bulunduğunuz ildeki yetkili teknik servisimizle aynı hafta içinde uygun gün/saat planlanır.",
        },
        {
          name: "İzole Gizli Montaj",
          text: "Orijinal kablo demetine zarar verilmeden gizli noktaya montaj ve opsiyonel blokaj rölesi bağlantısı yapılır.",
        },
        {
          name: "Canlı Test & Teslim",
          text: "Konum, kontak, alarm ve mobil uygulama bildirimleri canlı test edilerek hesabınız teslim edilir.",
        },
      ]}
      relatedCategories={[
        { label: "Kablosuz Araç Takip", href: "/kablosuz-arac-takip-cihazi", desc: "90 gün bataryalı mıknatıslı GPS" },
        { label: "OBD Tak-Çalıştır", href: "/obd-arac-takip-cihazi", desc: "10 sn montajsız garanti dostu" },
        { label: "2026 Fiyat Tablosu", href: "/arac-takip-sistemi-fiyatlari", desc: "Tüm paket ve filo iskontoları" },
        { label: "Fiyat Hesaplayıcı", href: "/fiyat-hesapla", desc: "Yakıt tasarrufu ve amortisman" },
      ]}
      faqs={[
        {
          question: "Kablolu araç takip cihazı aracın aküsünü bitirir mi?",
          answer:
            "Hayır. Kontak kapandığında cihaz düşük enerjili uyku moduna geçer ve voltaj eşiği kontrolü ile araç aküsünü korur.",
        },
        {
          question: "Montaj aracın elektrik garantisini etkiler mi?",
          answer:
            "81 ildeki yetkili teknisyenlerimiz izole soket bağlantılarıyla orijinal tesisata zarar vermeden montaj yapar. Garantiyi sıfır riskle korumak isterseniz LG-110 OBD modelimiz önerilir.",
        },
        {
          question: "Hırsız akü kutup başını sökerse ne olur?",
          answer:
            "Kablolu cihazların içindeki dahili yedek batarya devreye girer ve 'Elektrik Kesildi' yüksek öncelikli alarmı ile son konumu anında telefonunuza gönderir.",
        },
        {
          question: "Uzaktan motor blokaj seyir halinde aracı aniden durdurur mu?",
          answer:
            "Hayır. Akıllı hız kontrollü röle, güvenlik gerekçesiyle araç güvenli hızın altına indiğinde veya kontak kapandığında devreye girer.",
        },
        {
          question: "2G şebekesi kapanırsa kablolu cihazlar çalışmaya devam eder mi?",
          answer:
            "Evet. Tüm LifeGO kablolu cihazları 4G LTE Cat-1 modemle donatılmıştır ve 2G kapanma riskinden etkilenmez.",
        },
        {
          question: "Filo alımlarında iskonto uygulanıyor mu?",
          answer:
            "Evet. 5–19 araçta %8, 20–49 araçta %14, 50+ araçta %20'ye varan kurumsal proje iskontosu uygulanır.",
        },
      ]}
    />
  );
}
