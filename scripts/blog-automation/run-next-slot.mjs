#!/usr/bin/env node
/**
 * LifeGO mobil — 100% FREE 8-Hour Autonomous Content, Branded Image, Video & Social Orchestrator
 *
 * Cost: 0 ₺ (NO credit card, NO paid Imagen billing required!)
 *
 * Free provider fallback chains:
 *   TEXT & STORYBOARD:
 *     1) GEMINI_API_KEY (Google AI Studio Free Tier — kartsız, günde 3 makale kotanın altında)
 *     2) GROQ_API_KEY   (Groq Free Tier — kartsız, hızlı Llama 3.3 70B)
 *     3) Pollinations.ai Text API (sıfır key, %100 ücretsiz yedek)
 *
 *   IMAGES (7 özgün 16:9 görsel + onaylı transparan saf beyaz LifeGO mobil logosu):
 *     1) CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN (Cloudflare Workers AI FLUX — kartsız 10.000 neuron/gün)
 *     2) Pollinations.ai Image API (sıfır key, %100 ücretsiz — 45s/görsel limitine uyumlu 50s aralıkla)
 *     3) Yerel yüksek çözünürlüklü site fotoğrafı yedeği (hiçbir slot yarıda kalmaz)
 *
 *   VOICE: edge-tts (%100 ücretsiz, limitsiz, key yok)
 *   VIDEO: FFmpeg (%100 ücretsiz, animasyonlu saf beyaz transparan logo + tam SRT senkronu)
 *   SOCIAL & INDEXING: YouTube/Meta/TikTok API + IndexNow + Google WebSub (%100 ücretsiz API'ler)
 *
 * Usage:
 *   node scripts/blog-automation/run-next-slot.mjs --dry-run
 *   node scripts/blog-automation/run-next-slot.mjs [--slug <slug>] [--force]
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();

// Load .env.local automatically for local runs (GitHub Actions injects env directly)
const envLocalPath = path.join(rootDir, ".env.local");
if (fs.existsSync(envLocalPath)) {
  for (const line of fs.readFileSync(envLocalPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k] && v) process.env[k] = v;
  }
}

const planPath = path.join(rootDir, "data", "blog-automation", "keyword-plan-1000.json");
const args = process.argv.slice(2);
const force = args.includes("--force");
const dryRun = args.includes("--dry-run");
const slugIdx = args.indexOf("--slug");
const requestedSlug = slugIdx >= 0 ? args[slugIdx + 1] : null;

if (!fs.existsSync(planPath)) {
  console.error("[ERROR] Plan file not found. Run generate-keyword-plan.mjs first.");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
if (!plan.automationEnabled && !force && !dryRun) {
  console.log("[PAUSED] automationEnabled is false.");
  process.exit(0);
}

const nextItem = requestedSlug
  ? plan.items.find((i) => i.slug === requestedSlug)
  : plan.items.find((i) => i.status === "queued");

if (!nextItem) {
  console.log("[COMPLETE] No queued articles remaining.");
  process.exit(0);
}

const geminiKey = process.env.GEMINI_API_KEY || "";
const groqKey = process.env.GROQ_API_KEY || "";
const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const cfToken = process.env.CLOUDFLARE_API_TOKEN || "";

console.log(`[LifeGO 8h FREE Slot] Selected #${nextItem.id}: ${nextItem.title}`);
console.log(`  Slug: ${nextItem.slug} | PublishAt: ${nextItem.publishAt} | Speakers: ${nextItem.speakerCount} | TargetWords: ${nextItem.targetWords}`);
console.log(
  `  Free Providers => Text: ${geminiKey ? "Gemini Free" : groqKey ? "Groq Free" : "Pollinations Free (0-key)"} | ` +
    `Images: ${cfAccountId && cfToken ? "Cloudflare Workers AI Free" : "Pollinations Free (50s pace, 0-key)"} | ` +
    `Voice: edge-tts Free | Video: FFmpeg Free`
);

if (dryRun) {
  console.log("[Dry-Run] automationEnabled:", plan.automationEnabled, "| Logo:", plan.logoAsset || "/images/lifegomobil-logo-white.png");
  console.log("[Dry-Run] 100% free pipeline ready (works even with ZERO API keys).");
  process.exit(0);
}

const SPEAKER_PROFILES = [
  { id: "emel", name: "Emel", role: "İçerik Editörü", voice: "tr-TR-EmelNeural", rate: "+2%", pitch: "+0Hz", color: "#00B4D8", eqFilter: "equalizer=f=3200:t=q:w=1.2:g=1.2" },
  { id: "ahmet", name: "Ahmet", role: "GPS Mühendisi", voice: "tr-TR-AhmetNeural", rate: "+0%", pitch: "-2Hz", color: "#F7941D", eqFilter: "equalizer=f=220:t=q:w=1.0:g=1.5,equalizer=f=2800:t=q:w=1.2:g=1.0" },
  { id: "kerem", name: "Kerem", role: "Filo & Sürüş Uzmanı", voice: "tr-TR-AhmetNeural", rate: "+4%", pitch: "+2Hz", color: "#10B981", eqFilter: "equalizer=f=1000:t=q:w=1.3:g=1.2,equalizer=f=3600:t=q:w=1.0:g=1.4" },
  { id: "selin", name: "Selin", role: "Mevzuat & KVKK Danışmanı", voice: "tr-TR-EmelNeural", rate: "+0%", pitch: "-1Hz", color: "#A855F7", eqFilter: "equalizer=f=280:t=q:w=1.1:g=1.0,equalizer=f=3800:t=q:w=1.2:g=1.0" },
];

const FALLBACK_LOCAL_IMAGES = [
  "public/images/hero-fleet-dashboard.jpg",
  "public/images/sector-logistics-fleet.jpg",
  "public/images/mobile-app-mockup.jpg",
  "public/images/products/kablolu-arac-takip-lg100.jpg",
  "public/images/products/kablosuz-bataryali-gps-lg500.jpg",
  "public/images/products/motosiklet-takip-lg200.jpg",
  "public/images/products/obd-arac-takip-lg110.jpg",
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function runNode(scriptRel, scriptArgs, label) {
  const res = spawnSync("node", [path.join(rootDir, scriptRel), ...scriptArgs], {
    stdio: "inherit",
    windowsHide: true,
  });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

function parseJsonLoose(raw) {
  const trimmed = String(raw || "").trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(unfenced);
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(unfenced.slice(start, end + 1));
    }
    throw new Error("Could not parse JSON from AI response");
  }
}

function buildContentPrompt(item, speakerList, imageCount) {
  return `Sen LifeGO mobil (https://lifegomobil.com) için %100 özgün, teknik açıdan doğru ve Google Türkiye'de yüksek sıralama hedefli SEO/GEO içerikleri üreten kıdemli bir Türk otomotiv ve GPS teknolojileri editörüsün.

Görevin aşağıdaki konu için tek bir JSON nesnesi döndürmektir (markdown kod bloğu olmadan sadece saf JSON):
- Başlık: ${item.title}
- Slug: ${item.slug}
- Ana Anahtar Kelime: ${item.keyword}
- İkincil Kelimeler: ${item.secondaryKeywords.join(", ")}
- Kategori: ${item.category}
- Hedef Kelime Sayısı: en az ${item.targetWords} kelime (1000-10000 kelime aralığında)
- Görsel Sayısı: ${imageCount} adet (her biri photorealistic 16:9 İngilizce görsel prompt ile)
- Video Konuşmacıları (${speakerList.length} kişi): ${speakerList.map((s) => `${s.id} (${s.name} - ${s.role})`).join(", ")}

LifeGO mobil gerçek ürün ve bilgi referansları (sadece bunları kullan, fiyat uydurma):
- LG-100 Pro (4G Kablolu Motor Blokajlı): 2.490 ₺ (/urunler/lg-100-pro-arac-takip-cihazi)
- LG-110 OBD (Tak-Çalıştır Bireysel): 2.190 ₺ (/urunler/lg-110-obd-bireysel-arac-takip-cihazi)
- LG-500 Bataryalı (Mıknatıslı Kablosuz): 3.290 ₺ (/urunler/lg-500-bataryali-miknatisli-gps-takip)
- LG-200 Moto (IP67 Motosiklet): 2.390 ₺ (/urunler/lg-200-motosiklet-takip-cihazi)
- LG-400 Karavan: 3.490 ₺ (/urunler/lg-400-akilli-karavan-takip-sistemi)
- LG-300 Marine: 3.890 ₺ (/urunler/lg-300-yat-ve-tekne-takip-cihazi)
- LG-600 AI Kamera: 6.990 ₺ (/urunler/lg-600-ai-arac-kamera-sistemi)
- LG-800 U-ETDS: 2.990 ₺ (/urunler/lg-800-uetds-servis-takip-cihazi)
- Telefon: 0 216 825 10 57 | WhatsApp: 0 216 825 10 87 | 81 ilde yetkili montaj ağı, 12 ay M2M data hattı dahil, BTK IMEI kayıtlı, 2 yıl garanti.

Döndüreceğin JSON yapısı:
{
  "article": {
    "title": "...",
    "metaTitle": "...",
    "metaDescription": "...",
    "excerpt": "...",
    "quickAnswer": "...",
    "readTimeMinutes": 10,
    "keywords": ["..."],
    "sections": [
      { "heading": "...", "paragraphs": ["..."], "bullets": ["..."], "imageIndex": 1 }
    ],
    "internalLinks": [{ "label": "...", "href": "/..." }],
    "externalLinks": [{ "label": "BTK", "href": "https://www.btk.gov.tr", "external": true }],
    "faqs": [{ "question": "...", "answer": "..." }]
  },
  "imagePrompts": [
    { "filename": "01-cover.jpg", "prompt": "Detailed photorealistic 16:9 editorial photo, no text, no watermark, no logos...", "alt": "...", "caption": "..." }
  ],
  "videoShortTitle": "Kısa başlık (max 42 karakter)",
  "videoTitle": "...",
  "videoDescription": "...",
  "scenes": [
    { "speakerId": "${speakerList[0].id}", "imageIndex": 0, "motion": "zoom-in", "includeInShorts": true, "text": "Doğal Türkçe konuşma cümlesi (15-28 kelime)..." }
  ]
}
Kurallar:
- imagePrompts tam ${imageCount} adet olsun (index 0 kapak görseli olarak kullanılır).
- scenes 10 ile 14 adet olsun; includeInShorts=true olan 4 sahne toplamda ~50 saniyeyi geçmesin.`;
}

async function generateTextWithGemini(prompt) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json",
          maxOutputTokens: 16384,
        },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}: ${(await res.text()).slice(0, 220)}`);
  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error("Gemini empty response");
  return parseJsonLoose(raw);
}

async function generateTextWithGroq(prompt) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${groqKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    }),
  });
  if (!res.ok) throw new Error(`Groq HTTP ${res.status}: ${(await res.text()).slice(0, 220)}`);
  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) throw new Error("Groq empty response");
  return parseJsonLoose(raw);
}

async function generateTextWithPollinations(prompt) {
  const res = await fetch("https://text.pollinations.ai/openai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      jsonMode: true,
    }),
    signal: AbortSignal.timeout(90000),
  });
  if (!res.ok) throw new Error(`Pollinations Text HTTP ${res.status}`);
  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) throw new Error("Pollinations Text empty response");
  return parseJsonLoose(raw);
}

async function generateArticleAndStoryboard(item) {
  const speakerList = SPEAKER_PROFILES.slice(0, Math.max(1, Math.min(4, item.speakerCount || 3)));
  const imageCount = 7;
  const prompt = buildContentPrompt(item, speakerList, imageCount);

  const providers = [];
  if (geminiKey) providers.push(["Gemini Free Tier", () => generateTextWithGemini(prompt)]);
  if (groqKey) providers.push(["Groq Free Tier", () => generateTextWithGroq(prompt)]);
  providers.push(["Pollinations Free (0-key)", () => generateTextWithPollinations(prompt)]);

  let lastErr;
  for (const [label, fn] of providers) {
    try {
      console.log(`  [Text] Trying ${label}...`);
      const payload = await fn();
      console.log(`  [Text] OK via ${label}`);
      return { payload, speakerList };
    } catch (err) {
      lastErr = err;
      console.warn(`  [Text] ${label} failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  throw lastErr || new Error("All free text providers failed");
}

async function generateImageWithCloudflare(promptText) {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cfAccountId)}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: promptText, num_steps: 4 }),
      signal: AbortSignal.timeout(60000),
    }
  );
  if (!res.ok) throw new Error(`Cloudflare AI HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`);
  const data = await res.json();
  const b64 = data?.result?.image;
  if (!b64) throw new Error("Cloudflare AI returned no image");
  return Buffer.from(b64, "base64");
}

let lastPollinationsImageAt = 0;

async function generateImageWithPollinations(promptText, seed) {
  // Respect Pollinations free tier: 1 image / 45s per network (wait 50s safely)
  const elapsed = Date.now() - lastPollinationsImageAt;
  if (lastPollinationsImageAt > 0 && elapsed < 50000) {
    const waitMs = 50000 - elapsed;
    console.log(`    (Pollinations free limit pacing: waiting ${Math.ceil(waitMs / 1000)}s...)`);
    await sleep(waitMs);
  }

  const encoded = encodeURIComponent(`${promptText}, photorealistic editorial photography, no text, no watermark, no logos`);
  const url = `https://image.pollinations.ai/prompt/${encoded}?width=1280&height=720&nologo=true&seed=${seed}`;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.startsWith("image/")) {
      lastPollinationsImageAt = Date.now();
      return Buffer.from(await res.arrayBuffer());
    }
    const errText = await res.text().catch(() => "");
    if ((res.status === 402 || res.status === 429) && attempt === 1) {
      console.log(`    (Pollinations rate limit HTTP ${res.status}, retrying in 50s...)`);
      await sleep(50000);
      continue;
    }
    throw new Error(`Pollinations Image HTTP ${res.status}: ${errText.slice(0, 160)}`);
  }
  throw new Error("Pollinations Image exhausted retries");
}

function getLocalFallbackImage(idx, outPath) {
  const srcRel = FALLBACK_LOCAL_IMAGES[idx % FALLBACK_LOCAL_IMAGES.length];
  const srcAbs = path.join(rootDir, srcRel);
  const res = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      srcAbs,
      "-vf",
      "scale=1344:756:force_original_aspect_ratio=increase,crop=1344:756",
      "-frames:v",
      "1",
      "-q:v",
      "2",
      outPath,
    ],
    { encoding: "utf8", windowsHide: true }
  );
  if (res.status !== 0) {
    fs.copyFileSync(srcAbs, outPath);
  }
}

async function main() {
  const { payload, speakerList } = await generateArticleAndStoryboard(nextItem);
  const slug = nextItem.slug;
  const origDir = path.join(rootDir, "data", "blog-automation", "originals", slug);
  const publicImgDir = path.join(rootDir, "public", "images", "blog", slug);
  fs.mkdirSync(origDir, { recursive: true });
  fs.mkdirSync(publicImgDir, { recursive: true });

  // 1) Generate all images via FREE providers + backup clean originals
  const imagePrompts = Array.isArray(payload.imagePrompts) && payload.imagePrompts.length > 0
    ? payload.imagePrompts
    : [{ filename: "01-cover.jpg", prompt: nextItem.title, alt: nextItem.title, caption: nextItem.title }];

  const imageRecords = [];
  for (let i = 0; i < imagePrompts.length; i++) {
    const imgSpec = imagePrompts[i];
    const safeName = `${String(i + 1).padStart(2, "0")}-${path.basename(imgSpec.filename || `img-${i + 1}.jpg`).replace(/[^a-zA-Z0-9._-]/g, "-")}`;
    const finalName = safeName.endsWith(".jpg") || safeName.endsWith(".png") ? safeName : `${safeName}.jpg`;
    const origOut = path.join(origDir, finalName);
    const pubOut = path.join(publicImgDir, finalName);

    console.log(`  [Image ${i + 1}/${imagePrompts.length}] ${finalName}`);
    let buf = null;
    if (cfAccountId && cfToken) {
      try {
        buf = await generateImageWithCloudflare(imgSpec.prompt);
      } catch (err) {
        console.warn(`    Cloudflare AI failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    if (!buf) {
      try {
        buf = await generateImageWithPollinations(imgSpec.prompt, nextItem.id * 100 + i);
      } catch (err) {
        console.warn(`    Pollinations failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    if (buf) {
      fs.writeFileSync(origOut, buf);
      fs.writeFileSync(pubOut, buf);
    } else {
      console.warn(`    Using local high-res fallback photo for ${finalName}`);
      getLocalFallbackImage(i, origOut);
      fs.copyFileSync(origOut, pubOut);
    }

    imageRecords.push({
      relPublic: `/images/blog/${slug}/${finalName}`,
      relFs: `public/images/blog/${slug}/${finalName}`,
      alt: imgSpec.alt || nextItem.title,
      caption: imgSpec.caption || nextItem.title,
    });
  }

  // 2) Stamp approved pure-white transparent LifeGO mobil logo on every image
  runNode("scripts/blog-automation/stamp-logo.mjs", ["--dir", publicImgDir], "Logo stamping");

  // 3) Build storyboard & render 16:9 + 9:16 videos with animated pure-white transparent logo
  const storyboardPath = path.join(rootDir, "data", "blog-automation", "storyboards", `${slug}.json`);
  fs.mkdirSync(path.dirname(storyboardPath), { recursive: true });
  const storyboard = {
    slug,
    title: payload.videoTitle || nextItem.title,
    shortTitle: payload.videoShortTitle || nextItem.title.split(":")[0].slice(0, 42),
    imagePool: imageRecords.map((r) => r.relFs),
    speakers: speakerList,
    scenes: (payload.scenes || []).map((sc, idx) => ({
      speakerId: sc.speakerId || speakerList[idx % speakerList.length].id,
      image: (imageRecords[sc.imageIndex ?? (idx % imageRecords.length)] || imageRecords[0]).relFs,
      motion: sc.motion || ["zoom-in", "pan-right", "zoom-out", "pan-left"][idx % 4],
      includeInShorts: sc.includeInShorts !== false,
      text: sc.text,
    })),
  };
  fs.writeFileSync(storyboardPath, JSON.stringify(storyboard, null, 2), "utf8");
  runNode("scripts/blog-automation/build-video.mjs", ["--storyboard", storyboardPath], "Video rendering");

  const videoMetaPath = path.join(rootDir, "data", "blog-automation", "video-meta", `${slug}.json`);
  const videoMeta = JSON.parse(fs.readFileSync(videoMetaPath, "utf8"));

  // 4) Save Article JSON
  const cover = imageRecords[0];
  const sections = (payload.article.sections || []).map((sec) => {
    const out = {
      heading: sec.heading,
      paragraphs: sec.paragraphs || [],
      ...(Array.isArray(sec.bullets) && sec.bullets.length > 0 ? { bullets: sec.bullets } : {}),
    };
    if (typeof sec.imageIndex === "number" && imageRecords[sec.imageIndex]) {
      const img = imageRecords[sec.imageIndex];
      out.image = { src: img.relPublic, alt: img.alt, caption: img.caption };
    }
    return out;
  });

  const postJson = {
    slug,
    title: payload.article.title || nextItem.title,
    metaTitle: payload.article.metaTitle || `${nextItem.title} | LifeGO mobil`,
    metaDescription: payload.article.metaDescription || payload.article.excerpt,
    excerpt: payload.article.excerpt,
    quickAnswer: payload.article.quickAnswer,
    category: nextItem.category,
    publishDate: nextItem.publishDate,
    publishAt: nextItem.publishAt,
    author: "LifeGO mobil Teknik ve İçerik Ekibi",
    readTimeMinutes: payload.article.readTimeMinutes || 10,
    keywords: payload.article.keywords || [nextItem.keyword, ...nextItem.secondaryKeywords],
    coverImage: { src: cover.relPublic, alt: cover.alt, caption: cover.caption },
    video: {
      src: videoMeta.masterPath,
      verticalSrc: videoMeta.shortsPath,
      poster: cover.relPublic,
      title: payload.videoTitle || nextItem.title,
      description: payload.videoDescription || payload.article.excerpt,
      durationSeconds: Math.round(videoMeta.masterDurationSeconds),
      speakers: videoMeta.speakers,
    },
    sections,
    internalLinks: payload.article.internalLinks || [
      { label: "Ürünler ve Paketler", href: "/urunler" },
      { label: "Fiyat Hesaplama Aracı", href: "/fiyat-hesapla" },
    ],
    externalLinks: payload.article.externalLinks || [
      { label: "BTK", href: "https://www.btk.gov.tr", external: true },
    ],
    faqs: payload.article.faqs || [],
  };

  const postPath = path.join(rootDir, "data", "blog-posts", `${slug}.json`);
  fs.mkdirSync(path.dirname(postPath), { recursive: true });
  fs.writeFileSync(postPath, JSON.stringify(postJson, null, 2), "utf8");
  console.log(`[Article Saved] -> ${postPath}`);

  // 5) Social kit & publish
  runNode("scripts/blog-automation/publish-social.mjs", ["--slug", slug], "Social publishing");

  // 6) Instant indexing
  runNode(
    "scripts/notify-instant-indexing.mjs",
    [`https://lifegomobil.com/blog/${slug}`],
    "Instant indexing"
  );

  // 7) Mark published in queue
  nextItem.status = "published";
  nextItem.publishedAt = new Date().toISOString();
  fs.writeFileSync(planPath, JSON.stringify(plan, null, 2), "utf8");
  console.log(`[Slot Complete] #${nextItem.id} marked published.`);
}

main().catch((err) => {
  console.error("[ERROR]", err);
  process.exit(1);
});
