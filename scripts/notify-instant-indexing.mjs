#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const SITE_HOST = "lifegomobil.com";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "a7f4c92e81b04d6f9e3a5c8b2d1f7e40";
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const FEED_URL = `${SITE_ORIGIN}/feed.xml`;

const DEFAULT_URLS = [
  `${SITE_ORIGIN}/`,
  `${SITE_ORIGIN}/urunler`,
  `${SITE_ORIGIN}/magaza`,
  `${SITE_ORIGIN}/iller`,
  `${SITE_ORIGIN}/iller/istanbul`,
  `${SITE_ORIGIN}/iller/ankara`,
  `${SITE_ORIGIN}/iller/izmir`,
  `${SITE_ORIGIN}/iller/bursa`,
  `${SITE_ORIGIN}/iller/antalya`,
  `${SITE_ORIGIN}/iller/kocaeli`,
  `${SITE_ORIGIN}/iller/adana`,
  `${SITE_ORIGIN}/iller/gaziantep`,
  `${SITE_ORIGIN}/iller/konya`,
  `${SITE_ORIGIN}/iller/mersin`,
  `${SITE_ORIGIN}/iller/kayseri`,
  `${SITE_ORIGIN}/iller/eskisehir`,
  `${SITE_ORIGIN}/iller/samsun`,
  `${SITE_ORIGIN}/iller/mugla`,
  `${SITE_ORIGIN}/iller/tekirdag`,
  `${SITE_ORIGIN}/iller/sakarya`,
  `${SITE_ORIGIN}/iller/denizli`,
  `${SITE_ORIGIN}/iller/trabzon`,
  `${SITE_ORIGIN}/arac-takip`,
  `${SITE_ORIGIN}/kablolu-arac-takip-cihazi`,
  `${SITE_ORIGIN}/kablosuz-arac-takip-cihazi`,
  `${SITE_ORIGIN}/obd-arac-takip-cihazi`,
  `${SITE_ORIGIN}/bireysel-arac-takip`,
  `${SITE_ORIGIN}/motosiklet-takip`,
  `${SITE_ORIGIN}/karavan-takip`,
  `${SITE_ORIGIN}/yat-ve-tekne-takip`,
  `${SITE_ORIGIN}/mobil-kamera-sistemleri`,
  `${SITE_ORIGIN}/arac-takip-sistemi-fiyatlari`,
  `${SITE_ORIGIN}/fiyat-hesapla`,
  `${SITE_ORIGIN}/cozumler`,
  `${SITE_ORIGIN}/platform`,
  `${SITE_ORIGIN}/sistem-ozellikleri`,
  `${SITE_ORIGIN}/u-etds-entegrasyonu`,
  `${SITE_ORIGIN}/api-ve-entegrasyon`,
  `${SITE_ORIGIN}/btk-ve-kvkk-dogrulama`,
  `${SITE_ORIGIN}/yorumlar`,
  `${SITE_ORIGIN}/sss`,
  `${SITE_ORIGIN}/site-haritasi`,
  `${SITE_ORIGIN}/blog`,
  `${SITE_ORIGIN}/hakkimizda`,
  `${SITE_ORIGIN}/referanslar`,
  `${SITE_ORIGIN}/iletisim`,
  `${SITE_ORIGIN}/sitemap.xml`,
  FEED_URL,
];

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const customUrls = args.filter((arg) => arg.startsWith("http://") || arg.startsWith("https://"));
const urlList = customUrls.length > 0 ? Array.from(new Set(customUrls)) : DEFAULT_URLS;

const indexNowPayload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

function appendLog(entry) {
  try {
    const logDir = path.join(process.cwd(), "data");
    const logPath = path.join(logDir, "indexing-log.json");
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    const existing = fs.existsSync(logPath)
      ? JSON.parse(fs.readFileSync(logPath, "utf8"))
      : [];
    const next = Array.isArray(existing) ? existing : [];
    next.push(entry);
    fs.writeFileSync(logPath, JSON.stringify(next.slice(-200), null, 2), "utf8");
  } catch (err) {
    console.warn("Log yazilamadi:", err instanceof Error ? err.message : String(err));
  }
}

async function run() {
  const timestamp = new Date().toISOString();
  console.log(`[LifeGO Indexing] ${timestamp} | dryRun=${dryRun} | urls=${urlList.length}`);

  if (dryRun) {
    console.log("--- IndexNow Payload ---");
    console.log(JSON.stringify(indexNowPayload, null, 2));
    console.log("--- Google WebSub Payload ---");
    console.log(`POST https://pubsubhubbub.appspot.com/ => hub.mode=publish&hub.url=${FEED_URL}`);
    return;
  }

  const results = {
    timestamp,
    urlCount: urlList.length,
    urls: urlList,
    indexNow: null,
    webSub: null,
  };

  // 1) IndexNow (Bing, Yandex, Seznam, Naver)
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowPayload),
    });
    results.indexNow = { ok: res.ok, status: res.status };
    console.log(`IndexNow => HTTP ${res.status}`);
  } catch (err) {
    results.indexNow = { ok: false, error: err instanceof Error ? err.message : String(err) };
    console.error("IndexNow hatasi:", results.indexNow.error);
  }

  // 2) Google WebSub (PubSubHubbub)
  try {
    const body = new URLSearchParams({
      "hub.mode": "publish",
      "hub.url": FEED_URL,
    });
    const res = await fetch("https://pubsubhubbub.appspot.com/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    results.webSub = { ok: res.ok, status: res.status };
    console.log(`Google WebSub => HTTP ${res.status}`);
  } catch (err) {
    results.webSub = { ok: false, error: err instanceof Error ? err.message : String(err) };
    console.error("Google WebSub hatasi:", results.webSub.error);
  }

  appendLog(results);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
