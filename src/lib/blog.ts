import fs from "node:fs";
import path from "node:path";
import { BLOG_POSTS_PART1 } from "@/data/blog-posts-part1";
import { BLOG_POSTS_PART2 } from "@/data/blog-posts-part2";
import { BLOG_POSTS_PART3 } from "@/data/blog-posts-part3";
import { BLOG_POSTS_PART4 } from "@/data/blog-posts-part4";

export interface BlogImage {
  src: string;
  alt: string;
  caption: string;
}

export interface BlogVideo {
  src: string;           // e.g. "/videos/blog/<slug>.mp4" (16:9)
  verticalSrc?: string;  // e.g. "/videos/blog/<slug>-shorts.mp4" (9:16)
  poster: string;        // e.g. cover image path
  title: string;
  description: string;
  durationSeconds: number;
  speakers: string[];
  youtubeUrl?: string;
  transcript?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: BlogImage;
}

export interface BlogLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  category: string;
  publishDate: string; // YYYY-MM-DD (Europe/Istanbul)
  publishAt?: string;  // Full ISO datetime e.g. "2026-12-28T08:00:00+03:00"
  author: string;
  readTimeMinutes: number;
  keywords: string[];
  coverImage: BlogImage;
  video?: BlogVideo;
  sections: BlogSection[];
  internalLinks: BlogLink[];
  externalLinks: BlogLink[];
  faqs: { question: string; answer: string }[];
}

const STATIC_BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_PART1,
  ...BLOG_POSTS_PART2,
  ...BLOG_POSTS_PART3,
  ...BLOG_POSTS_PART4,
];

function loadJsonBlogPosts(): BlogPost[] {
  try {
    const dir = path.join(process.cwd(), "data", "blog-posts");
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
    const posts: BlogPost[] = [];
    for (const file of files) {
      try {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        const parsed = JSON.parse(raw) as BlogPost;
        if (parsed && typeof parsed.slug === "string" && typeof parsed.title === "string") {
          posts.push(parsed);
        }
      } catch {
        // Skip malformed individual JSON files without breaking the blog
      }
    }
    return posts;
  } catch {
    return [];
  }
}

export function getPostPublishTimestamp(post: BlogPost): number {
  const iso = post.publishAt ?? `${post.publishDate}T00:00:00+03:00`;
  const ts = Date.parse(iso);
  return Number.isNaN(ts) ? 0 : ts;
}

export function getPostPublishIso(post: BlogPost): string {
  return post.publishAt ?? `${post.publishDate}T00:00:00+03:00`;
}

export function getAllBlogPosts(): BlogPost[] {
  const bySlug = new Map<string, BlogPost>();
  for (const post of STATIC_BLOG_POSTS) {
    bySlug.set(post.slug, post);
  }
  for (const post of loadJsonBlogPosts()) {
    bySlug.set(post.slug, post);
  }
  return Array.from(bySlug.values()).sort(
    (a, b) => getPostPublishTimestamp(b) - getPostPublishTimestamp(a)
  );
}

export const ALL_BLOG_POSTS: BlogPost[] = getAllBlogPosts();

/**
 * Returns current date in YYYY-MM-DD format according to Europe/Istanbul timezone.
 */
export function getTodayIstanbulISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/**
 * Determines whether a post is automatically published as of now (TR timezone).
 * When publishAt is provided (and no explicit referenceDateISO override is passed),
 * compares exact timestamp so 8-hour scheduled slots (08:00 / 16:00 / 00:00) unlock accurately.
 */
export function isPostPublished(post: BlogPost, referenceDateISO?: string): boolean {
  if (!referenceDateISO && post.publishAt) {
    return getPostPublishTimestamp(post) <= Date.now();
  }
  const today = referenceDateISO ?? getTodayIstanbulISO();
  return post.publishDate <= today;
}

export function getPublishedPosts(referenceDateISO?: string): BlogPost[] {
  return getAllBlogPosts()
    .filter((p) => isPostPublished(p, referenceDateISO))
    .sort((a, b) => getPostPublishTimestamp(b) - getPostPublishTimestamp(a));
}

export function getScheduledPosts(referenceDateISO?: string): BlogPost[] {
  return getAllBlogPosts()
    .filter((p) => !isPostPublished(p, referenceDateISO))
    .sort((a, b) => getPostPublishTimestamp(a) - getPostPublishTimestamp(b));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug);
}

export function countPostImages(post: BlogPost): number {
  return 1 + post.sections.filter((s) => Boolean(s.image)).length;
}

export function formatTurkishDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatTurkishDateTime(post: BlogPost): string {
  if (!post.publishAt) {
    return formatTurkishDate(post.publishDate);
  }
  const dt = new Date(post.publishAt);
  if (Number.isNaN(dt.getTime())) {
    return formatTurkishDate(post.publishDate);
  }
  const datePart = new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(dt);
  const timePart = new Intl.DateTimeFormat("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Istanbul",
  }).format(dt);
  return `${datePart} • ${timePart}`;
}

export function estimateWordCount(post: BlogPost): number {
  const textParts = [
    post.title,
    post.excerpt,
    post.quickAnswer,
    ...post.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
    ]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return textParts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
