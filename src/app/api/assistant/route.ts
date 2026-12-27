import { NextResponse } from "next/server";
import { PRODUCTS } from "@/data/products";
import { FLEET_DISCOUNT_TIERS } from "@/data/pricing";
import { SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-dynamic";

interface AssistantReply {
  reply: string;
  links: { label: string; href: string }[];
  source: "gemini" | "knowledge-engine";
}

function buildKnowledgeFallback(rawMessage: string): AssistantReply {
  const q = rawMessage.toLocaleLowerCase("tr-TR");

  if (q.includes("motosiklet") || q.includes("motor") || q.includes("scooter") || q.includes("kurye")) {
    return {
      source: "knowledge-engine",
      reply:
        "Motosiklet, scooter ve kurye filoları için **LG-200 Moto** modelimizi öneririz. IP67 tam su geçirmezdir, <3 mA uyku akımıyla aküyü bitirmez, eğim/darbe/kamyonete yükleme alarmı ve motor blokaj destekler. Başlangıç fiyatı **2.390 ₺** (12 ay M2M data + yazılım dahil).",
      links: [
        { label: "Motosiklet Takip", href: "/motosiklet-takip" },
        { label: "LG-200 Moto Satın Al", href: "/urunler/lg-200-motosiklet-takip-cihazi" },
        { label: "Mağaza", href: "/magaza" },
      ],
    };
  }

  if (q.includes("tekne") || q.includes("yat") || q.includes("deniz") || q.includes("demir") || q.includes("sintine")) {
    return {
      source: "knowledge-engine",
      reply:
        "Yat, tekne ve charter filoları için **LG-300 Marine** önerilir. IP68 tuzlu su dayanımı, tek dokunuşla kurulan Demir Tarama (Anchor Guard) çiti, sintine su ve sahil elektriği kesinti alarmı bulunur. Başlangıç fiyatı **3.890 ₺** (12 ay M2M + yazılım dahil).",
      links: [
        { label: "Yat & Tekne Takip", href: "/yat-ve-tekne-takip" },
        { label: "LG-300 Marine İncele", href: "/urunler/lg-300-yat-ve-tekne-takip-cihazi" },
      ],
    };
  }

  if (q.includes("karavan") || q.includes("yaşam aküsü") || q.includes("solar")) {
    return {
      source: "knowledge-engine",
      reply:
        "Motokaravan ve çekme karavanlar için **LG-400 Karavan** idealdir. Çift akü (araç + yaşam) voltaj izleme, BLE kapı/sıcaklık/gaz sensörü ve opsiyonel 45 ülke Avrupa roaming desteği sunar. Başlangıç fiyatı **3.490 ₺**.",
      links: [
        { label: "Karavan Takip", href: "/karavan-takip" },
        { label: "LG-400 İncele", href: "/urunler/lg-400-akilli-karavan-takip-sistemi" },
      ],
    };
  }

  if (q.includes("kablosuz") || q.includes("mıknatıs") || q.includes("batarya") || q.includes("şarj") || q.includes("dorse") || q.includes("konteyner")) {
    return {
      source: "knowledge-engine",
      reply:
        "Montajsız ve kablosuz takip için **LG-500 Mıknatıslı Bataryalı GPS** önerilir. 10.000 mAh bataryasıyla 90 güne kadar bekleme, IP67 su geçirmezlik, 6x neodimyum mıknatıs ve alt ışık sökülme alarmı vardır. Fiyatı **3.290 ₺**'den başlar.",
      links: [
        { label: "Kablosuz Araç Takip", href: "/kablosuz-arac-takip-cihazi" },
        { label: "LG-500 Satın Al", href: "/urunler/lg-500-bataryali-miknatisli-gps-takip" },
      ],
    };
  }

  if (q.includes("obd") || q.includes("garanti") || q.includes("tak-çalıştır") || q.includes("tak çalıştır") || q.includes("arıza")) {
    return {
      source: "knowledge-engine",
      reply:
        "Araç garantisini %100 korumak için **LG-110 OBD** modelimizi öneririz. Direksiyon altındaki 16-pin sokete 10 saniyede kendiniz takarsınız; arıza kodu (DTC), akü voltajı ve sökülme alarmı verir. Fiyatı **2.190 ₺**'den başlar (montaj maliyeti sıfır).",
      links: [
        { label: "OBD Araç Takip", href: "/obd-arac-takip-cihazi" },
        { label: "LG-110 OBD İncele", href: "/urunler/lg-110-obd-bireysel-arac-takip-cihazi" },
      ],
    };
  }

  if (q.includes("kablolu") || q.includes("blokaj") || q.includes("durdurma") || q.includes("gizli")) {
    return {
      source: "knowledge-engine",
      reply:
        "Şarj derdi olmadan 7/24 gizli koruma ve uzaktan motor blokaj için **LG-100 Pro** öneririz (9–90V, 4G LTE Cat-1, IP65, 350 mAh yedek pil). Fiyatı **2.490 ₺**'den başlar ve 81 ilde yetkili montaj yapılır.",
      links: [
        { label: "Kablolu Araç Takip", href: "/kablolu-arac-takip-cihazi" },
        { label: "LG-100 Pro İncele", href: "/urunler/lg-100-pro-arac-takip-cihazi" },
      ],
    };
  }

  if (q.includes("kamera") || q.includes("adas") || q.includes("dms") || q.includes("video")) {
    return {
      source: "knowledge-engine",
      reply:
        "Canlı yol ve kabin içi görüntüleme için **LG-600 AI** 4G araç kamerasını öneriyoruz. Çift lens 1080p + 720p IR gece görüş, ADAS/DMS yapay zeka uyuklama/telefon tespiti ve GPS tek gövdede. Fiyatı **6.990 ₺**'den başlar.",
      links: [
        { label: "4G AI Kameralar", href: "/mobil-kamera-sistemleri" },
        { label: "LG-600 AI İncele", href: "/urunler/lg-600-ai-arac-kamera-sistemi" },
      ],
    };
  }

  if (q.includes("u-etds") || q.includes("uetds") || q.includes("servis") || q.includes("okul") || q.includes("personel")) {
    return {
      source: "knowledge-engine",
      reply:
        "Okul, personel ve turizm servisleri için **LG-800 U-ETDS** modelimiz Ulaştırma Bakanlığı sistemine 7/24 otomatik veri aktarır. Fiyatı **2.990 ₺**'den başlar ve ek U-ETDS yazılım ücreti yoktur.",
      links: [
        { label: "U-ETDS Entegrasyonu", href: "/u-etds-entegrasyonu" },
        { label: "LG-800 U-ETDS", href: "/urunler/lg-800-uetds-servis-takip-cihazi" },
      ],
    };
  }

  if (q.includes("fiyat") || q.includes("ücret") || q.includes("kaç") || q.includes("iskonto") || q.includes("indirim") || q.includes("hesap")) {
    return {
      source: "knowledge-engine",
      reply:
        "2026 LifeGO mobil fiyatları **2.190 ₺** (LG-110 OBD) ile **6.990 ₺** (LG-600 AI Kamera) arasındadır; ilk **12 ay M2M data hattı ve yazılım dahildir**. Filolarda **5–19 araç %8**, **20–49 araç %14**, **50+ araç %20** iskonto ve Havale/EFT ödemede ek **%5 indirim** uygulanır.",
      links: [
        { label: "2026 Fiyat Listesi", href: "/arac-takip-sistemi-fiyatlari" },
        { label: "Fiyat Hesaplayıcı", href: "/fiyat-hesapla" },
        { label: "Online Mağaza", href: "/magaza" },
      ],
    };
  }

  if (q.includes("airtag") || q.includes("bluetooth")) {
    return {
      source: "knowledge-engine",
      reply:
        "AirTag bir GPS cihazı değildir; yalnızca yakındaki iPhone'lara bağlı çalışır ve hırsızın telefonuna 'bilinmeyen etiket' bildirimi gönderir. LifeGO 4G LTE cihazlar gizli, gerçek zamanlı ve motor blokajlıdır.",
      links: [
        { label: "AirTag vs 4G GPS Tablosu", href: "/fiyat-hesapla" },
        { label: "Bireysel Modeller", href: "/bireysel-arac-takip" },
      ],
    };
  }

  if (q.includes("btk") || q.includes("kvkk") || q.includes("yasal") || q.includes("imei") || q.includes("garanti")) {
    return {
      source: "knowledge-engine",
      reply:
        "Tüm LifeGO mobil cihazları **BTK IMEI kayıtlıdır**, **2 yıl birebir değişim garantisi** ve **14 gün iade hakkına** sahiptir. Veriler 6698 sayılı KVKK uyumlu Türkiye sunucularında saklanır.",
      links: [
        { label: "BTK & KVKK Doğrulama", href: "/btk-ve-kvkk-dogrulama" },
        { label: "Sıkça Sorulan Sorular", href: "/sss" },
      ],
    };
  }

  return {
    source: "knowledge-engine",
    reply: `Size doğru araç takip cihazını seçmenizde yardımcı olabilirim. Kablolu motor blokajlı (**LG-100 Pro** - 2.490 ₺), garanti dostu tak-çalıştır (**LG-110 OBD** - 2.190 ₺), 90 gün bataryalı mıknatıslı (**LG-500** - 3.290 ₺), motosiklet (**LG-200** - 2.390 ₺) ve tekne (**LG-300** - 3.890 ₺) modellerimizi inceleyebilir veya **${SITE_CONFIG.phoneDisplay}** hattımızdan destek alabilirsiniz.`,
    links: [
      { label: "Online Mağaza", href: "/magaza" },
      { label: "Fiyat Hesaplayıcı", href: "/fiyat-hesapla" },
      { label: "İletişim & Teklif", href: "/iletisim" },
    ],
  };
}

export async function POST(req: Request) {
  let message = "";
  try {
    const body = (await req.json()) as { message?: unknown };
    message = typeof body.message === "string" ? body.message.trim().slice(0, 600) : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz istek." }, { status: 400 });
  }

  if (!message) {
    return NextResponse.json({ ok: false, error: "Lütfen bir soru yazın." }, { status: 400 });
  }

  const fallback = buildKnowledgeFallback(message);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ ok: true, ...fallback });
  }

  try {
    const catalogContext = PRODUCTS.map(
      (p) => `- ${p.code} (${p.name}): ${p.priceLabel} | ${p.summary}`
    ).join("\n");
    const discountContext = FLEET_DISCOUNT_TIERS.map(
      (t) => `${t.label}: ${t.discountLabel}`
    ).join(", ");

    const systemPrompt = `Sen LifeGO mobil (LifeGoMobile) resmi AI satış ve teknik destek asistanısın. Kısa, net, güven verici ve tamamen Türkçe cevap ver (en fazla 4 cümle). Yalnızca aşağıdaki doğrulanmış ürün ve fiyat verilerini kullan; asla uydurma fiyat veya özellik verme.
Merkez: Pendik, İstanbul • Tel: ${SITE_CONFIG.phoneDisplay} • WhatsApp: ${SITE_CONFIG.whatsappDisplay} • E-posta: ${SITE_CONFIG.email}
İskontolar: ${discountContext} • Havale/EFT ek %5 indirim.
Tüm paketlerde: 12 ay çoklu operatör M2M hat, Türkçe iOS/Android/Web uygulaması, BTK IMEI kaydı, 2 yıl birebir garanti, ücretsiz kargo.
Ürünler:
${catalogContext}`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nMüşteri sorusu: ${message}` }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 280 },
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ ok: true, ...fallback });
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const geminiText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!geminiText) {
      return NextResponse.json({ ok: true, ...fallback });
    }

    return NextResponse.json({
      ok: true,
      reply: geminiText,
      links: fallback.links,
      source: "gemini",
    });
  } catch {
    return NextResponse.json({ ok: true, ...fallback });
  }
}
