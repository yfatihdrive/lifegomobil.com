#!/usr/bin/env node
/**
 * LifeGO mobil — Multi-Platform Social Media & YouTube Publisher (v2)
 *
 * Publishes blog videos & links to:
 *   - YouTube Data API v3 (OAuth2 refresh + resumable upload for 16:9 Main & 9:16 #Shorts)
 *   - Instagram Reels (Meta Graph API v21.0 PULL_FROM_URL)
 *   - Facebook Page Video (Meta Graph API v21.0)
 *   - TikTok Content Posting API v2 (PULL_FROM_URL for 9:16)
 *   - X (Twitter), LinkedIn, Telegram, etc. via SOCIAL_WEBHOOK_URL (n8n / Make.com / Zapier)
 *
 * Usage:
 *   node scripts/blog-automation/publish-social.mjs --slug <slug> [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = "https://lifegomobil.com";
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const slugIdx = args.indexOf("--slug");
const slug = slugIdx >= 0 ? args[slugIdx + 1] : null;

if (!slug) {
  console.error("Usage: node scripts/blog-automation/publish-social.mjs --slug <slug> [--dry-run]");
  process.exit(1);
}

const rootDir = process.cwd();
const postPath = path.join(rootDir, "data", "blog-posts", `${slug}.json`);
if (!fs.existsSync(postPath)) {
  console.error(`Article JSON not found: ${postPath}`);
  process.exit(1);
}

const post = JSON.parse(fs.readFileSync(postPath, "utf8"));
const articleUrl = `${SITE_ORIGIN}/blog/${post.slug}`;
const video16Url = post.video ? `${SITE_ORIGIN}${post.video.src}` : null;
const video916Url = post.video?.verticalSrc ? `${SITE_ORIGIN}${post.video.verticalSrc}` : null;
const video16Local = post.video ? path.join(rootDir, "public", post.video.src) : null;
const video916Local = post.video?.verticalSrc ? path.join(rootDir, "public", post.video.verticalSrc) : null;
const coverUrl = `${SITE_ORIGIN}${post.coverImage.src}`;

const hashtagsBase = [
  "#LifeGOmobil",
  "#AraçTakipCihazı",
  "#GPSTakip",
  ...post.keywords
    .slice(0, 5)
    .map((k) => `#${k.replace(/\s+/g, "").replace(/[^a-zA-Z0-9ğüşıöçĞÜŞİÖÇ]/g, "")}`),
];
const uniqueHashtags = Array.from(new Set(hashtagsBase));

const socialKit = {
  slug: post.slug,
  generatedAt: new Date().toISOString(),
  mode: dryRun ? "dry-run" : "live",
  articleUrl,
  assets: {
    coverImage: coverUrl,
    video16x9: video16Url,
    video9x16: video916Url,
    durationSeconds: post.video?.durationSeconds ?? null,
    speakers: post.video?.speakers ?? [],
    logoWatermarked: true,
  },
  platforms: {
    youtubeMain: {
      configured: Boolean(
        process.env.YOUTUBE_CLIENT_ID &&
          process.env.YOUTUBE_CLIENT_SECRET &&
          process.env.YOUTUBE_REFRESH_TOKEN
      ),
      format: "16:9",
      title: `${post.title}`.slice(0, 100),
      description: [
        post.quickAnswer,
        "",
        `📖 Detaylı Rehber & Karşılaştırma Tablosu: ${articleUrl}`,
        "📞 Bilgi & Sipariş: 0 216 825 10 57",
        "💬 WhatsApp: https://wa.me/902168251087",
        "",
        post.video?.speakers?.length ? `🎙️ Konuşmacılar: ${post.video.speakers.join(", ")}` : "",
        "",
        uniqueHashtags.join(" "),
      ]
        .filter(Boolean)
        .join("\n"),
      tags: Array.from(new Set([...post.keywords, "lifego mobil", "araç takip", "gps takip cihazı"])).slice(0, 15),
      categoryId: "2",
      privacyStatus: "public",
      defaultLanguage: "tr",
    },
    youtubeShorts: {
      configured: Boolean(
        process.env.YOUTUBE_CLIENT_ID &&
          process.env.YOUTUBE_CLIENT_SECRET &&
          process.env.YOUTUBE_REFRESH_TOKEN
      ),
      format: "9:16",
      title: `${post.title.split(":")[0]} #Shorts`.slice(0, 100),
      description: `${post.excerpt}\n\nTam rehber: ${articleUrl}\n#Shorts ${uniqueHashtags.slice(0, 6).join(" ")}`,
      privacyStatus: "public",
    },
    instagramReels: {
      configured: Boolean(process.env.META_ACCESS_TOKEN && process.env.INSTAGRAM_BUSINESS_ID),
      format: "9:16",
      caption: [
        post.title,
        "",
        post.quickAnswer,
        "",
        `🔗 Detaylı rehber: ${articleUrl}`,
        "",
        uniqueHashtags.slice(0, 10).join(" "),
      ].join("\n"),
    },
    facebookPage: {
      configured: Boolean(process.env.META_ACCESS_TOKEN && process.env.FACEBOOK_PAGE_ID),
      format: "16:9",
      message: `${post.title}\n\n${post.quickAnswer}\n\nDetaylı inceleme ve 2026 fiyatları:\n${articleUrl}\n\n${uniqueHashtags.slice(0, 6).join(" ")}`,
    },
    tiktok: {
      configured: Boolean(process.env.TIKTOK_ACCESS_TOKEN),
      format: "9:16",
      caption: `${post.title.split(":")[0]} — Bilmeniz gerekenler! Detaylar: lifegomobil.com ${uniqueHashtags.slice(0, 6).join(" ")}`.slice(0, 300),
    },
    xTwitter: {
      configured: Boolean(process.env.SOCIAL_WEBHOOK_URL),
      text: `${post.title.split(":")[0]}\n\n${post.excerpt.slice(0, 130)}...\n\nRehber: ${articleUrl}\n${uniqueHashtags.slice(0, 3).join(" ")}`.slice(0, 280),
    },
    linkedin: {
      configured: Boolean(process.env.SOCIAL_WEBHOOK_URL),
      text: `${post.title}\n\n${post.quickAnswer}\n\nTürkiye geneli 81 ilde yetkili montaj ve BTK kayıtlı 4G LTE çözümlerimizle detaylı rehberimizi inceleyin:\n${articleUrl}\n\n${uniqueHashtags.slice(0, 5).join(" ")}`,
    },
  },
};

const kitDir = path.join(rootDir, "data", "blog-automation", "social-kits");
fs.mkdirSync(kitDir, { recursive: true });
const kitPath = path.join(kitDir, `${slug}.json`);
fs.writeFileSync(kitPath, JSON.stringify(socialKit, null, 2), "utf8");
console.log(`[Social Kit] Saved -> ${kitPath}`);

async function getYouTubeAccessToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.YOUTUBE_CLIENT_ID,
      client_secret: process.env.YOUTUBE_CLIENT_SECRET,
      refresh_token: process.env.YOUTUBE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) throw new Error(`YouTube OAuth failed: HTTP ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.access_token;
}

async function uploadToYouTube(accessToken, localFile, meta) {
  if (!localFile || !fs.existsSync(localFile)) {
    return { skipped: true, reason: `Local file missing: ${localFile}` };
  }
  const stat = fs.statSync(localFile);
  const initRes = await fetch(
    "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": String(stat.size),
        "X-Upload-Content-Type": "video/mp4",
      },
      body: JSON.stringify({
        snippet: {
          title: meta.title,
          description: meta.description,
          tags: meta.tags || ["LifeGO mobil", "araç takip", "gps takip"],
          categoryId: meta.categoryId || "2",
          defaultLanguage: "tr",
        },
        status: {
          privacyStatus: meta.privacyStatus || "public",
          selfDeclaredMadeForKids: false,
        },
      }),
    }
  );
  if (!initRes.ok) {
    throw new Error(`YouTube init failed: HTTP ${initRes.status} ${await initRes.text()}`);
  }
  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) throw new Error("YouTube resumable upload URL missing");

  const videoBuffer = fs.readFileSync(localFile);
  const putRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "video/mp4",
      "Content-Length": String(videoBuffer.length),
    },
    body: videoBuffer,
  });
  if (!putRes.ok) {
    throw new Error(`YouTube upload failed: HTTP ${putRes.status} ${await putRes.text()}`);
  }
  const uploaded = await putRes.json();
  return { ok: true, videoId: uploaded.id, url: `https://youtube.com/watch?v=${uploaded.id}` };
}

async function publishInstagramReel(videoUrl, caption) {
  const igId = process.env.INSTAGRAM_BUSINESS_ID;
  const token = process.env.META_ACCESS_TOKEN;
  const createRes = await fetch(`https://graph.facebook.com/v21.0/${igId}/media`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      media_type: "REELS",
      video_url: videoUrl,
      caption,
      share_to_feed: true,
      access_token: token,
    }),
  });
  if (!createRes.ok) throw new Error(`IG container failed: HTTP ${createRes.status} ${await createRes.text()}`);
  const { id: creationId } = await createRes.json();

  // Wait briefly for Meta ingestion before publishing
  for (let attempt = 0; attempt < 6; attempt++) {
    await new Promise((r) => setTimeout(r, 5000));
    const statusRes = await fetch(
      `https://graph.facebook.com/v21.0/${creationId}?fields=status_code&access_token=${encodeURIComponent(token)}`
    );
    const statusData = await statusRes.json();
    if (statusData.status_code === "FINISHED") break;
    if (statusData.status_code === "ERROR") throw new Error("IG Reel processing returned ERROR");
  }

  const pubRes = await fetch(`https://graph.facebook.com/v21.0/${igId}/media_publish`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ creation_id: creationId, access_token: token }),
  });
  if (!pubRes.ok) throw new Error(`IG publish failed: HTTP ${pubRes.status} ${await pubRes.text()}`);
  const pubData = await pubRes.json();
  return { ok: true, id: pubData.id };
}

async function publishFacebookVideo(videoUrl, description, title) {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const token = process.env.META_ACCESS_TOKEN;
  const res = await fetch(`https://graph.facebook.com/v21.0/${pageId}/videos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      file_url: videoUrl,
      title,
      description,
      access_token: token,
    }),
  });
  if (!res.ok) throw new Error(`FB video failed: HTTP ${res.status} ${await res.text()}`);
  return { ok: true, ...(await res.json()) };
}

async function publishTikTok(videoUrl, caption) {
  const res = await fetch("https://open.tiktokapis.com/v2/post/publish/video/init/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.TIKTOK_ACCESS_TOKEN}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({
      post_info: {
        title: caption,
        privacy_level: "PUBLIC_TO_EVERYONE",
        disable_duet: false,
        disable_stitch: false,
        disable_comment: false,
      },
      source_info: {
        source: "PULL_FROM_URL",
        video_url: videoUrl,
      },
    }),
  });
  if (!res.ok) throw new Error(`TikTok init failed: HTTP ${res.status} ${await res.text()}`);
  return { ok: true, ...(await res.json()) };
}

async function publishLive() {
  const results = {};

  // 1) YouTube (16:9 Main + 9:16 Shorts)
  if (socialKit.platforms.youtubeMain.configured) {
    try {
      const token = await getYouTubeAccessToken();
      results.youtubeMain = await uploadToYouTube(token, video16Local, socialKit.platforms.youtubeMain);
      results.youtubeShorts = await uploadToYouTube(token, video916Local, socialKit.platforms.youtubeShorts);
      console.log("[YouTube] Uploaded main & Shorts");
    } catch (err) {
      results.youtube = { ok: false, error: err instanceof Error ? err.message : String(err) };
      console.error("[YouTube] Error:", results.youtube.error);
    }
  } else {
    results.youtube = { skipped: true, reason: "YOUTUBE_* credentials not configured" };
  }

  // 2) Instagram Reels
  if (socialKit.platforms.instagramReels.configured && video916Url) {
    try {
      results.instagramReels = await publishInstagramReel(video916Url, socialKit.platforms.instagramReels.caption);
      console.log("[Instagram Reels] Published");
    } catch (err) {
      results.instagramReels = { ok: false, error: err instanceof Error ? err.message : String(err) };
      console.error("[Instagram Reels] Error:", results.instagramReels.error);
    }
  } else {
    results.instagramReels = { skipped: true, reason: "META_* or video URL not configured" };
  }

  // 3) Facebook Page Video
  if (socialKit.platforms.facebookPage.configured && video16Url) {
    try {
      results.facebookPage = await publishFacebookVideo(
        video16Url,
        socialKit.platforms.facebookPage.message,
        socialKit.platforms.youtubeMain.title
      );
      console.log("[Facebook Page] Published");
    } catch (err) {
      results.facebookPage = { ok: false, error: err instanceof Error ? err.message : String(err) };
      console.error("[Facebook Page] Error:", results.facebookPage.error);
    }
  } else {
    results.facebookPage = { skipped: true, reason: "META_* / FACEBOOK_PAGE_ID not configured" };
  }

  // 4) TikTok
  if (socialKit.platforms.tiktok.configured && video916Url) {
    try {
      results.tiktok = await publishTikTok(video916Url, socialKit.platforms.tiktok.caption);
      console.log("[TikTok] Submitted");
    } catch (err) {
      results.tiktok = { ok: false, error: err instanceof Error ? err.message : String(err) };
      console.error("[TikTok] Error:", results.tiktok.error);
    }
  } else {
    results.tiktok = { skipped: true, reason: "TIKTOK_ACCESS_TOKEN not configured" };
  }

  // 5) Social Webhook Bridge (X, LinkedIn, Telegram, Pinterest via n8n/Make/Zapier)
  if (process.env.SOCIAL_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.SOCIAL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(socialKit),
      });
      results.webhook = { ok: res.ok, status: res.status };
      console.log(`[Social Webhook] HTTP ${res.status}`);
    } catch (err) {
      results.webhook = { ok: false, error: err instanceof Error ? err.message : String(err) };
      console.error("[Social Webhook] Error:", results.webhook.error);
    }
  } else {
    results.webhook = { skipped: true, reason: "SOCIAL_WEBHOOK_URL not configured" };
  }

  const logPath = path.join(rootDir, "data", "blog-automation", "social-publish-log.json");
  const prev = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, "utf8")) : [];
  prev.push({ slug, timestamp: new Date().toISOString(), results });
  fs.writeFileSync(logPath, JSON.stringify(prev.slice(-300), null, 2), "utf8");
  console.log("[Live Status]", JSON.stringify(results, null, 2));
}

if (dryRun) {
  console.log("[Dry-Run] Social kit saved. No external posts made.");
} else {
  publishLive().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
