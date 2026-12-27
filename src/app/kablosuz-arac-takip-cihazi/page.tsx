import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "Kablosuz Araç Takip Cihazı | 90 Gün Bataryalı Mıknatıslı & OBD",
  description:
    "Montajsız, kablo kesmeden kullanılabilen kablosuz araç takip cihazı. 10.000 mAh bataryalı 90 gün beklemeli IP67 mıknatıslı GPS (LG-500) ve 10 sn tak-çalıştır OBD (LG-110).",
  alternates: { canonical: "/kablosuz-arac-takip-cihazi" },
};

export default function KablosuzAracTakipPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-500-bataryali-miknatisli-gps-takip", "lg-110-obd-bireysel-arac-takip-cihazi"].includes(
      p.slug
    )
  );

  return (
    <CategoryLanding
      slug="kablosuz-arac-takip-cihazi"
      badge="Kablosuz Araç Takip Cihazı"
      h1="Kablosuz & Montajsız Araç Takip Cihazı: 90 Gün Bataryalı GPS"
      lead="Kablo bağlantısı, servis randevusu veya elektrik kesme olmadan saniyeler içinde devreye alınabilen güçlü mıknatıslı bataryalı GPS ve tak-çalıştır OBD çözümleri."
      quickAnswer="Kablosuz araç takip cihazı; elektrik tesisatına bağlanmadan çalışan bataryalı mıknatıslı (LG-500) veya doğrudan OBD-II soketine takılan (LG-110) GPS cihazlarıdır. LG-500 modeli 10.000 mAh bataryasıyla 90 güne kadar bekleme ve IP67 su geçirmezlik sunar; 6 adet neodimyum mıknatısla araç şasisi, dorse veya konteynere saniyeler içinde tutunur."
      products={selected}
      defaultQuoteType="Bataryalı Mıknatıslı GPS"
      features={[
        {
          title: "10.000 mAh • 90 Güne Kadar Bekleme",
          desc: "Type-C hızlı şarjlı endüstriyel batarya; akıllı uyku modunda aylarca yeniden şarj etmeden çalışır.",
        },
        {
          title: "6x Neodimyum Mıknatıs & IP67",
          desc: "15 kg üzeri tutunma gücü ile yüksek hız ve bozuk yollarda düşmez; yağmur, çamur ve toza tam dayanıklıdır.",
        },
        {
          title: "Işık / Sökülme Alarmı",
          desc: "Alt yüzeydeki ışık sensörü sayesinde cihaz yerinden oynatıldığı veya söküldüğü saniye bildirim gelir.",
        },
      ]}
      comparisonTitle="Kablosuz vs OBD vs Kablolu Karşılaştırması"
      comparisonHeaders={["Kriter", "LG-500 Mıknatıslı", "LG-110 OBD", "LG-100 Pro (Kablolu)"]}
      comparisonRows={[
        ["Montaj Gereksinimi", "Yok (Mıknatıslı)", "Yok (10 sn soket)", "Yetkili gizli montaj"],
        ["Enerji Kaynağı", "10.000 mAh Batarya", "OBD-II Soket + Yedek Pil", "Araç Aküsü + Yedek Pil"],
        ["Su/Toz Dayanımı", "IP67 Tam Su Geçirmez", "İç Mekan Standart", "IP65"],
        ["Motor Blokaj", "Yok", "Yok", "Var (Uzaktan Röle)"],
        ["Başka Araca Taşıma", "Saniyeler içinde", "Saniyeler içinde", "Servis gerektirir"],
        ["Başlangıç Fiyatı", "3.290 ₺", "2.190 ₺", "2.490 ₺"],
      ]}
      suitableFor={[
        "Elektrik kaynağı olmayan dorse, treyler, konteyner ve paletli yük takibi",
        "Kiralık iş ekipmanları, jeneratör ve tarım aletleri",
        "Kablolu ana cihaza ek olarak gizli 'ikinci yedek güvenlik cihazı' arayanlar",
        "Sıfır garanti kapsamındaki aracında servis müdahalesi istemeyen kullanıcılar",
      ]}
      notSuitableFor={[
        "Uzaktan motor blokaj (aracı durdurma) zorunlu olan kullanıcılar → LG-100 Pro seçin",
        "CAN-Bus üzerinden yakıt tüketimi ve rölanti okuması isteyen filolar → LG-700 Heavy seçin",
        "Şarj takibi yapmak istemeyen günlük yüksek kilometreli ticari araçlar → Kablolu seri idealdir",
      ]}
      howToTitle="Kablosuz Mıknatıslı GPS Nasıl Kullanılır? (4 Adım)"
      howToSteps={[
        {
          name: "Şarj ve Aktivasyon",
          text: "Cihaz Type-C kablosuyla tam şarj edilir; içindeki M2M hat ve mobil hesap hazır olarak gelir.",
        },
        {
          name: "Çalışma Modu Seçimi",
          text: "Uygulamadan canlı takip (20–35 gün) veya akıllı bekleme modu (90 güne kadar) seçilir.",
        },
        {
          name: "Metal Yüzeye Sabitleme",
          text: "Gökyüzünü tamamen kalın metalle kapatmayan uygun bir şasi, dorse veya iç metal noktaya yapıştırılır.",
        },
        {
          name: "Alarm & Bölge Tanımı",
          text: "Sökülme (ışık sensörü), hareket ve bölge (Geofence) bildirimleri aktif edilerek izlemeye başlanır.",
        },
      ]}
      relatedCategories={[
        { label: "Kablolu Araç Takip", href: "/kablolu-arac-takip-cihazi", desc: "Motor blokajlı & kalıcı 7/24" },
        { label: "OBD Tak-Çalıştır", href: "/obd-arac-takip-cihazi", desc: "Garanti dostu soketli takip" },
        { label: "Motosiklet Takip", href: "/motosiklet-takip", desc: "IP67 eğim & darbe alarmlı" },
        { label: "AirTag vs 4G GPS", href: "/fiyat-hesapla", desc: "Kıyas tablosu & hesaplayıcı" },
      ]}
      faqs={[
        {
          question: "Bataryalı mıknatıslı GPS cihazı tek şarjla gerçekten kaç gün gider?",
          answer:
            "Aktif günlük kullanımda ortalama 20–35 gün, akıllı uyku / periyodik konum modunda ise 90 güne kadar tek şarjla çalışır. Pil seviyesi %20 altına düştüğünde otomatik uyarı alırsınız.",
        },
        {
          question: "Mıknatıs yüksek hızda veya bozuk yolda düşer mi?",
          answer:
            "Hayır. LG-500 üzerinde 6 adet endüstriyel neodimyum mıknatıs bulunur ve 15 kg üzeri tutunma kuvvetiyle titreşime dayanıklıdır.",
        },
        {
          question: "Kablosuz takip cihazı için SIM kart almam gerekir mi?",
          answer:
            "Hayır. Pakete ilk 12 ay çoklu operatör M2M data hattı ve Türkçe mobil uygulama dahildir.",
        },
        {
          question: "Yıkama, yağmur veya kış şartlarında bozulur mu?",
          answer:
            "LG-500 IP67 tam su ve toz geçirmez endüstriyel gövdeye sahiptir; zorlu dış ortam koşullarında güvenle çalışır.",
        },
        {
          question: "Apple AirTag yerine neden 4G kablosuz GPS tercih etmeliyim?",
          answer:
            "AirTag yalnızca yakındaki iPhone'lara bağlı çalışır ve hırsızın telefonuna 'bilinmeyen etiket' bildirimi gönderir. LifeGO LG-500 kendi 4G hattı ve uydusuyla gizli, anlık ve kesintisiz konum verir.",
        },
        {
          question: "Başka bir araca veya ekipmana taşıyabilir miyim?",
          answer:
            "Evet. Hiçbir kablo bağlantısı olmadığı için istediğiniz an söküp başka bir araca, dorseye veya konteynere takabilirsiniz.",
        },
      ]}
    />
  );
}
