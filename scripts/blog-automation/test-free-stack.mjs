#!/usr/bin/env node
/**
 * LifeGO mobil — Free AI Stack Connection Tester
 *
 * Reads .env.local (never prints secret values!) and verifies every provider:
 *   1) Gemini API Free Tier (text)
 *   2) Groq Free Tier (Llama 3.3 70B text)
 *   3) Pollinations Text (0-key fallback)
 *   4) Cloudflare Workers AI Free (FLUX.1-schnell image)
 *   5) Pollinations Image (0-key fallback note)
 *
 * Usage:
 *   node scripts/blog-automation/test-free-stack.mjs
 */

import fs from "node:fs";
import path from "node:path";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k] && v) process.env[k] = v;
  }
}

loadEnvLocal();

const geminiKey = process.env.GEMINI_API_KEY || "";
const groqKey = process.env.GROQ_API_KEY || "";
const cfAccountId = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const cfToken = process.env.CLOUDFLARE_API_TOKEN || "";

async function testGemini() {
  if (!geminiKey) return { status: "SKIP", detail: "GEMINI_API_KEY boş (.env.local içine ekleyin)" };
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: "Sadece OK yaz." }] }],
        generationConfig: { maxOutputTokens: 8 },
      }),
      signal: AbortSignal.timeout(20000),
    }
  );
  if (!res.ok) return { status: "FAIL", detail: `HTTP ${res.status}: ${(await res.text()).slice(0, 140)}` };
  const data = await res.json();
  const text = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
  return { status: "OK", detail: `Yanıt: "${text}"` };
}

async function testGroq() {
  if (!groqKey) return { status: "SKIP", detail: "GROQ_API_KEY boş (.env.local içine ekleyin)" };
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${groqKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: "Sadece OK yaz." }],
      max_tokens: 8,
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) return { status: "FAIL", detail: `HTTP ${res.status}: ${(await res.text()).slice(0, 140)}` };
  const data = await res.json();
  const text = (data?.choices?.[0]?.message?.content || "").trim();
  return { status: "OK", detail: `Yanıt: "${text}"` };
}

async function testPollinationsText() {
  const res = await fetch("https://text.pollinations.ai/Sadece%20OK%20yaz?model=openai", {
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) return { status: "FAIL", detail: `HTTP ${res.status}` };
  return { status: "OK", detail: `Yanıt: "${(await res.text()).trim().slice(0, 40)}"` };
}

async function testCloudflareImage() {
  if (!cfAccountId || !cfToken) {
    return { status: "SKIP", detail: "CLOUDFLARE_ACCOUNT_ID veya CLOUDFLARE_API_TOKEN boş" };
  }
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cfAccountId)}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${cfToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "minimalist blue dot on white background", num_steps: 2 }),
      signal: AbortSignal.timeout(45000),
    }
  );
  if (!res.ok) return { status: "FAIL", detail: `HTTP ${res.status}: ${(await res.text()).slice(0, 160)}` };
  const data = await res.json();
  const b64 = data?.result?.image || "";
  return b64.length > 100
    ? { status: "OK", detail: `FLUX görsel üretildi (${Math.round((b64.length * 0.75) / 1024)} KB)` }
    : { status: "FAIL", detail: "Boş görsel yanıtı" };
}

async function runCheck(name, fn) {
  try {
    const r = await fn();
    console.log(`[${r.status.padEnd(4)}] ${name} — ${r.detail}`);
  } catch (err) {
    console.log(`[FAIL] ${name} — ${err instanceof Error ? err.message : String(err)}`);
  }
}

async function main() {
  console.log("=== LifeGO mobil %100 Ücretsiz AI Bağlantı Testi ===\n");
  await runCheck("1. Gemini API Free (Metin)      ", testGemini);
  await runCheck("2. Groq Free Llama 3.3 70B      ", testGroq);
  await runCheck("3. Pollinations Text (0-key)    ", testPollinationsText);
  await runCheck("4. Cloudflare FLUX Free (Görsel)", testCloudflareImage);
  console.log("[INFO] 5. Pollinations Image (0-key)   — Hazır (45 sn/görsel ücretsiz limit, 50 sn aralıkla otomatik)");
  console.log("\nTüm değerler gizli tutulmuştur.");
}

main();
