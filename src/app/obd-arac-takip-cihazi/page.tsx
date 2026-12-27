import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "OBD Araç Takip Cihazı | Kablo Kesmeden 10 Saniyede Tak-Çalıştır",
  description:
    "2004 ve üzeri tüm binek araçlara uyumlu 4G OBD-II araç takip cihazı. Araç garantisini %100 korur, arıza kodu (DTC) okur, soketten sökülme alarmı verir.",
  alternates: { canonical: "/obd-arac-takip-cihazi" },
};

export default function ObdAracTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-110-obd-bireysel-arac-takip-cihazi", "lg-100-pro-arac-takip-cihazi"].includes(p.slug)
  );

  return (
    <CategoryLanding
      slug="obd-arac-takip-cihazi"
      badge="OBD-II Tak-Çalıştır"
      h1="OBD Araç Takip Cihazı: 10 Saniyede Kurun, Garantiyi %100 Koruyun"
      lead="Servis beklemeden, tek bir kablo dahi kesmeden direksiyon altındaki OBD-II portuna takılan en pratik bireysel ve kurumsal araç takip çözümü."
      quickAnswer="LifeGO LG-110 OBD araç takip cihazı, 2004 model ve üzeri tüm binek araçlardaki standart 16-pin OBD-II soketine 10 saniyede takılır. Aracın elektrik garantisini %100 korur, canlı 4G GPS konumunun yanında akü voltajı, devir ve motor arıza kodlarını (DTC) mobil uygulamada gösterir; soketten çıkarıldığında anında sökülme alarmı gönderir."
      products={selected}
      defaultQuoteType="OBD Tak-Çalıştır"
      features={[
        {
          title: "Sıfır Montaj Maliyeti & Garanti Güvencesi",
          desc: "Kablo kesme veya röle bağlama yoktur; sıfır ve uzatılmış garantili otomobiller için en güvenli yöntemdir.",
        },
        {
          title: "Canlı Arıza Kodu (DTC) & Akü Voltajı",
          desc: "Sadece konum değil, motor ikaz lambası yandığında arıza kodunu ve akü sağlığını telefondan takip edin.",
        },
        {
          title: "Anlık Sökülme Alarmı",
          desc: "Dahili yedek bataryası sayesinde cihaz soketten çekildiği saniye telefonunuza acil bildirim düşer.",
        },
      ]}
      comparisonTitle="OBD-II Tak-Çalıştır vs Kablolu vs Bataryalı"
      comparisonHeaders={["Özellik", "LG-110 OBD", "LG-100 Pro Kablolu", "LG-500 Bataryalı"]}
      comparisonRows={[
        ["Kurulum Süresi", "10 saniye (kendiniz)", "45–60 dk (servis)", "5 saniye (mıknatıs)"],
        ["Araç Garantisi", "%100 Korur", "İzole soket montajı", "%100 Korur"],
        ["Arıza Kodu (DTC)", "Var (OBD-II)", "Yok", "Yok"],
        ["Motor Blokaj", "Yok", "Var", "Yok"],
        ["Gizlilik Seviyesi", "Orta (OBD kapağı içi)", "Çok Yüksek", "Çok Yüksek"],
        ["Başlangıç Fiyatı", "2.190 ₺", "2.490 ₺", "3.290 ₺"],
      ]}
      suitableFor={[
        "Sıfır kilometre veya bayi garantisi devam eden bireysel otomobil sahipleri",
        "Kısa dönem araç değiştiren ve cihazını yeni aracına taşımak isteyen sürücüler",
        "Aile ve genç sürücü güvenliğinde ani fren/hızlanma ve arıza kodu izlemek isteyenler",
        "81 ilde kargo ile teslim alıp aynı gün kendisi kurmak isteyen kullanıcılar",
      ]}
      notSuitableFor={[
        "Hırsızlığa karşı maksimum gizlilik ve uzaktan motor blokaj arayanlar → LG-100 Pro",
        "Ağır vasıta, dorse veya soğuk zincir filoları → LG-700 Heavy",
      ]}
      howToTitle="LG-110 OBD Kurulumu (3 Basit Adım)"
      howToSteps={[
        {
          name: "OBD-II Soketini Bulun",
          text: "Direksiyon kolonunun altında, sol alt kapak veya sigorta kutusu çevresindeki 16-pin soket bulunur.",
        },
        {
          name: "Cihazı Takın",
          text: "LG-110 OBD sokete hafifçe itilerek oturtulur. LED ışıkları 10 saniye içinde 4G/GPS eşleşmesini onaylar.",
        },
        {
          name: "Uygulamadan İzlemeye Başlayın",
          text: "LifeGO mobil uygulamasında aracınızın canlı konumu, hız, akü voltajı ve sürüş skorları anında görünür.",
        },
      ]}
      relatedCategories={[
        { label: "Bireysel Araç Takip", href: "/bireysel-arac-takip", desc: "Aile ve şahsi oto güvenliği" },
        { label: "Kablolu Araç Takip", href: "/kablolu-arac-takip-cihazi", desc: "Motor blokaj & gizli montaj" },
        { label: "Kablosuz / Bataryalı", href: "/kablosuz-arac-takip-cihazi", desc: "90 gün mıknatıslı GPS" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Paket ve yenileme detayları" },
      ]}
      faqs={[
        {
          question: "OBD araç takip cihazı her araca uyar mı?",
          answer:
            "2004 model ve sonrası tüm benzinli, dizel, LPG ve hibrit binek araçlarda standart OBD-II portu bulunur ve LG-110 sorunsuz çalışır.",
        },
        {
          question: "OBD cihazı araç çalışmıyorken aküyü tüketir mi?",
          answer:
            "Hayır. Kontak kapandığında otomatik derin uyku moduna geçer ve voltaj koruma devresi sayesinde akünüzü korur.",
        },
        {
          question: "Elektrikli otomobillerde (EV) çalışır mı?",
          answer:
            "Standart OBD-II portu bulunan pek çok elektrikli otomobilde konum takibi sorunsuz çalışır; model uyumluluğunu WhatsApp'tan plaka/model ile hızlıca doğrulayabiliriz.",
        },
        {
          question: "Cihazı birisi soketten çıkarırsa haberim olur mu?",
          answer:
            "Evet. Dahili yedek bataryası sayesinde çıkarıldığı anda telefonunuza 'Cihaz Söküldü' acil bildirimi gönderir.",
        },
        {
          question: "Montaj veya servis ücreti öder miyim?",
          answer:
            "Hayır. Sıfır montaj ücretiyle kargodan teslim aldığınız gün 10 saniyede kendiniz takıp çalıştırabilirsiniz.",
        },
        {
          question: "Hız aşımı veya bölge dışı çıkış alarmı kurabilir miyim?",
          answer:
            "Evet. LifeGO mobil uygulaması üzerinden sınırsız güvenlik çiti (Geofence) ve hız limiti bildirimi tanımlanabilir.",
        },
      ]}
    />
  );
}
