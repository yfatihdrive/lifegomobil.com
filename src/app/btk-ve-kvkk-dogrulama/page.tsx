import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Server, RotateCcw, Award, ArrowRight } from "lucide-react";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "BTK IMEI Kayıt, 6698 KVKK ve U-ETDS Uyum Doğrulama Merkezi",
  description:
    "LifeGO mobil (LifeGoMobile) cihazlarının BTK IMEI kaydı, 6698 sayılı KVKK Türkiye veri güvenliği, Bakanlık U-ETDS uyumu, 2 yıl garanti ve 14 gün iade doğrulama rehberi.",
  alternates: { canonical: "/btk-ve-kvkk-dogrulama" },
};

const TRUST_FAQS = [
  {
    question: "Satın aldığım cihazın BTK IMEI kaydını nasıl doğrularım?",
    answer:
      "Cihaz kutusunda ve garanti belgesinde yer alan 15 haneli IMEI numarasını e-Devlet 'IMEI Sorgulama' ekranına girerek cihazın yasal kayıt durumunu anında doğrulayabilirsiniz.",
  },
  {
    question: "Konum verileri yurt dışındaki sunucularda mı saklanıyor?",
    answer:
      "Hayır. LifeGO mobil altyapısındaki tüm araç konum ve telemetri verileri 6698 sayılı KVKK kapsamında Türkiye lokasyonlu yüksek güvenlikli veri merkezlerinde şifreli olarak saklanır.",
  },
  {
    question: "2 yıl birebir değişim garantisi ve iade süreci nasıl işler?",
    answer:
      "Üretim kaynaklı arızalarda cihazınız 2 yıl boyunca birebir değişim garantisindedir. Ayrıca mesafeli satış kapsamında 14 gün içinde koşulsuz yasal iade hakkınız bulunur.",
  },
];

export default function ComplianceVerificationPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "BTK & KVKK Doğrulama", url: "/btk-ve-kvkk-dogrulama" },
        ])}
      />
      <JsonLd data={getFaqJsonLd(TRUST_FAQS)} />

      <section className="lifego-navy-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F7941D]">
            <ShieldCheck className="w-4 h-4" />
            Resmi Uyum &amp; Güven Doğrulama
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold max-w-4xl leading-tight">
            BTK IMEI Kayıt, 6698 KVKK ve U-ETDS Uyum Merkezi
          </h1>
          <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
            Kayıtsız veya yurt dışı kaçak GPS cihazları 120 gün sonra şebekeden kapatılır. LifeGO
            mobil donanımları resmi BTK IMEI kayıtlı, KVKK uyumlu Türkiye sunuculu ve Bakanlık
            U-ETDS mevzuatına tam uyumludur.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileCheck2,
                title: "BTK IMEI Kayıtlı",
                desc: "Her cihaz yasal 15 haneli IMEI numarasıyla teslim edilir; e-Devlet üzerinden doğrulanabilir.",
              },
              {
                icon: Server,
                title: "6698 KVKK & TR Sunucu",
                desc: "Veriler Türkiye içi şifreli sunucularda tutulur; üçüncü taraflarla izinsiz paylaşılmaz.",
              },
              {
                icon: Award,
                title: "Resmi U-ETDS Uyumu",
                desc: "LG-800 serisi Ulaştırma Bakanlığı U-ETDS servisine 7/24 otomatik SSL API aktarımı yapar.",
              },
              {
                icon: RotateCcw,
                title: "2 Yıl Garanti • 14 Gün İade",
                desc: "Birebir değişim garantisi ve ücretsiz kargo ile şeffaf satış sonrası destek.",
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                <item.icon className="w-7 h-7 text-[#00B4D8]" />
                <h2 className="text-lg font-extrabold text-[#0B2545]">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Official NAP Box */}
          <div className="p-7 rounded-3xl bg-[#0B2545] text-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#F7941D]">
                Doğrulanabilir Kurumsal Künye (NAP)
              </div>
              <h2 className="text-2xl font-extrabold">{SITE_CONFIG.legalName}</h2>
              <p className="text-sm text-slate-300">
                Marka: <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.alternateNames[0]}) • Adres:{" "}
                {SITE_CONFIG.address.street}, {SITE_CONFIG.address.postalCode}{" "}
                {SITE_CONFIG.address.city} / Türkiye
              </p>
              <p className="text-sm text-sky-200">
                Tel: <strong>{SITE_CONFIG.phoneDisplay}</strong> • WhatsApp:{" "}
                <strong>{SITE_CONFIG.whatsappDisplay}</strong> • E-posta:{" "}
                <strong>{SITE_CONFIG.email}</strong>
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/kvkk"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
              >
                KVKK Metni
              </Link>
              <Link
                href="/garanti-ve-iade"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
              >
                Garanti &amp; İade
              </Link>
              <Link
                href="/u-etds-entegrasyonu"
                className="px-4 py-2.5 rounded-xl lifego-gradient-bg text-white text-xs font-extrabold inline-flex items-center gap-1"
              >
                U-ETDS Detay <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-4xl space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0B2545]">Uyumluluk Hakkında SSS</h2>
            {TRUST_FAQS.map((faq) => (
              <div key={faq.question} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-sm text-[#0B2545]">{faq.question}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
