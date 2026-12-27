import { PRODUCTS, getProductBySlug } from "@/data/products";
import { SECTORS, getSectorBySlug } from "@/data/sectors";
import { getPublishedPosts, formatTurkishDate } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-dynamic";

function mdResponse(content: string, status = 200) {
  return new Response(content, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  if (slug === "home") {
    const md = [
      `# ${SITE_CONFIG.name} (${SITE_CONFIG.alternateNames[0]})`,
      ``,
      `> ${SITE_CONFIG.tagline}`,
      ``,
      SITE_CONFIG.description,
      ``,
      `- Web: ${SITE_CONFIG.domain}`,
      `- Telefon: ${SITE_CONFIG.phoneDisplay}`,
      `- WhatsApp: ${SITE_CONFIG.whatsappDisplay}`,
      `- E-posta: ${SITE_CONFIG.email}`,
      `- Adres: ${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.postalCode} ${SITE_CONFIG.address.city} / Türkiye`,
      `- Tam LLM Bilgi Tabanı: ${SITE_CONFIG.domain}/llms-full.txt`,
      `- Ürün Kataloğu (Markdown): ${SITE_CONFIG.domain}/api/md/urunler`,
      `- Sektörel Çözümler (Markdown): ${SITE_CONFIG.domain}/api/md/sektorler`,
    ].join("\n");
    return mdResponse(md);
  }

  if (slug === "urunler") {
    const rows = PRODUCTS.map(
      (p) =>
        `| ${p.code} | ${p.categoryLabel} | ${p.priceLabel} | ${p.summary} | ${SITE_CONFIG.domain}/urunler/${p.slug} |`
    );
    const md = [
      `# ${SITE_CONFIG.name} — Tüm Araç Takip Cihazları (${PRODUCTS.length} Model)`,
      ``,
      `| Model | Kategori | Fiyat | Özet | Link |`,
      `|---|---|---|---|---|`,
      ...rows,
    ].join("\n");
    return mdResponse(md);
  }

  if (slug === "sektorler") {
    const sections = SECTORS.map(
      (s) =>
        `## ${s.title}\n- KPI: **${s.kpiStat}** ${s.kpiLabel}\n- Özet: ${s.summary}\n- URL: ${SITE_CONFIG.domain}/cozumler/${s.slug}`
    );
    const md = [`# ${SITE_CONFIG.name} — Sektörel Çözümler`, ``, ...sections].join("\n\n");
    return mdResponse(md);
  }

  const product = getProductBySlug(slug);
  if (product) {
    const md = [
      `# ${product.name}`,
      ``,
      `- **Model Kodu:** ${product.code}`,
      `- **Kategori:** ${product.categoryLabel}`,
      `- **Fiyat:** ${product.priceLabel} (12 ay M2M data + yazılım dahil)`,
      `- **URL:** ${SITE_CONFIG.domain}/urunler/${product.slug}`,
      ``,
      `## Özet`,
      product.summary,
      ``,
      `## Detaylı Açıklama`,
      product.description,
      ``,
      `## Öne Çıkan Özellikler`,
      ...product.highlights.map((h) => `- ${h}`),
      ``,
      `## Teknik Özellikler`,
      `| Özellik | Değer |`,
      `|---|---|`,
      ...product.specs.map((s) => `| ${s.label} | ${s.value} |`),
      ``,
      `## Kimler İçin İdeal?`,
      ...product.idealFor.map((i) => `- ${i}`),
      ...(product.faqs.length > 0
        ? [
            ``,
            `## Sıkça Sorulan Sorular`,
            ...product.faqs.flatMap((f) => [`### ${f.question}`, f.answer, ``]),
          ]
        : []),
    ].join("\n");
    return mdResponse(md);
  }

  const sector = getSectorBySlug(slug);
  if (sector) {
    const md = [
      `# ${sector.title}`,
      ``,
      `- **KPI:** ${sector.kpiStat} (${sector.kpiLabel})`,
      `- **URL:** ${SITE_CONFIG.domain}/cozumler/${sector.slug}`,
      ``,
      sector.summary,
      ``,
      `## Faydalar`,
      ...sector.benefits.map((b) => `- **${b.title}:** ${b.desc}`),
      ``,
      `## Önerilen Cihazlar`,
      ...sector.recommendedProducts.map((pSlug) => `- ${SITE_CONFIG.domain}/urunler/${pSlug}`),
      ...(sector.faqs.length > 0
        ? [
            ``,
            `## Sıkça Sorulan Sorular`,
            ...sector.faqs.flatMap((f) => [`### ${f.question}`, f.answer, ``]),
          ]
        : []),
    ].join("\n");
    return mdResponse(md);
  }

  const post = getPublishedPosts().find((p) => p.slug === slug);
  if (post) {
    const md = [
      `# ${post.title}`,
      ``,
      `- **Kategori:** ${post.category}`,
      `- **Yayın Tarihi:** ${formatTurkishDate(post.publishDate)} (${post.publishDate})`,
      `- **Yazar:** ${post.author}`,
      `- **URL:** ${SITE_CONFIG.domain}/blog/${post.slug}`,
      ``,
      `## Kısa Cevap`,
      post.quickAnswer,
      ``,
      ...post.sections.flatMap((s) => [
        `## ${s.heading}`,
        ...s.paragraphs.flatMap((p) => [p, ``]),
        ...(s.bullets ? [...s.bullets.map((b) => `- ${b}`), ``] : []),
      ]),
      ...(post.faqs.length > 0
        ? [
            `## Sıkça Sorulan Sorular`,
            ...post.faqs.flatMap((f) => [`### ${f.question}`, f.answer, ``]),
          ]
        : []),
    ].join("\n");
    return mdResponse(md);
  }

  return mdResponse("# 404 Not Found\n\nAranan Markdown içeriği bulunamadı.\n", 404);
}
