import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Link2,
  Sparkles,
  CheckCircle2,
  Calculator,
  ShoppingBag,
  MapPin,
  PlayCircle,
  Users,
  Smartphone,
} from "lucide-react";
import {
  getBlogPostBySlug,
  getPublishedPosts,
  isPostPublished,
  formatTurkishDate,
  formatTurkishDateTime,
  getPostPublishIso,
  getPostPublishTimestamp,
  estimateWordCount,
} from "@/lib/blog";
import { SITE_CONFIG, getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import RichTextParagraph from "@/components/RichTextParagraph";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Makale Bulunamadı" };

  const live = isPostPublished(post);

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: live ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: getPostPublishIso(post),
      authors: [post.author],
      images: [{ url: post.coverImage.src, alt: post.coverImage.alt }],
    },
  };
}

export default async function BlogDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const live = isPostPublished(post);
  const isPreviewMode = !live && preview === "1";

  if (!live && !isPreviewMode) {
    return (
      <section className="py-24 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
            <Calendar className="w-4 h-4" />
            Planlı Yayın: {formatTurkishDate(post.publishDate)}
          </div>
          <h1 className="text-3xl font-extrabold text-[#0B2545]">{post.title}</h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Bu makale otomatik yayın takvimimiz kapsamında{" "}
            <strong>{formatTurkishDate(post.publishDate)}</strong> tarihinde yayına alınacaktır.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/blog"
              className="px-5 py-3 rounded-xl bg-[#0B2545] text-white text-sm font-bold"
            >
              Yayındaki Makalelere Dön
            </Link>
            <Link
              href={`/blog/${post.slug}?preview=1`}
              className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-[#0B2545] text-sm font-bold"
            >
              Editör Önizlemesi
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const wordCount = estimateWordCount(post);
  const usedHrefs = new Set<string>();
  const postKeywordsLower = new Set(post.keywords.map((k) => k.toLocaleLowerCase("tr-TR")));
  const relatedPosts = getPublishedPosts()
    .filter((p) => p.slug !== post.slug)
    .map((candidate) => {
      const categoryScore = candidate.category === post.category ? 3 : 0;
      const keywordOverlap = candidate.keywords.filter((k) =>
        postKeywordsLower.has(k.toLocaleLowerCase("tr-TR"))
      ).length;
      return { post: candidate, score: categoryScore + keywordOverlap };
    })
    .sort((a, b) =>
      b.score !== a.score
        ? b.score - a.score
        : getPostPublishTimestamp(b.post) - getPostPublishTimestamp(a.post)
    )
    .slice(0, 3)
    .map((item) => item.post);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: [
      `${SITE_CONFIG.domain}${post.coverImage.src}`,
      ...post.sections
        .filter((s) => s.image)
        .map((s) => `${SITE_CONFIG.domain}${s.image!.src}`),
    ],
    datePublished: getPostPublishIso(post),
    dateModified: getPostPublishIso(post),
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: { "@type": "ImageObject", url: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}` },
    },
    wordCount,
    inLanguage: "tr-TR",
    keywords: post.keywords.join(", "),
    mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${post.slug}`,
  };

  const videoJsonLd = post.video
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: post.video.title,
        description: post.video.description,
        thumbnailUrl: [
          post.video.poster.startsWith("http")
            ? post.video.poster
            : `${SITE_CONFIG.domain}${post.video.poster}`,
        ],
        uploadDate: getPostPublishIso(post),
        duration: `PT${Math.max(1, Math.round(post.video.durationSeconds))}S`,
        contentUrl: post.video.src.startsWith("http")
          ? post.video.src
          : `${SITE_CONFIG.domain}${post.video.src}`,
        embedUrl: post.video.youtubeUrl ?? `${SITE_CONFIG.domain}/blog/${post.slug}#video`,
        inLanguage: "tr-TR",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          logo: { "@type": "ImageObject", url: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}` },
        },
      }
    : null;

  return (
    <>
      <JsonLd data={articleJsonLd} />
      {videoJsonLd && <JsonLd data={videoJsonLd} />}
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Ana Sayfa", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ])}
      />
      {post.faqs.length > 0 && <JsonLd data={getFaqJsonLd(post.faqs)} />}

      {isPreviewMode && (
        <div className="bg-amber-500 text-[#061529] text-center py-2.5 px-4 text-xs font-extrabold">
          ÖNİZLEME MODU — Bu makale {formatTurkishDate(post.publishDate)} tarihinde otomatik olarak
          yayınlanacaktır.
        </div>
      )}

      <article className="bg-white">
        {/* Header */}
        <header className="bg-slate-50 border-b border-slate-200 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0B2545]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Blog&apos;a Dön
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="px-3 py-1 rounded-full bg-[#0B2545] text-white font-bold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#F7941D]" />
                {formatTurkishDateTime(post)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#00B4D8]" />
                {post.readTimeMinutes} dk okuma (~{wordCount} kelime)
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B2545] leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
          </div>
        </header>

        {/* Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          {/* Image 1: Cover */}
          <figure className="space-y-2.5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={960}
                height={540}
                priority
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="text-xs text-slate-500 text-center">
              {post.coverImage.caption}
            </figcaption>
          </figure>

          {/* GEO Quick Answer Box */}
          <div className="p-6 rounded-3xl bg-sky-50/80 border border-sky-200 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00B4D8]">
              <Sparkles className="w-4 h-4 text-[#F7941D]" />
              Hızlı Yanıt &amp; Özet
            </div>
            <p className="text-sm sm:text-base text-[#0B2545] leading-relaxed font-medium">
              {post.quickAnswer}
            </p>
          </div>

          {/* Multi-Speaker Video Block */}
          {post.video && (
            <section
              id="video"
              className="rounded-3xl overflow-hidden border border-slate-800 bg-[#071930] text-white shadow-xl"
            >
              <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F7941D]">
                    <PlayCircle className="w-4 h-4" />
                    Konulu Video Sohbet • {Math.floor(post.video.durationSeconds / 60)}:
                    {String(Math.round(post.video.durationSeconds % 60)).padStart(2, "0")}
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                    {post.video.title}
                  </h2>
                </div>
                {post.video.verticalSrc && (
                  <a
                    href={post.video.verticalSrc}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white shrink-0 transition"
                  >
                    <Smartphone className="w-4 h-4 text-[#00B4D8]" />
                    9:16 Reels / Shorts İndir
                  </a>
                )}
              </div>

              <div className="p-3 sm:p-4 bg-slate-950">
                <video
                  controls
                  preload="metadata"
                  poster={post.video.poster}
                  className="w-full rounded-2xl aspect-video bg-black"
                >
                  <source src={post.video.src} type="video/mp4" />
                  Tarayıcınız HTML5 video oynatmayı desteklemiyor.
                </video>
              </div>

              <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0B2545]/60">
                <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
                  {post.video.description}
                </p>
                {post.video.speakers.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 mr-1">
                      <Users className="w-3.5 h-3.5" /> Konuşmacılar:
                    </span>
                    {post.video.speakers.map((speaker) => (
                      <span
                        key={speaker}
                        className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold text-white"
                      >
                        {speaker}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Sections with Inline Images (Images 2 & 3) */}
          <div className="space-y-10">
            {post.sections.map((sec, secIdx) => (
              <div key={sec.heading} className="space-y-10">
                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <RichTextParagraph
                      key={idx}
                      text={p}
                      currentPath={`/blog/${post.slug}`}
                      usedHrefs={usedHrefs}
                    />
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 bg-slate-50 rounded-2xl p-5 border border-slate-200">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#00B4D8] mt-0.5 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sec.image && (
                    <figure className="pt-2 space-y-2">
                      <div className="rounded-3xl overflow-hidden border border-slate-200 bg-slate-50">
                        <Image
                          src={sec.image.src}
                          alt={sec.image.alt}
                          width={960}
                          height={540}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                      <figcaption className="text-xs text-slate-500 text-center">
                        {sec.image.caption}
                      </figcaption>
                    </figure>
                  )}
                </section>

                {secIdx === 1 && post.sections.length > 2 && (
                  <div className="rounded-3xl lifego-navy-hero text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                    <div className="space-y-1.5 max-w-xl">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7941D]">
                        Hızlı Maliyet &amp; Cihaz Seçimi
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold">
                        Filonuz veya Aracınız İçin Tasarruf ve Paket Tutarı Hesaplayın
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Araç sayınızı seçerek aylık yakıt tasarrufu ve 12 ay M2M dahil paket fiyatlarını saniyeler içinde görün.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 shrink-0">
                      <Link
                        href="/fiyat-hesapla"
                        className="px-4 py-2.5 rounded-xl lifego-gradient-bg text-white text-xs font-extrabold inline-flex items-center gap-1.5 hover:opacity-95 transition"
                      >
                        <Calculator className="w-4 h-4" />
                        Filo &amp; Yakıt Tasarrufu Hesapla
                      </Link>
                      <Link
                        href="/magaza"
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Cihazları İncele
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Internal & External Links Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                <Link2 className="w-4 h-4 text-[#00B4D8]" /> İlgili LifeGO Sayfaları
              </div>
              <ul className="space-y-2 text-sm">
                {post.internalLinks.map((lnk) => (
                  <li key={lnk.href}>
                    <Link
                      href={lnk.href}
                      className="font-semibold text-[#00B4D8] hover:text-[#0B2545] underline underline-offset-4"
                    >
                      {lnk.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                <ExternalLink className="w-4 h-4 text-[#F7941D]" /> Resmi Kaynaklar &amp; Referanslar
              </div>
              <ul className="space-y-2 text-sm">
                {post.externalLinks.map((lnk) => (
                  <li key={lnk.href}>
                    <a
                      href={lnk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-700 hover:text-[#00B4D8] inline-flex items-center gap-1.5"
                    >
                      {lnk.label}
                      <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQ */}
          {post.faqs.length > 0 && (
            <div className="space-y-4 pt-4">
              <h2 className="text-2xl font-extrabold text-[#0B2545]">Sıkça Sorulan Sorular</h2>
              {post.faqs.map((faq) => (
                <div key={faq.question} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-bold text-sm text-[#0B2545]">{faq.question}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          )}

          {/* Keywords tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {post.keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
              >
                #{kw}
              </span>
            ))}
          </div>

          {/* 81 İl Yetkili Montaj Ağı Strip */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
              <MapPin className="w-4 h-4 text-[#F7941D]" />
              81 İl Yetkili Montaj Ağı
            </div>
            <p className="text-xs text-slate-600">
              Yerinde montaj ve teknik destek için şehrinize özel araç takip sayfamızı inceleyin:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "İstanbul", href: "/iller/istanbul" },
                { label: "Ankara", href: "/iller/ankara" },
                { label: "İzmir", href: "/iller/izmir" },
                { label: "Bursa", href: "/iller/bursa" },
                { label: "Antalya", href: "/iller/antalya" },
                { label: "Kocaeli", href: "/iller/kocaeli" },
                { label: "Tüm İller", href: "/iller" },
              ].map((cityLink) => (
                <Link
                  key={cityLink.href}
                  href={cityLink.href}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    cityLink.href === "/iller"
                      ? "bg-[#0B2545] text-white hover:bg-[#00B4D8]"
                      : "bg-white border border-slate-200 text-[#0B2545] hover:border-[#00B4D8] hover:text-[#00B4D8]"
                  }`}
                >
                  {cityLink.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Quote Form */}
          <div className="pt-4">
            <QuoteForm />
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="pt-8 border-t border-slate-200 space-y-5">
              <h2 className="text-xl font-extrabold text-[#0B2545]">Diğer Rehber Makaleler</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/blog/${rp.slug}`}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-[#00B4D8] transition space-y-2"
                  >
                    <div className="text-xs font-bold text-[#00B4D8]">{rp.category}</div>
                    <div className="font-bold text-sm text-[#0B2545] line-clamp-2">{rp.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
