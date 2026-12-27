export interface CitySeoItem {
  slug: string;
  name: string;
  plateCode: string;
  region: string;
  mountingTime: string;
  districts: string[];
  topSectors: string[];
  localSummary: string;
  localAdvantage: string;
  recommendedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const CITIES: CitySeoItem[] = [
  {
    slug: "istanbul",
    name: "İstanbul",
    plateCode: "34",
    region: "Marmara",
    mountingTime: "Aynı gün / 24 saat içinde",
    districts: ["Pendik", "Tuzla", "Ümraniye", "İkitelli OSB", "Başakşehir", "Bağcılar", "Esenyurt", "Beylikdüzü", "Kadıköy", "Şişli"],
    topSectors: ["Lojistik & Kargo", "Rent a Car", "Öğrenci & Personel Servisi (U-ETDS)", "Bireysel & Motosiklet"],
    localSummary:
      "Teknopark İstanbul (Pendik) genel merkezimiz ve Avrupa–Anadolu yakalarındaki mobil/sabit yetkili servis noktalarımızla İstanbul'un 39 ilçesinde hızlı araç takip cihazı montajı ve bireysel OBD teslimatı sağlıyoruz.",
    localAdvantage:
      "İstanbul içi yoğun trafik ve otopark hırsızlığı riskine karşı motor blokajlı LG-100 Pro, motosiklet için IP67 LG-200 Moto ve servis firmaları için U-ETDS LG-800 kurulumlarını aynı gün tamamlıyoruz.",
    recommendedSlugs: ["lg-100-pro-arac-takip-cihazi", "lg-110-obd-bireysel-arac-takip-cihazi", "lg-800-uetds-servis-takip-cihazi"],
    faqs: [
      {
        question: "İstanbul'da yerinde araç takip cihazı montajı yapılıyor mu?",
        answer:
          "Evet. Anadolu ve Avrupa yakasındaki mobil montaj ekiplerimizle filo araçlarınızda adresinizde veya yetkili servis noktalarımızda kurulum gerçekleştiriyoruz.",
      },
      {
        question: "Pendik / Teknopark merkezinden cihaz teslim alınabilir mi?",
        answer:
          "Evet. Randevu oluşturarak ürünlerinizi inceleyebilir, OBD ve bataryalı modelleri aynı gün teslim alabilirsiniz.",
      },
    ],
  },
  {
    slug: "ankara",
    name: "Ankara",
    plateCode: "06",
    region: "İç Anadolu",
    mountingTime: "24–48 saat içinde",
    districts: ["Ostim OSB", "İvedik OSB", "Yenimahalle", "Çankaya", "Etimesgut", "Sincan", "Mamak", "Altındağ"],
    topSectors: ["Kamu & Taşeron Filoları", "Personel Servisi (U-ETDS)", "İnşaat & İş Makinesi", "Bireysel Araç Takip"],
    localSummary:
      "Ostim, İvedik ve Sincan sanayi bölgeleri başta olmak üzere Ankara genelinde kablolu 4G LTE araç takip cihazı, iş makinesi moto-saat takibi ve U-ETDS uyumlu servis takip sistemleri kuruyoruz.",
    localAdvantage:
      "Kış aylarındaki sert soğuklarda akü sağlığını koruyan akıllı uyku modu ve çoklu operatör M2M kapsama avantajıyla kesintisiz veri akışı sağlanır.",
    recommendedSlugs: ["lg-100-pro-arac-takip-cihazi", "lg-700-tir-dorse-filo-takip", "lg-800-uetds-servis-takip-cihazi"],
    faqs: [
      {
        question: "Ankara Ostim ve İvedik'te filo montajı yapıyor musunuz?",
        answer:
          "Evet. Çoklu araçlı kurumsal filolar için Ostim, İvedik ve Sincan OSB'de toplu yerinde montaj planlıyoruz.",
      },
      {
        question: "Ankara'nın soğuk kış şartlarında cihazlar etkilenir mi?",
        answer:
          "Hayır. Endüstriyel sınıf LifeGO cihazları geniş çalışma sıcaklığı ve akü voltaj koruma devresi ile dört mevsim sorunsuz çalışır.",
      },
    ],
  },
  {
    slug: "izmir",
    name: "İzmir",
    plateCode: "35",
    region: "Ege",
    mountingTime: "24–48 saat içinde",
    districts: ["Bornova", "Konak", "Karşıyaka", "Bayraklı", "Gaziemir", "Çiğli OSB", "Kemalpaşa", "Çeşme", "Urla"],
    topSectors: ["Yat & Tekne (Marine)", "Lojistik & Liman", "Karavan & Turizm", "Soğuk Zincir"],
    localSummary:
      "İzmir ve Ege kıyılarında hem ticari filo araç takip hem de Çeşme, Urla, Foça ve Kuşadası hattındaki motoryat/yelkenliler için IP68 demir tarama alarmlı deniz takip sistemleri sunuyoruz.",
    localAdvantage:
      "Çiğli ve Kemalpaşa sanayi bölgelerinde ağır vasıta CAN-Bus yakıt takibi, marinalarda ise tuzlu suya tam dayanıklı LG-300 Marine kurulumunda uzman teknik destek.",
    recommendedSlugs: ["lg-300-yat-ve-tekne-takip-cihazi", "lg-400-akilli-karavan-takip-sistemi", "lg-700-tir-dorse-filo-takip"],
    faqs: [
      {
        question: "İzmir marinalarında tekne takip cihazı montajı yapılıyor mu?",
        answer:
          "Evet. Çeşme, Alaçatı, Urla ve İzmir merkez marinalarında IP68 LG-300 Marine ve sintine/sahil elektriği sensör kurulumu sağlıyoruz.",
      },
      {
        question: "Ege bölgesinde kablosuz dorse/konteyner takibi çalışır mı?",
        answer:
          "Evet. LG-500 bataryalı mıknatıslı GPS cihazımız 90 güne kadar bekleme ve IP67 koruması ile liman ve depo sevkiyatlarında idealdir.",
      },
    ],
  },
  {
    slug: "bursa",
    name: "Bursa",
    plateCode: "16",
    region: "Marmara",
    mountingTime: "24–48 saat içinde",
    districts: ["Nilüfer", "Osmangazi", "Yıldırım", "NOSAB", "DOSAB", "İnegöl", "Gemlik", "Mudanya"],
    topSectors: ["Otomotiv Yan Sanayi", "Tekstil & Dağıtım", "Personel Servisi (U-ETDS)", "Soğuk Zincir"],
    localSummary:
      "NOSAB, DOSAB, İnegöl ve Gemlik hattındaki sanayi ve lojistik firmalarına 4G LTE araç takip, U-ETDS fabrika servis takibi ve CAN-Bus yakıt optimizasyon sistemleri sağlıyoruz.",
    localAdvantage:
      "Vardiyalı fabrika servislerinin durak varış raporları ve sürücü performans analizleri tek web panelinden anlık takip edilir.",
    recommendedSlugs: ["lg-800-uetds-servis-takip-cihazi", "lg-100-pro-arac-takip-cihazi", "lg-600-ai-arac-kamera-sistemi"],
    faqs: [
      {
        question: "Bursa'daki fabrika servisleri için U-ETDS ve kamera birlikte kurulabilir mi?",
        answer:
          "Evet. LG-800 U-ETDS ve LG-600 AI çift lens kamera aynı LifeGO panelinde tek ekrandan yönetilebilir.",
      },
      {
        question: "Bursa içi bireysel araçlar için en pratik model hangisi?",
        answer:
          "Garantili otomobiller için 10 saniyede takılan LG-110 OBD, motor blokaj isteyenler için LG-100 Pro önerilir.",
      },
    ],
  },
  {
    slug: "antalya",
    name: "Antalya",
    plateCode: "07",
    region: "Akdeniz",
    mountingTime: "24–48 saat içinde",
    districts: ["Muratpaşa", "Kepez", "Konyaaltı", "Alanya", "Manavgat", "Kemer", "Kaş", "Serik"],
    topSectors: ["Rent a Car & VIP Transfer", "Turizm Servisi (D2/U-ETDS)", "Yat & Charter Filosu", "Karavan"],
    localSummary:
      "Antalya'daki oto kiralama (rent a car), D2 belgeli turizm transfer filoları, charter tekneler ve motosiklet/karavan sahipleri için 4G araç ve deniz takip çözümleri kuruyoruz.",
    localAdvantage:
      "Yüksek sezonda il dışı/sınır ihlali alarmı, çift cihazlı hırsızlık koruması (LG-100 Pro + gizli LG-500) ve yüksek sıcaklığa dayanıklı endüstriyel kasalar.",
    recommendedSlugs: ["lg-100-pro-arac-takip-cihazi", "lg-300-yat-ve-tekne-takip-cihazi", "lg-800-uetds-servis-takip-cihazi"],
    faqs: [
      {
        question: "Antalya'da rent a car araçları için ikili güvenlik paketi var mı?",
        answer:
          "Evet. Kablolu LG-100 Pro ve gizli LG-500 bataryalı cihaz birlikte kullanıldığında maksimum kurtarma güvenliği sağlanır.",
      },
      {
        question: "Kemer, Kaş ve Alanya tekneleri için demir tarama alarmı çalışır mı?",
        answer:
          "Evet. LG-300 Marine yüksek kazançlı anteni ile kıyı şeridinde hassas Anchor Guard alarmı verir.",
      },
    ],
  },
  {
    slug: "kocaeli",
    name: "Kocaeli",
    plateCode: "41",
    region: "Marmara",
    mountingTime: "Aynı gün / 24 saat içinde",
    districts: ["Gebze", "Dilovası", "Çayırova", "Darıca", "İzmit", "Körfez", "Derince", "Kartepe"],
    topSectors: ["Liman & Konteyner Lojistiği", "Ağır Vasıta / Tır", "OSB Personel Servisi", "Soğuk Zincir"],
    localSummary:
      "Gebze, Dilovası ve Körfez limanlarındaki tır, dorse ve konteyner filoları için İstanbul Teknopark merkezimize komşu avantajıyla aynı gün montaj ve saha desteği sağlıyoruz.",
    localAdvantage:
      "Dorse/konteynerler için 90 gün bataryalı IP67 LG-500 ve çekiciler için J1939 CAN-Bus yakıt okumalı LG-700 Heavy ile uçtan uca lojistik kontrol.",
    recommendedSlugs: ["lg-700-tir-dorse-filo-takip", "lg-500-bataryali-miknatisli-gps-takip", "lg-800-uetds-servis-takip-cihazi"],
    faqs: [
      {
        question: "Gebze ve Dilovası OSB'de aynı gün montaj mümkün mü?",
        answer:
          "Evet. İstanbul Pendik merkezimize yakınlığı sayesinde kurumsal filolarınızda aynı gün yerinde servis planlayabiliyoruz.",
      },
      {
        question: "Yurt dışına çalışan tırlarda roaming çalışıyor mu?",
        answer:
          "Evet. LG-700 Heavy Türkiye + 45 ülkede uluslararası M2M roaming destekler.",
      },
    ],
  },
  {
    slug: "adana",
    name: "Adana",
    plateCode: "01",
    region: "Akdeniz",
    mountingTime: "24–48 saat içinde",
    districts: ["Seyhan", "Çukurova", "Yüreğir", "Sarıçam", "Ceyhan", "Hacı Sabancı OSB"],
    topSectors: ["Soğuk Zincir & Tarım", "Nakliye & Dağıtım", "İş Makinesi", "Bireysel Takip"],
    localSummary:
      "Çukurova tarım ve lojistik merkezindeki nakliye filoları, soğuk zincir gıda taşıyıcıları ve traktör/iş makinesi sahipleri için dayanıklı 4G GPS takip cihazları sunuyoruz.",
    localAdvantage:
      "Yüksek yaz sıcaklıklarına dayanıklı -40°C / +85°C kablosuz BLE soğuk zincir sensörleri ve kırsalda güçlü çoklu operatör M2M kapsama.",
    recommendedSlugs: ["lg-700-tir-dorse-filo-takip", "lg-500-bataryali-miknatisli-gps-takip", "lg-100-pro-arac-takip-cihazi"],
    faqs: [
      {
        question: "Frigorifik gıda kamyonlarında kasa sıcaklığı anlık izlenir mi?",
        answer:
          "Evet. LG-700 Heavy ile 4 kanala kadar sıcaklık ve kapı açılma alarmı alınır, PDF ısı raporu üretilir.",
      },
      {
        question: "Traktör ve tarım makineleri için uygun mu?",
        answer:
          "Evet. Toz ve yıkamaya dayanıklı IP65/IP67 kasalarımız tarla sınır (poligon) takibini destekler.",
      },
    ],
  },
  {
    slug: "gaziantep",
    name: "Gaziantep",
    plateCode: "27",
    region: "Güneydoğu Anadolu",
    mountingTime: "24–48 saat içinde",
    districts: ["Şehitkamil", "Şahinbey", "Gaziantep OSB (1-5. Bölge)", "Nizip", "İslahiye"],
    topSectors: ["Uluslararası Nakliye", "Gıda & Soğuk Zincir", "Sanayi Dağıtım Filosu", "Kurumsal Güvenlik"],
    localSummary:
      "Gaziantep Organize Sanayi Bölgesi merkezli ihracat/nakliye filoları ve dağıtım araçları için CAN-Bus yakıt kontrolü, motor blokaj ve uluslararası roaming çözümleri kuruyoruz.",
    localAdvantage:
      "Uzun yol filolarında ortalama %22'ye varan yakıt ve rölanti tasarrufu sağlayan sürücü skorlama ve ADAS/DMS yapay zeka kamera desteği.",
    recommendedSlugs: ["lg-700-tir-dorse-filo-takip", "lg-600-ai-arac-kamera-sistemi", "lg-100-pro-arac-takip-cihazi"],
    faqs: [
      {
        question: "Gaziantep OSB'de toplu filo kurulumu yapıyor musunuz?",
        answer:
          "Evet. 5+ araçlık filolara özel iskonto ve fabrika/depo sahanızda planlı montaj hizmeti sunuyoruz.",
      },
      {
        question: "Yakıt deposundan izinsiz çekilme tespit edilir mi?",
        answer:
          "Evet. CAN-Bus ve opsiyonel yakıt sensörüyle ani seviye düşüşlerinde anlık alarm gönderilir.",
      },
    ],
  },
  {
    slug: "konya",
    name: "Konya",
    plateCode: "42",
    region: "İç Anadolu",
    mountingTime: "24–48 saat içinde",
    districts: ["Selçuklu", "Meram", "Karatay", "Konya OSB", "Büsan", "Ereğli", "Akşehir"],
    topSectors: ["Akıllı Tarım & Traktör", "Ağır Vasıta & Sanayi", "Yem/Gıda Dağıtım", "Bireysel Takip"],
    localSummary:
      "Konya'nın geniş tarım arazileri, organize sanayi bölgeleri ve şehirler arası nakliye filoları için kırsalda güçlü çeken çoklu operatör M2M destekli 4G araç takip çözümleri sunuyoruz.",
    localAdvantage:
      "Kırsal bölgede şebeke kesilse bile 10.000+ konum önbelleği sayesinde hiçbir rota kaybolmaz; tarla poligon ve traktör çalışma saati net raporlanır.",
    recommendedSlugs: ["lg-100-pro-arac-takip-cihazi", "lg-500-bataryali-miknatisli-gps-takip", "lg-700-tir-dorse-filo-takip"],
    faqs: [
      {
        question: "Konya kırsalında GSM zayıf çekerse konum kaybolur mu?",
        answer:
          "Hayır. Çoklu operatör M2M hat en güçlü şebekeyi hedefler; geçici kesintide cihaz konumu hafızaya yazıp şebeke gelince haritaya aktarır.",
      },
      {
        question: "Biçerdöver ve traktörler için gece hareket alarmı kurulabilir mi?",
        answer:
          "Evet. Mesai dışı veya belirlenen tarla sınırı dışındaki her harekette anında mobil alarm alırsınız.",
      },
    ],
  },
];

export function getCityBySlug(slug: string): CitySeoItem | undefined {
  return CITIES.find((c) => c.slug === slug);
}
