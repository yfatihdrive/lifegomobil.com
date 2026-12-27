import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { PRODUCTS } from "@/data/products";
import { getDiscountTier } from "@/data/pricing";
import { SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-dynamic";

interface IncomingOrderItem {
  slug?: unknown;
  quantity?: unknown;
}

interface OrderPayload {
  customerType?: unknown;
  companyName?: unknown;
  taxOffice?: unknown;
  taxNumber?: unknown;
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  city?: unknown;
  district?: unknown;
  address?: unknown;
  mountingPreference?: unknown;
  paymentMethod?: unknown;
  notes?: unknown;
  items?: unknown;
}

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

export async function POST(req: Request) {
  let body: OrderPayload;
  try {
    body = (await req.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz sipariş verisi." }, { status: 400 });
  }

  const fullName = clean(body.fullName, 120);
  const phone = clean(body.phone, 32);
  const email = clean(body.email, 120);
  const city = clean(body.city, 60);
  const district = clean(body.district, 60);
  const address = clean(body.address, 400);
  const customerType = body.customerType === "kurumsal" ? "kurumsal" : "bireysel";
  const companyName = clean(body.companyName, 150);
  const taxOffice = clean(body.taxOffice, 80);
  const taxNumber = clean(body.taxNumber, 20);
  const mountingPreference = clean(body.mountingPreference, 60) || "Kendim Takacağım";
  const paymentMethod =
    body.paymentMethod === "havale" || body.paymentMethod === "kapida" || body.paymentMethod === "kart"
      ? body.paymentMethod
      : "havale";
  const notes = clean(body.notes, 500);

  if (fullName.length < 2) {
    return NextResponse.json({ ok: false, error: "Lütfen ad ve soyadınızı girin." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ ok: false, error: "Lütfen geçerli bir telefon numarası girin." }, { status: 400 });
  }
  if (!city || address.length < 5) {
    return NextResponse.json({ ok: false, error: "Lütfen teslimat il ve açık adres bilgilerini girin." }, { status: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ ok: false, error: "Sepetiniz boş." }, { status: 400 });
  }

  // Server-side catalog verification (never trust client-supplied prices!)
  const verifiedItems: {
    slug: string;
    code: string;
    name: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }[] = [];

  for (const rawItem of body.items as IncomingOrderItem[]) {
    const slug = clean(rawItem?.slug, 120);
    const qtyNum = Number(rawItem?.quantity);
    if (!slug || !Number.isFinite(qtyNum) || qtyNum <= 0) continue;
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product) continue;
    const quantity = Math.min(500, Math.max(1, Math.round(qtyNum)));
    verifiedItems.push({
      slug: product.slug,
      code: product.code,
      name: product.name,
      unitPrice: product.priceNumeric,
      quantity,
      lineTotal: product.priceNumeric * quantity,
    });
  }

  if (verifiedItems.length === 0) {
    return NextResponse.json({ ok: false, error: "Geçerli ürün bulunamadı." }, { status: 400 });
  }

  const totalItems = verifiedItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = verifiedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const tier = getDiscountTier(totalItems);
  const fleetDiscountAmount = Math.round(subtotal * tier.discountRate);
  const afterFleet = subtotal - fleetDiscountAmount;
  const havaleDiscountAmount = paymentMethod === "havale" ? Math.round(afterFleet * 0.05) : 0;
  const grandTotal = Math.max(0, afterFleet - havaleDiscountAmount);

  const orderId = `LGS-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const targetEmail = process.env.QUOTE_TO_EMAIL || SITE_CONFIG.email;

  const orderRecord = {
    orderId,
    createdAt: new Date().toISOString(),
    targetEmail,
    status: "pending",
    customer: {
      customerType,
      fullName,
      phone,
      email,
      city,
      district,
      address,
      companyName,
      taxOffice,
      taxNumber,
    },
    mountingPreference,
    paymentMethod,
    notes,
    items: verifiedItems,
    summary: {
      totalItems,
      subtotal,
      fleetTierLabel: tier.discountLabel,
      fleetDiscountAmount,
      havaleDiscountAmount,
      shippingCost: 0,
      grandTotal,
      currency: "TRY",
    },
  };

  try {
    const dataDir = path.join(process.cwd(), "data");
    const ordersPath = path.join(dataDir, "orders.json");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const existing = fs.existsSync(ordersPath)
      ? JSON.parse(fs.readFileSync(ordersPath, "utf8"))
      : [];
    const next = Array.isArray(existing) ? existing : [];
    next.push(orderRecord);
    fs.writeFileSync(ordersPath, JSON.stringify(next.slice(-1000), null, 2), "utf8");
  } catch {
    // Safe on read-only serverless runtimes
  }

  const webhookUrl = process.env.ORDER_WEBHOOK_URL || process.env.QUOTE_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderRecord),
      });
    } catch {
      // Do not fail customer confirmation
    }
  }

  return NextResponse.json({
    ok: true,
    orderId,
    summary: orderRecord.summary,
    targetEmail,
  });
}
