import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";
import { getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular (SSS) — Araç Takip Cihazı Rehberi",
  description:
    "Kablolu araç takip, kablosuz bataryalı GPS, OBD tak-çalıştır, motosiklet, tekne/yat, karavan, fiyatlar, motor blokaj, BTK IMEI ve KVKK hakkında en çok sorulan 20 soru.",
  alternates: { canonical: "/sss" },
};

const FAQ_GROUPS = [
  {
    title: "Genel & Kurulum",
    items: [
      {
        question: "Araç takip cihazı nedir ve nasıl çalışır?",
        answer:
          "GPS/GLONASS/Galileo uydularından 1–2 metre hassasiyetle konum alan ve bu veriyi dahili 4G LTE M2M SIM kartı üzerinden LifeGO bulut sunucularına aktaran cihazdır. iOS, Android ve web panelinden 7/24 canlı izlenir.",
      },
      {
        question: "81 ilde montaj desteği var mı?",
        answer:
          "Evet. İstanbul Teknopark merkezli ekibimiz ve Türkiye'nin 81 ilindeki yetkili teknik servis ağımızla kablolu modellerin montajını aynı hafta içinde tamamlıyoruz.",
      },
      {
        question: "2G şebekesi kapanırsa LifeGO cihazları çalışmaya devam eder mi?",
        answer:
          "Evet. Tüm LifeGO modelleri 4G LTE Cat-1 modemlidir ve 2G kapanma riskinden etkilenmez.",
      },
      {
        question: "Geçmiş rota kayıtları kaç gün saklanır?",
        answer:
          "LifeGO mobil ve web panelinde son 365 günün rota, hız, duraklama, kontak ve alarm kayıtları saklanır; PDF ve Excel olarak dışa aktarılabilir.",
      },
    ],
  },
  {
    title: "Kablolu Araç Takip & Motor Blokaj",
    items: [
      {
        question: "Kablolu araç takip cihazı aküyü bitirir mi?",
        answer:
          "Hayır. Kontak kapandığında akıllı uyku modu devreye girer ve düşük akü voltajında koruma eşiği çalışır.",
      },
      {
        question: "Uzaktan motor blokaj seyir halinde aracı aniden durdurur mu?",
        answer:
          "Hayır. Güvenlik nedeniyle hız kontrollü röle, araç güvenli hızın altına indiğinde veya kontak kapandığında motorun tekrar çalışmasını engeller.",
      },
      {
        question: "Hırsız aküyü sökerse cihaz konum göndermeye devam eder mi?",
        answer:
          "Evet. Dahili yedek batarya devreye girerek 'Elektrik Kesildi' alarmı ve son koordinatı anında telefonunuza iletir.",
      },
      {
        question: "Ağır vasıta ve tırlarda yakıt seviyesini okuyabilir miyim?",
        answer:
          "Evet. LG-700 Heavy modeli J1939/FMS CAN-Bus üzerinden gerçek yakıt tüketimi, rölanti ve kilometre bilgisini doğrudan okur.",
      },
    ],
  },
  {
    title: "Kablosuz / Bataryalı & OBD Tak-Çalıştır",
    items: [
      {
        question: "LG-500 mıknatıslı bataryalı GPS tek şarjla kaç gün çalışır?",
        answer:
          "10.000 mAh batarya ile aktif kullanımda 20–35 gün, akıllı uyku/bekleme modunda ise 90 güne kadar çalışır.",
      },
      {
        question: "Mıknatıs araç hareket halindeyken veya bozuk yolda düşer mi?",
        answer:
          "Hayır. 6 adet endüstriyel neodimyum mıknatıs 15 kg üzeri tutunma gücü sağlar ve alt ışık sensörü sökülme anında alarm verir.",
      },
      {
        question: "OBD araç takip cihazı aracın garantisini bozar mı?",
        answer:
          "Hayır. Kablo kesme veya tesisat müdahalesi yoktur; LG-110 OBD direksiyon altındaki standart sokete 10 saniyede takılır ve garantiyi %100 korur.",
      },
      {
        question: "AirTag yerine neden 4G GPS takip cihazı almalıyım?",
        answer:
          "AirTag yalnızca yakındaki iPhone Bluetooth ağıyla çalışır ve hırsıza uyarı bildirimi gönderir. 4G GPS takip cihazı ise gizli, anlık, motor blokajlı ve 365 gün rota kayıtlıdır.",
      },
    ],
  },
  {
    title: "Motosiklet, Tekne & Karavan",
    items: [
      {
        question: "Motosiklet takip cihazı yağmurda ve tazyikli yıkamada bozulur mu?",
        answer:
          "Hayır. LG-200 Moto IP67 tam su ve toz geçirmez kasaya sahiptir; <3 mA ultra düşük uyku akımıyla motosiklet aküsünü korur.",
      },
      {
        question: "Teknede demir tarama (Anchor Guard) alarmı nasıl çalışır?",
        answer:
          "LG-300 Marine üzerinden tek dokunuşla bir yarıçap belirlersiniz; tekne rüzgar veya akıntıyla bu çitin dışına sürüklenirse yüksek sesli mobil alarm çalar.",
      },
      {
        question: "Açık denizde GSM çekmezse rota bilgisi kaybolur mu?",
        answer:
          "Hayır. Tüm seyir noktaları cihazın dahili belleğine yazılır ve kıyı şebekesi yakalandığında haritaya eksiksiz işlenir.",
      },
      {
        question: "Karavan takip cihazı yaşam aküsü ve Avrupa seyahatini destekler mi?",
        answer:
          "Evet. LG-400 Karavan hem araç hem yaşam aküsü voltajını izler; opsiyonel Avrupa/Balkanlar roaming paketiyle SIM değiştirmeden çalışır.",
      },
    ],
  },
  {
    title: "Fiyatlar, Taahhüt & Yasal Mevzuat (BTK / KVKK / U-ETDS)",
    items: [
      {
        question: "Araç takip cihazı fiyatları ne kadar ve aylık fatura var mı?",
        answer:
          "2026 paketleri LG-110 OBD için 2.190 ₺, LG-100 Pro için 2.490 ₺'den başlar. İlk 12 ay M2M data hattı ve yazılım dahildir; aylık sürpriz fatura veya zorunlu taahhüt yoktur.",
      },
      {
        question: "Çoklu araç alımlarında indirim var mı?",
        answer:
          "Evet. 5–19 araçta %8, 20–49 araçta %14, 50+ araçta %20'ye varan kurumsal filo iskontosu uygulanır.",
      },
      {
        question: "Cihazlar BTK IMEI kayıtlı ve KVKK uyumlu mu?",
        answer:
          "Evet. Tüm donanımlar BTK IMEI kayıtlıdır, 2 yıl birebir değişim garantilidir ve veriler 6698 sayılı KVKK uyumlu Türkiye sunucularında saklanır.",
      },
      {
        question: "U-ETDS entegrasyonu için ek yazılım ücreti çıkıyor mu?",
        answer:
          "LG-800 U-ETDS paketimizde Ulaştırma Bakanlığı otomatik veri aktarımı standart olarak aktiftir.",
      },
    ],
  },
];

export default function FaqHubPage() {
  const flatFaqs = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Sıkça Sorulan Sorular", url: "/sss" },
        ])}
      />
      <JsonLd data={getFaqJsonLd(flatFaqs)} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <HelpCircle className="w-4 h-4" />
            Bilgi &amp; Karar Merkezi
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            Sıkça Sorulan Sorular (SSS)
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Kablolu, kablosuz, OBD, motosiklet, tekne, karavan takip cihazları, 2026 fiyatları ve
            BTK/KVKK/U-ETDS mevzuatı hakkında merak edilen tüm soruların net yanıtları.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0B2545]">{group.title}</h2>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl bg-white border border-slate-200 p-5 open:border-[#00B4D8]/60 open:shadow-sm transition"
                  >
                    <summary className="font-bold text-sm sm:text-base text-[#0B2545] cursor-pointer list-none flex items-center justify-between gap-4">
                      <span>{item.question}</span>
                      <span className="text-[#00B4D8] text-lg font-bold group-open:rotate-45 transition-transform shrink-0">
                        +
                      </span>
                    </summary>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="p-7 rounded-3xl bg-[#0B2545] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold">Aradığınız soruyu bulamadınız mı?</h2>
              <p className="text-xs text-slate-300 mt-1">
                Teknik ekibimiz 81 il montaj ve cihaz uyumluluğu konusunda size yardımcı olsun.
              </p>
            </div>
            <Link
              href="/iletisim"
              className="px-5 py-3 rounded-xl lifego-gradient-bg text-white font-extrabold text-xs inline-flex items-center gap-1.5 shrink-0"
            >
              Uzmana Sor <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
