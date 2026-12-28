#!/usr/bin/env node
/**
 * Generates a 1,000-article unique Turkish SEO/GEO keyword & 8-hour publishing plan
 * for lifegomobil.com (3 posts/day at 08:00, 16:00, 00:00 Europe/Istanbul).
 *
 * Output: data/blog-automation/keyword-plan-1000.json
 */

import fs from "node:fs";
import path from "node:path";

const PILOT_SLUG = "motosiklet-takip-cihazi-tavsiye-fiyatlari-montaji-2026-rehberi";
const START_DATE = "2026-12-28"; // Day 1 slot 1 = Pilot #1
const SLOTS_TR = ["08:00:00+03:00", "16:00:00+03:00", "00:00:00+03:00"];
const TARGET_COUNT = 1000;

function slugifyTr(input) {
  return input
    .toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 88);
}

function addDaysISO(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

// 1) High-intent pillar topics straight from user's Google Autocomplete & Related Searches screenshots
const PILLAR_TOPICS = [
  {
    slug: PILOT_SLUG,
    title: "Motosiklet Takip Cihazı Rehberi 2026: Tavsiye, Fiyatlar, Kablosuz ve Gizli Montaj",
    keyword: "motosiklet takip cihazı",
    secondary: ["motosiklet takip cihazı tavsiye", "motosiklet takip cihazı fiyatları", "motosiklet takip cihazı android", "motosiklet takip cihazı kablosuz", "motosiklet takip cihazı montajı"],
    category: "Motosiklet Güvenliği",
    speakerCount: 3,
    targetWords: 2800,
    priority: 1,
    status: "published",
  },
  {
    title: "Mıknatıslı Araç Takip Cihazı Nereye Takılır? 2026 En Güvenli 7 Gizli Nokta",
    keyword: "mıknatıslı araç takip cihazı nereye takılır",
    secondary: ["mıknatıslı araç takip cihazı", "mıknatıslı gps takip cihazı", "mıknatıslı takip cihazı"],
    category: "Bataryalı & Kablosuz",
    speakerCount: 2,
    targetWords: 2400,
    priority: 1,
  },
  {
    title: "Mıknatıslı Araç Takip Cihazı Fiyatları 2026: Batarya Ömrü ve Çekim Gücü Karşılaştırması",
    keyword: "mıknatıslı araç takip cihazı fiyatları",
    secondary: ["mıknatıslı gps takip cihazı", "bataryalı araç takip cihazı", "kablosuz gps takip cihazı"],
    category: "Fiyat & Karşılaştırma",
    speakerCount: 3,
    targetWords: 2600,
    priority: 1,
  },
  {
    title: "Bataryalı Araç Takip Cihazı ve Sistemi: Şarj Süresi, Kullanım Alanları ve 2026 Seçim Rehberi",
    keyword: "bataryalı araç takip cihazı",
    secondary: ["bataryalı takip cihazı sistemi", "kablosuz araç takip cihazı", "şarjlı gps takip"],
    category: "Bataryalı & Kablosuz",
    speakerCount: 2,
    targetWords: 2500,
    priority: 1,
  },
  {
    title: "Araç Takip Cihazı Böcek Nedir? Yasal Sınırlar, Gizli Takip ve Araçta Tespit Rehberi",
    keyword: "araç takip cihazı böcek",
    secondary: ["takip cihazı böcek nerede satılır", "takip cihazı böcek", "gizli gps takip yasal mı"],
    category: "KVKK & Mevzuat",
    speakerCount: 3,
    targetWords: 2800,
    priority: 1,
  },
  {
    title: "Bireysel Araç Takip Cihazı 2026: Şahsi Otomobiller İçin En İyi Çözümler ve Fiyatlar",
    keyword: "bireysel araç takip cihazı",
    secondary: ["bireysel araç takip", "en iyi araç takip cihazı", "araç takip cihazı nereden alınır"],
    category: "Bireysel Güvenlik",
    speakerCount: 3,
    targetWords: 2600,
    priority: 1,
  },
  {
    title: "GPS Araç Takip Cihazı SIM Kartsız Çalışır mı? Android ve Bluetooth Etiket Gerçekleri",
    keyword: "gps araç takip cihazı sim kartsız",
    secondary: ["gps takip cihazı sim kartsız android", "sim kartlı gps takip cihazı", "sim kartlı araç takip cihazı"],
    category: "Teknik Rehber",
    speakerCount: 2,
    targetWords: 2500,
    priority: 1,
  },
  {
    title: "SIM Kartlı GPS Takip Cihazı Nedir? M2M Data Hattı ile Standart SIM Farkı",
    keyword: "sim kartlı gps takip cihazı",
    secondary: ["sim kartlı takip cihazı", "sim kartlı araç takip cihazı", "m2m data hattı araç takip"],
    category: "Teknik Rehber",
    speakerCount: 2,
    targetWords: 2300,
    priority: 1,
  },
  {
    title: "Mini GPS Takip Cihazı Fiyatları ve Tavsiye 2026: En Küçük 4G Modeller İncelemesi",
    keyword: "mini gps takip cihazı",
    secondary: ["mini takip cihazı", "mini takip cihazı fiyatları", "küçük araç takip cihazı"],
    category: "Ürün İnceleme",
    speakerCount: 2,
    targetWords: 2400,
    priority: 1,
  },
  {
    title: "Arvento Araç Takip Cihazı vs LifeGO mobil 2026: Fiyat, Taahhüt ve Özellik Karşılaştırması",
    keyword: "arvento araç takip cihazı",
    secondary: ["arvento alternatifleri", "en iyi araç takip cihazı", "araç takip sistemi fiyatları"],
    category: "Fiyat & Karşılaştırma",
    speakerCount: 4,
    targetWords: 3200,
    priority: 1,
  },
  {
    title: "Trendyol Araç ve Motosiklet Takip Cihazı Alırken Dikkat: IMEI Kaydı ve Garanti Riskleri",
    keyword: "trendyol araç takip cihazı",
    secondary: ["motosiklet takip cihazı trendyol", "araç takip cihazı nereden alınır", "araç takip cihazı media markt"],
    category: "Fiyat & Karşılaştırma",
    speakerCount: 3,
    targetWords: 2700,
    priority: 1,
  },
  {
    title: "Media Markt ve Teknoloji Marketlerde Araç Takip Cihazı Satılıyor mu? Profesyonel Kurulum Farkı",
    keyword: "araç takip cihazı media markt",
    secondary: ["araç takip cihazı nereden alınır", "en iyi araç takip cihazı", "btk onaylı gps takip"],
    category: "Fiyat & Karşılaştırma",
    speakerCount: 2,
    targetWords: 2200,
    priority: 1,
  },
  {
    title: "Android Araç ve Motosiklet Takip Cihazı Uygulamaları: 2026 Canlı İzleme ve Bildirim Rehberi",
    keyword: "android araç takip cihazı",
    secondary: ["gps takip cihazı android", "motosiklet takip cihazı android", "araç takip programı"],
    category: "Mobil Uygulama",
    speakerCount: 2,
    targetWords: 2400,
    priority: 1,
  },
  {
    title: "Kıyafete Takılan Takip Cihazı ve Ebeveyn Takip Sistemleri: Çocuk ve Yaşlı Güvenliği Rehberi",
    keyword: "kıyafete takılan takip cihazı",
    secondary: ["ebeveyn takip cihazı", "çocuk gps takip cihazı", "yaşlı takip cihazı"],
    category: "Bireysel Güvenlik",
    speakerCount: 3,
    targetWords: 2500,
    priority: 1,
  },
  {
    title: "Büyükbaş Hayvan Takip Cihazı 2026: Mera, Çiftlik ve Sürü Güvenliği GPS Çözümleri",
    keyword: "büyükbaş hayvan takip cihazı",
    secondary: ["hayvan takip gps", "solar hayvan takip cihazı", "çiftlik takip sistemi"],
    category: "Özel Çözümler",
    speakerCount: 2,
    targetWords: 2400,
    priority: 1,
  },
  {
    title: "En İyi Araç Takip Cihazı Nasıl Seçilir? 2026 Bağımsız Teknik Test Kriterleri",
    keyword: "en iyi araç takip cihazı",
    secondary: ["araç takip sistemi", "araç takip cihazı fiyatları", "4g lte araç takip"],
    category: "Temel Rehber",
    speakerCount: 4,
    targetWords: 3500,
    priority: 1,
  },
];

// 2) Core matrices to build 1,000 truly distinct, high-intent Turkish search queries
const CITIES_81 = [
  "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Şanlıurfa", "Kocaeli",
  "Mersin", "Diyarbakır", "Hatay", "Manisa", "Kayseri", "Samsun", "Balıkesir", "Kahramanmaraş", "Van", "Aydın",
  "Tekirdağ", "Sakarya", "Denizli", "Muğla", "Eskişehir", "Mardin", "Trabzon", "Malatya", "Ordu", "Erzurum",
  "Afyonkarahisar", "Sivas", "Adıyaman", "Zonguldak", "Çanakkale", "Osmaniye", "Çorum", "Elazığ", "Batman", "Kütahya",
  "Tokat", "Isparta", "Giresun", "Ağrı", "Edirne", "Düzce", "Uşak", "Aksaray", "Kastamonu", "Rize",
  "Yalova", "Karaman", "Kırklareli", "Bolu", "Nevşehir", "Kırıkkale", "Niğde", "Bilecik", "Amasya", "Kars",
  "Karabük", "Muş", "Şırnak", "Erzincan", "Burdur", "Çankırı", "Yozgat", "Siirt", "Sinop", "Bitlis",
  "Bartın", "Artvin", "Gümüşhane", "Hakkari", "Iğdır", "Kilis", "Bingöl", "Kırşehir", "Tunceli", "Ardahan", "Bayburt",
];

const CITY_ANGLES = [
  { key: "arac-takip-montaj", label: "Araç Takip Cihazı ve Yetkili Montaj Servisi", cat: "81 İl Rehberi", kw: "araç takip cihazı" },
  { key: "motosiklet-takip", label: "Motosiklet Takip Cihazı ve Hırsızlık Koruma Rehberi", cat: "Motosiklet Güvenliği", kw: "motosiklet takip cihazı" },
  { key: "filo-yonetimi-u-etds", label: "Kurumsal Filo Yönetimi ve U-ETDS Entegrasyon Rehberi", cat: "Kurumsal Filo", kw: "filo takip sistemi" },
  { key: "karavan-ve-yat-takip", label: "Karavan, Tekne ve Bataryalı GPS Takip Çözümleri", cat: "Özel Çözümler", kw: "karavan takip cihazı" },
];

const MOTO_MODELS = [
  "Honda PCX 125", "Honda Forza 250", "Honda Activa 125", "Honda Africa Twin", "Honda CB500X", "Honda CBR 650R", "Honda NC750X", "Honda Dio 110",
  "Yamaha NMAX 125", "Yamaha NMAX 155", "Yamaha XMAX 250", "Yamaha MT-07", "Yamaha MT-09", "Yamaha Tracer 9", "Yamaha Tenere 700", "Yamaha R25",
  "BMW R 1250 GS", "BMW R 1300 GS", "BMW F 900 XR", "BMW C 400 GT", "BMW S 1000 RR",
  "Vespa Primavera 150", "Vespa GTS 300", "Piaggio Medley 150", "Sym Jet X 125", "Sym Cruisym 250",
  "Kymco X-Town 250", "Kymco Agility 125", "Suzuki V-Strom 650", "Suzuki Burgman 400", "Suzuki GSX-S750",
  "Kawasaki Z900", "Kawasaki Versys 650", "Kawasaki Ninja 400", "Ducati Multistrada V4", "KTM 390 Adventure",
  "KTM 890 Adventure", "Triumph Tiger 900", "Bajaj Dominar 400", "Bajaj Pulsar NS200", "TVS Jupiter 125",
  "CFMoto 450MT", "CFMoto 250NK", "RKS Spontini 110", "Mondial Drift L 125", "Kuba Blueberry 125", "Hero Xpulse 200", "Aprilia SR GT 200", "Voge 525DSX", "Benelli TRK 502",
];

const VEHICLE_BRANDS = [
  "Fiat Egea", "Fiat Doblo", "Fiat Fiorino", "Renault Clio", "Renault Megane", "Renault Kangoo", "Renault Master",
  "Ford Transit", "Ford Courier", "Ford Focus", "Ford Ranger", "Volkswagen Transporter", "Volkswagen Caddy",
  "Volkswagen Crafter", "Volkswagen Passat", "Volkswagen Golf", "Toyota Corolla", "Toyota Hilux", "Mercedes Sprinter",
  "Mercedes Vito", "Mercedes Actros", "Hyundai i20", "Hyundai Tucson", "Hyundai H100", "Peugeot Partner",
  "Peugeot Boxer", "Peugeot 3008", "Citroen Berlingo", "Citroen Jumper", "Opel Combo", "Opel Astra", "Opel Corsa",
  "Skoda Octavia", "Skoda Superb", "Dacia Duster", "Dacia Dokker", "Isuzu NPR", "Iveco Daily", "Scania R Serisi",
  "Volvo FH", "MAN TGX", "DAF XF", "Togg T10X", "Tesla Model Y", "BYD Atto 3", "Chery Tiggo 8", "Nissan Qashqai",
  "Kia Sportage", "Honda Civic", "Seat Leon",
];

const VEHICLE_ANGLES = [
  { key: "gizli-montaj", label: "Gizli Takip Cihazı Nereye Takılır ve OBD Uyumu", cat: "Montaj & Teknik" },
  { key: "hirsizlik-motor-blokaj", label: "Hırsızlık Koruması ve Uzaktan Motor Blokaj Rehberi", cat: "Bireysel Güvenlik" },
];

const DEVICE_TYPES = [
  "Mıknatıslı Araç Takip Cihazı", "Bataryalı GPS Takip Cihazı", "Kablolu 4G Araç Takip Cihazı", "OBD-II Tak-Çalıştır Takip Cihazı",
  "SIM Kartlı GPS Takip Cihazı", "Mini GPS Takip Cihazı", "Motor Blokajlı Araç Takip Cihazı", "IP67 Su Geçirmez Motosiklet Takip",
  "Karavan Akü & GPS Takip Sistemi", "Tekne & Yat IP68 Takip Cihazı", "AI Araç İçi Güvenlik Kamerası", "Soğuk Zincir Isı & GPS Takip",
  "U-ETDS Uyumlu Servis Takip Cihazı", "Dorse & Konteyner Takip Cihazı", "Büyükbaş Hayvan GPS Takip Tasması", "Çocuk & Yaşlı Kıyafete Takılan GPS",
  "Ebeveyn Araç Takip Sistemi", "Elektrikli Scooter & E-Bike Takip", "İş Makinesi & Ekskavatör GPS Takip", "Traktör & Tarım Makinesi Takip",
];

const DEVICE_GUIDES = [
  "2026 Fiyatları ve Toplam Sahip Olma Maliyeti",
  "Kullanıcı Yorumları, Artılar ve Eksiler",
  "Adım Adım Kurulum ve Ayar Rehberi",
  "Akü Tüketimi ve Batarya Ömrü Testi",
  "Android ve iOS Uygulama Özellikleri",
  "Sık Yapılan 7 Satın Alma Hatası",
  "KVKK, BTK IMEI Kaydı ve Yasal Çerçeve",
  "Arızalar ve Sorun Giderme Kılavuzu",
];

const SECTORS_LIST = [
  "Rent a Car", "Kargo ve Kurye", "Okul Servisi", "Personel Servisi", "Soğuk Zincir Gıda",
  "İnşaat ve Hafriyat", "Beton Mikseri", "Tır ve Uluslararası Nakliyat", "Eczane ve Medikal Dağıtım", "Tüp ve Su Dağıtım",
  "Oto Çekici ve Yol Yardım", "Teknik Servis ve Bakım", "Güvenlik Devriye Araçları", "Belediye Temizlik Filosu", "Ambulans ve Sağlık Filosu",
  "Tarım ve Zirai İlaçlama", "Akaryakıt Tankeri", "Tekstil ve Dağıtım", "E-Ticaret Lojistik", "Turizm ve VIP Transfer",
  "Taksi ve Durak Yönetimi", "Hal ve Yaş Sebze Meyve", "Mobilya ve Beyaz Eşya Teslimat", "Kuru Temizleme ve Çamaşır", "Geri Dönüşüm ve Atık",
  "Peyzaj ve Bahçe Bakım", "Asansör Teknik Servis", "İklimlendirme ve Klima Servis", "Telekom Saha Ekipleri", "Gıda Toptan Dağıtım",
  "Süt Toplama Araçları", "Fırın ve Unlu Mamul Dağıtım", "Kuyumculuk ve Değerli Taş", "Zırhlı Araç ve Nakit Taşıma", "Motosiklet Kurye Filosu",
  "Karavan Kiralama", "Tekne ve Yat Kiralama (Charter)", "İkinci El Oto Galeri", "Yedek Parça Dağıtım", "İlaç Deposu Soğuk Zincir",
];

const SECTOR_ANGLES = [
  "Yakıt Tasarrufu ve Rölanti Azaltma Stratejileri",
  "Canlı Raporlama, Geofence ve Performans KPI Rehberi",
  "2026 Filo Takip Maliyeti ve Yatırım Geri Dönüşü (ROI)",
];

const COMPARISONS_AND_FAQS = [
  "2G vs 4G LTE Araç Takip Cihazı: Kapanma Riski ve Geçiş Rehberi",
  "Apple AirTag vs 4G GPS Araç Takip Cihazı: Gerçek Hırsızlık Testi",
  "Samsung SmartTag vs SIM Kartlı GPS: Hangisi Araçta İşe Yarar?",
  "Kablolu vs Kablosuz Mıknatıslı Araç Takip Cihazı Karşılaştırması",
  "OBD Takip Cihazı Araç Garantisini Bozar mı? Yetkili Servis Yanıtı",
  "Araç Takip Cihazı Kapalı Otoparkta ve Tünelde Çeker mi?",
  "Jammer (Sinyal Kesici) Karşısında Araç Takip Cihazı Nasıl Davranır?",
  "Araç Takip Cihazı Söküldüğünde Bildirim Gelir mi? Yedek Batarya Rehberi",
  "Şirket Aracına Takip Cihazı Takmak İçin Çalışan Onayı Gerekir mi?",
  "Eşimin veya Çocuğumun Aracına Takip Cihazı Takmak Yasal mı? KVKK",
  "İkinci El Araçta Gizli Takip Cihazı Var mı Nasıl Anlaşılır?",
  "Motosiklet Sigortası ve Kasko İndiriminde GPS Takip Cihazının Etkisi",
  "Kiralık Araçta Takip Cihazı Zorunlu mu? Rent a Car Hukuki Rehberi",
  "U-ETDS Bildiriminde Araç Takip Verisi Nasıl Otomatik Gönderilir?",
  "Canbus Veri Okuma Nedir? Yakıt Seviyesi ve Motor Arıza Kodu Takibi",
  "Takograf ve Araç Takip Sistemi Entegrasyonu Nasıl Çalışır?",
  "Rölanti Süresi Yakıtı Ne Kadar Artırır? Gerçek Filo Verileri",
  "Geofence (Sanal Çit) Alarmı Nasıl Kurulur? 10 Pratik Senaryo",
  "Sürücü Davranış Analizi: Sert Fren ve Ani Hızlanma Puanlaması",
  "Yurt Dışına Çıkan Araçlarda Roaming M2M Takip Cihazı Nasıl Çalışır?",
  "Elektrikli Araçlarda (EV) GPS Takip Cihazı 12V Aküyü Etkiler mi?",
  "Klasik ve Koleksiyon Otomobiller İçin Güvenli Gizli GPS Çözümü",
  "Çekiciyle Çalınma (Lift/Tilt) Alarmı Nasıl Çalışır?",
  "Motosiklet Aküsü Kaç Voltta Uyarı Verir? Akıllı Voltaj Takibi",
  "Kontak Kapalıyken Motosiklet Takip Cihazı Kaç mA Akım Çeker?",
  "Teknede ve Yatta Sintine Alarmı ile GPS Takip Birleşimi",
  "Kışın Karavanı Park Halinde Nasıl Güvende Tutarsınız?",
  "Solar Panelli GPS Takip Cihazı ile Aylarca Şarjsız İzleme",
  "Sadece Konum Değil: Sıcaklık ve Nem Sensörlü Araç Takip",
  "Excel ve PDF Sefer Raporları İle Muhasebe ve Masraf Doğrulama",
  "API ve Webhook İle ERP Yazılımına Canlı Araç Konumu Bağlama",
  "Multi-Operatör M2M SIM Kart Nedir? Dağlık Alanda Kesintisiz Çekim",
  "IMEI Kayıtsız GPS Takip Cihazı Neden 120 Gün Sonra Kapanır?",
  "2026 Araç Takip Cihazı Yıllık Yenileme Ücretleri Nasıl Hesaplanır?",
  "Taahhütsüz Araç Takip Sistemi Almanın 6 Finansal Avantajı",
  "Araç İçi 4G Çift Kamera + GPS Sistemleri İle Kaza Kanıtı",
  "ADAs ve DMS Yapay Zeka Sürücü Yorgunluk Algılama Sistemleri",
  "Gece Görüşlü Mobil DVR Kamera İle Otobüs ve Servis Güvenliği",
  "Motosiklet Kaskı ve Çantası İçin Mini GPS Kullanımı",
  "Bisiklet ve E-Bike Hırsızlığına Karşı Gizli GPS Montajı",
  "Jeneratör ve Şantiye Ekipmanı Takibi İçin Mıknatıslı GPS",
  "Tarımsal Sulama Motoru ve Trafo Hırsızlığına Karşı GPS Alarmı",
  "Arı Kovanı Takip Cihazı: Yaylada Hırsızlığa Karşı Akıllı Çözüm",
  "Köpek ve Evcil Hayvan GPS Takip Cihazı Seçim Rehberi",
  "Bavul, Ekipman Çantası ve Değerli Kargo İçin Mini GPS Takip",
  "Üçlü Kısa Karşılaştırma: OBD vs Kablolu vs Mıknatıslı GPS",
  "Filo Yöneticileri İçin Haftalık Kontrol Listesi ve KPI Tablosu",
  "Motosiklet Kurye Kazalarını Azaltan Hız ve Bölge Alarmları",
  "Araç Takip Sistemi Kurulum Süresi Ne Kadardır? 81 İl Randevu",
  "Bireysel Araç Takip Cihazında En Sık Sorulan 25 Soru ve Yanıtları",
];

// Assemble unique topics cleanly
const topics = [];
const usedSlugs = new Set();

function pushTopic(t) {
  if (topics.length >= TARGET_COUNT) return;
  const slug = t.slug || slugifyTr(t.title);
  if (usedSlugs.has(slug)) return;
  usedSlugs.add(slug);
  topics.push({
    slug,
    title: t.title,
    keyword: t.keyword,
    secondaryKeywords: t.secondary || [t.keyword, "araç takip cihazı", "gps takip cihazı"],
    category: t.category || "Rehber",
    speakerCount: t.speakerCount || ((topics.length % 4) + 1), // naturally varies 1, 2, 3, 4 speakers
    targetWords: t.targetWords || (1600 + ((topics.length * 137) % 1800)), // 1,600 - 3,400 words
    priority: t.priority || 2,
    status: t.status || "queued",
  });
}

// 1) Pillars
for (const p of PILLAR_TOPICS) pushTopic(p);

// 2) Device types x Guides (160 topics)
for (const dev of DEVICE_TYPES) {
  for (const guide of DEVICE_GUIDES) {
    pushTopic({
      title: `${dev}: ${guide}`,
      keyword: dev.toLocaleLowerCase("tr-TR"),
      secondary: [dev.toLocaleLowerCase("tr-TR"), "gps takip cihazı", "araç takip sistemi fiyatları"],
      category: "Ürün & Rehber",
      priority: 2,
    });
  }
}

// 3) FAQs & Comparisons (50 topics)
for (const faq of COMPARISONS_AND_FAQS) {
  pushTopic({
    title: faq,
    keyword: faq.split(":")[0].toLocaleLowerCase("tr-TR"),
    secondary: ["araç takip cihazı", "gps takip cihazı", "en iyi araç takip sistemi"],
    category: "Karşılaştırma & SSS",
    speakerCount: 3,
    priority: 1,
  });
}

// 4) 81 Cities x 4 angles (324 topics)
for (const city of CITIES_81) {
  for (const angle of CITY_ANGLES) {
    pushTopic({
      title: `${city} ${angle.label} (2026)`,
      keyword: `${city.toLocaleLowerCase("tr-TR")} ${angle.kw}`,
      secondary: [`${city.toLocaleLowerCase("tr-TR")} ${angle.kw}`, `${city.toLocaleLowerCase("tr-TR")} montaj servisi`, "araç takip fiyatları"],
      category: angle.cat,
      priority: 2,
    });
  }
}

// 5) 50 Motorcycle models (50 topics) + 50 Motorcycle battery/alarm guides
for (const model of MOTO_MODELS) {
  pushTopic({
    title: `${model} Motosiklet Takip Cihazı Montajı, Tavsiye ve Hırsızlık Koruması`,
    keyword: `${model.toLocaleLowerCase("tr-TR")} takip cihazı`,
    secondary: ["motosiklet takip cihazı", "motosiklet takip cihazı montajı", "motosiklet takip cihazı tavsiye"],
    category: "Motosiklet Güvenliği",
    priority: 2,
  });
}

// 6) 50 Vehicle brands x 2 angles (100 topics)
for (const brand of VEHICLE_BRANDS) {
  for (const va of VEHICLE_ANGLES) {
    pushTopic({
      title: `${brand} ${va.label}`,
      keyword: `${brand.toLocaleLowerCase("tr-TR")} araç takip cihazı`,
      secondary: ["araç takip cihazı nereye takılır", "bireysel araç takip", "obd araç takip"],
      category: va.cat,
      priority: 3,
    });
  }
}

// 7) 40 Sectors x 3 angles (120 topics)
for (const sec of SECTORS_LIST) {
  for (const sa of SECTOR_ANGLES) {
    pushTopic({
      title: `${sec} Filolarında ${sa}`,
      keyword: `${sec.toLocaleLowerCase("tr-TR")} araç takip sistemi`,
      secondary: ["filo takip sistemi", "yakıt tasarrufu", "u-etds araç takip"],
      category: "Sektörel Filo",
      priority: 3,
    });
  }
}

// 8) Top-up with high-intent long-tail city + battery/magnetic/SIM guides to reach exact 1,000
const LONGTAIL_EXTRAS = [
  "Mıknatıslı Bataryalı GPS Takip Cihazı",
  "SIM Kartlı Mini Araç Takip Cihazı",
  "Kablosuz Motosiklet Takip Cihazı",
  "Motor Blokajlı 4G Araç Takip",
  "Bireysel Araç Takip Sistemi",
];
for (let r = 0; r < LONGTAIL_EXTRAS.length && topics.length < TARGET_COUNT; r++) {
  for (let i = 0; i < CITIES_81.length && topics.length < TARGET_COUNT; i++) {
    const city = CITIES_81[i];
    const ext = LONGTAIL_EXTRAS[r];
    pushTopic({
      title: `${city} ${ext}: Fiyatlar, Kurulum ve Teslimat Rehberi`,
      keyword: `${city.toLocaleLowerCase("tr-TR")} ${ext.toLocaleLowerCase("tr-TR")}`,
      secondary: [ext.toLocaleLowerCase("tr-TR"), "araç takip cihazı fiyatları", "81 il montaj"],
      category: "81 İl Rehberi",
      priority: 3,
    });
  }
}

// Assign 8-hour publish slots (3 per day: 08:00, 16:00, 00:00 Europe/Istanbul)
const scheduled = topics.map((topic, idx) => {
  const dayOffset = Math.floor(idx / 3);
  const slotIndex = idx % 3; // 0 -> 08:00, 1 -> 16:00, 2 -> 00:00
  const publishDate = addDaysISO(START_DATE, dayOffset);
  const publishAt = `${publishDate}T${SLOTS_TR[slotIndex]}`;
  return {
    id: idx + 1,
    slotNumber: slotIndex + 1,
    slotLabel: slotIndex === 0 ? "08:00 (Sabah)" : slotIndex === 1 ? "16:00 (Öğleden Sonra)" : "00:00 (Gece)",
    publishDate,
    publishAt,
    ...topic,
  };
});

const outPath = path.join(process.cwd(), "data", "blog-automation", "keyword-plan-1000.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(
  outPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      timezone: "Europe/Istanbul",
      cadence: "Every 8 hours (3 posts/day: 08:00, 16:00, 00:00)",
      totalArticles: scheduled.length,
      startDate: START_DATE,
      endDate: scheduled[scheduled.length - 1]?.publishDate,
      automationEnabled: true,
      approvedAt: new Date().toISOString(),
      logoAsset: "/images/lifegomobil-logo-white.png",
      logoStyle: "white-transparent-animated",
      note: "Kullanici onayi alindi. Tum gorsel ve videolarda transparan saf beyaz LifeGO mobil logosu (kutusuz, hareketli) kullanilir. 8 saatte bir (08:00, 16:00, 00:00 Europe/Istanbul) otomatik yayin aktiftir.",
      items: scheduled,
    },
    null,
    2
  ),
  "utf8"
);

console.log(`Generated ${scheduled.length} unique scheduled topics -> ${outPath}`);
console.log(`Date range: ${START_DATE} -> ${scheduled[scheduled.length - 1]?.publishDate} (${Math.ceil(scheduled.length / 3)} days)`);
