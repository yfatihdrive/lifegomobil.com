import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-dynamic";

interface QuotePayload {
  name?: unknown;
  phone?: unknown;
  city?: unknown;
  vehicleCount?: unknown;
  serviceType?: unknown;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export async function POST(req: Request) {
  let body: QuotePayload;
  try {
    body = (await req.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Geçersiz istek gövdesi." },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 100);
  const phone = cleanText(body.phone, 32);
  const city = cleanText(body.city, 60) || "Belirtilmedi";
  const serviceType = cleanText(body.serviceType, 80) || "Bireysel Araç Takip";
  const rawCount = Number(body.vehicleCount);
  const vehicleCount = Number.isFinite(rawCount)
    ? Math.min(5000, Math.max(1, Math.round(rawCount)))
    : 1;

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Lütfen adınızı ve soyadınızı girin." },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Lütfen geçerli bir telefon numarası girin." },
      { status: 400 }
    );
  }

  const targetEmail = process.env.QUOTE_TO_EMAIL || SITE_CONFIG.email;
  const leadId = `LG-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const leadRecord = {
    leadId,
    name,
    phone,
    city,
    vehicleCount,
    serviceType,
    targetEmail,
    createdAt: new Date().toISOString(),
    source: "lifegomobil.com/quote-form",
  };

  // Safe local persistence (ignored silently on read-only serverless runtimes)
  try {
    const dataDir = path.join(process.cwd(), "data");
    const leadsFile = path.join(dataDir, "leads.json");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const existing = fs.existsSync(leadsFile)
      ? JSON.parse(fs.readFileSync(leadsFile, "utf8"))
      : [];
    const next = Array.isArray(existing) ? existing : [];
    next.push(leadRecord);
    fs.writeFileSync(leadsFile, JSON.stringify(next.slice(-1000), null, 2), "utf8");
  } catch {
    // Read-only filesystem (e.g. Vercel serverless) — webhook handles durable delivery
  }

  // Optional webhook forwarding (e.g. Make / Zapier / Google Sheets / Mailer API -> lifegomobilcom@gmail.com)
  const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      });
    } catch {
      // Do not block customer confirmation if external webhook is temporarily unavailable
    }
  }

  return NextResponse.json({
    ok: true,
    leadId,
    targetEmail,
  });
}
