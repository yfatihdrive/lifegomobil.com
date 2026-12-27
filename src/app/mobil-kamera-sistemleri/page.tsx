import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import CategoryLanding from "@/components/CategoryLanding";

export const metadata: Metadata = {
  title: "4G Mobil Araç Kamera Sistemleri | Yapay Zeka ADAS & DMS",
  description:
    "Canlı izlemeli 4G araç içi ve yol kamerası. Yapay zeka uyuklama, telefon kullanımı ve şerit ihlali tespiti, bulut kaza kaydı.",
  alternates: { canonical: "/mobil-kamera-sistemleri" },
};

export default function MobilKameraPage() {
  const selected = PRODUCTS.filter((p) =>
    ["lg-600-ai-arac-kamera-sistemi", "lg-800-uetds-servis-takip-cihazi", "lg-700-tir-dorse-filo-takip"].includes(p.slug)
  );
  return (
    <CategoryLanding
      slug="mobil-kamera-sistemleri"
      badge="4G AI Mobil Kamera"
      h1="Yapay Zeka Destekli 4G Canlı İzlemeli Araç Kamera Sistemleri"
      lead="Yol ve kabin içi çift 1080p Full HD kayıt, sürücü yorgunluk analizi (DMS), çarpışma uyarısı (ADAS) ve anlık uzaktan canlı video."
      quickAnswer="LifeGO LG-600 AI araç kamerası; GPS takip cihazı ve çift lens Full HD kamerayı tek gövdede birleştirir. Kaza ve kural ihlallerini otomatik buluta yedekler, uyuklama/telefon kullanımı gibi riskleri kabin içinde sesli olarak uyarır."
      products={selected}
      defaultQuoteType="4G AI Araç Kamerası"
      features={[
        { title: "DMS Sürücü Dikkat Analizi", desc: "Uyuklama, esneme, telefonla konuşma ve emniyet kemeri ihlallerinde anında sesli uyarı." },
        { title: "ADAS Yol Güvenliği", desc: "Önden çarpışma, yakın takip mesafesi ve şerit terk tehlikelerini önceden bildirir." },
        { title: "4G Canlı Video & Intercom", desc: "Telefonunuzdan veya web panelinden aracın önünü ve kabin içini canlı izleyin." },
      ]}
      comparisonTitle="Kamera & Filo Güvenlik Sistemleri Karşılaştırması"
      comparisonHeaders={["Model", "Video / Veri", "Yapay Zeka & Mevzuat", "Başlangıç Fiyatı"]}
      comparisonRows={[
        ["LG-600 AI", "Çift 1080p + 720p IR • 256 GB SD", "ADAS + DMS + Bulut Kaza Klibi", "6.990 ₺"],
        ["LG-800 U-ETDS", "GPS + RFID + SSL API", "Otomatik Bakanlık U-ETDS Aktarımı", "2.990 ₺"],
        ["LG-700 Heavy", "CAN-Bus Yakıt & 4 Kanal Isı", "Ağır Vasıta & Soğuk Zincir Raporu", "3.990 ₺ (Kurumsal)"],
      ]}
      suitableFor={[
        "Lojistik, kargo ve uzun yol ağır vasıta filoları",
        "Öğrenci ve personel servis taşımacılığı işletmeleri",
        "VIP transfer, taksi ve kurumsal makam araçları",
      ]}
      notSuitableFor={[
        "Yalnızca ekonomik konum takibi arayan bireysel kullanıcılar → LG-110 OBD veya LG-100 Pro",
      ]}
      howToTitle="4G AI Araç Kamerası Kurulum Adımları"
      howToSteps={[
        { name: "Ön Cam & Açı Ayarı", text: "Yol ve sürücü kabini görüş açısı kör nokta kalmayacak şekilde konumlandırılır." },
        { name: "Enerji & Sigorta Bağlantısı", text: "Kontak + sürekli besleme ile park modu güvenle aktif edilir." },
        { name: "ADAS/DMS Kalibrasyonu", text: "Şerit çizgisi, takip mesafesi ve sürücü yüz referans kalibrasyonu yapılır." },
        { name: "Canlı Panel Eşleşmesi", text: "Konum ve canlı video aynı LifeGO mobil/web ekranından izlenmeye başlanır." },
      ]}
      relatedCategories={[
        { label: "U-ETDS Entegrasyonu", href: "/u-etds-entegrasyonu", desc: "Servis & bakanlık aktarımı" },
        { label: "Kablolu Araç Takip", href: "/kablolu-arac-takip-cihazi", desc: "Motor blokaj & CAN-Bus" },
        { label: "Lojistik Çözümleri", href: "/cozumler/lojistik-arac-takip", desc: "%22 yakıt tasarrufu" },
        { label: "2026 Fiyatları", href: "/arac-takip-sistemi-fiyatlari", desc: "Tüm paket ve iskontolar" },
      ]}
      faqs={[
        { question: "Kamera sistemi araç takip cihazının yerini tutar mı?", answer: "Evet, LG-600 AI içinde yerleşik 4G GPS takip modülü bulunur; konum ve canlı videoyu tek panelden yönetirsiniz." },
        { question: "Gece kabin içi görüntü net mi?", answer: "Evet. Kızılötesi (IR) gece görüşlü kabin kamerası zifiri karanlıkta dahi net görüntü sağlar." },
        { question: "Geçmiş kayıtları araca gitmeden izleyebilir miyim?", answer: "Evet. SD karttaki geçmiş kayıtlara ve buluta yedeklenen ihlal/kaza kliplerine uzaktan erişebilirsiniz." },
        { question: "KVKK açısından kabin içi kamera kullanımı nasıl yönetilir?", answer: "Araç içi aydınlatma metni/etiketi ve erişim yetkilendirmesi ile 6698 sayılı KVKK kurallarına uygun şekilde çalıştırılır." },
        { question: "Çift yönlü sesli iletişim (Intercom) var mı?", answer: "Evet. Acil durumlarda sürücüyle merkez arasında doğrudan sesli iletişim kurulabilir." },
      ]}
    />
  );
}
