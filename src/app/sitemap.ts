import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { PRODUCTS } from "@/data/products";
import { SECTORS } from "@/data/sectors";
import { CITIES } from "@/data/cities";
import { getPublishedPosts, getPostPublishIso } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/urunler",
    "/magaza",
    "/iller",
    "/arac-takip",
    "/kablolu-arac-takip-cihazi",
    "/kablosuz-arac-takip-cihazi",
    "/obd-arac-takip-cihazi",
    "/bireysel-arac-takip",
    "/motosiklet-takip",
    "/karavan-takip",
    "/yat-ve-tekne-takip",
    "/mobil-kamera-sistemleri",
    "/arac-takip-sistemi-fiyatlari",
    "/fiyat-hesapla",
    "/cozumler",
    "/platform",
    "/sistem-ozellikleri",
    "/u-etds-entegrasyonu",
    "/api-ve-entegrasyon",
    "/btk-ve-kvkk-dogrulama",
    "/yorumlar",
    "/sss",
    "/site-haritasi",
    "/blog",
    "/hakkimizda",
    "/referanslar",
    "/iletisim",
    "/kvkk",
    "/garanti-ve-iade",
    "/kullanim-kosullari",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/blog" ? ("daily" as const) : ("weekly" as const),
    priority:
      route === ""
        ? 1.0
        : [
              "/arac-takip",
              "/kablolu-arac-takip-cihazi",
              "/kablosuz-arac-takip-cihazi",
              "/obd-arac-takip-cihazi",
              "/bireysel-arac-takip",
              "/motosiklet-takip",
              "/yat-ve-tekne-takip",
              "/karavan-takip",
              "/arac-takip-sistemi-fiyatlari",
              "/fiyat-hesapla",
              "/urunler",
              "/magaza",
              "/iller",
              "/blog",
            ].includes(route)
          ? 0.9
          : 0.75,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${base}/urunler/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const sectorRoutes = SECTORS.map((s) => ({
    url: `${base}/cozumler/${s.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Automatically adds 1 new blog post per day starting 01.12.2026!
  // Fresh posts (last 7 days) get higher priority and daily crawl frequency.
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  const blogRoutes = getPublishedPosts().map((post) => {
    const postDate = new Date(getPostPublishIso(post));
    const isFresh = now.getTime() - postDate.getTime() <= sevenDaysMs;
    return {
      url: `${base}/blog/${post.slug}`,
      lastModified: postDate,
      changeFrequency: isFresh ? ("daily" as const) : ("monthly" as const),
      priority: isFresh ? 0.9 : 0.75,
    };
  });

  const cityRoutes = CITIES.map((c) => ({
    url: `${base}/iller/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes, ...sectorRoutes, ...cityRoutes, ...blogRoutes];
}
