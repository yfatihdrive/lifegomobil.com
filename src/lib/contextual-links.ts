export interface ContextualLinkRule {
  phrase: string;
  href: string;
}

/**
 * Curated money-page, calculator, compliance, and city-hub phrases.
 * Ordered longest-first so more specific phrases take priority over shorter ones.
 */
export const CONTEXTUAL_LINK_RULES: ContextualLinkRule[] = [
  { phrase: "kablosuz bataryalı araç takip cihazı", href: "/kablosuz-arac-takip-cihazi" },
  { phrase: "mıknatıslı bataryalı gps takip", href: "/kablosuz-arac-takip-cihazi" },
  { phrase: "mıknatıslı bataryalı gps", href: "/kablosuz-arac-takip-cihazi" },
  { phrase: "araç takip sistemi fiyatları", href: "/arac-takip-sistemi-fiyatlari" },
  { phrase: "kablolu araç takip cihazları", href: "/kablolu-arac-takip-cihazi" },
  { phrase: "kablolu araç takip cihazı", href: "/kablolu-arac-takip-cihazi" },
  { phrase: "kablosuz araç takip cihazı", href: "/kablosuz-arac-takip-cihazi" },
  { phrase: "bireysel araç takip cihazı", href: "/bireysel-arac-takip" },
  { phrase: "bireysel araç takip", href: "/bireysel-arac-takip" },
  { phrase: "obd araç takip cihazı", href: "/obd-arac-takip-cihazi" },
  { phrase: "obd tak-çalıştır", href: "/obd-arac-takip-cihazi" },
  { phrase: "motosiklet takip cihazı", href: "/motosiklet-takip" },
  { phrase: "tekne takip cihazı", href: "/yat-ve-tekne-takip" },
  { phrase: "yat ve tekne takip", href: "/yat-ve-tekne-takip" },
  { phrase: "karavan takip sistemi", href: "/karavan-takip" },
  { phrase: "karavan takip cihazı", href: "/karavan-takip" },
  { phrase: "araç kamera sistemleri", href: "/mobil-kamera-sistemleri" },
  { phrase: "4g ai araç kamerası", href: "/mobil-kamera-sistemleri" },
  { phrase: "ai araç kamerası", href: "/mobil-kamera-sistemleri" },
  { phrase: "u-etds entegrasyonu", href: "/u-etds-entegrasyonu" },
  { phrase: "u-etds uyumlu", href: "/u-etds-entegrasyonu" },
  { phrase: "btk imei kayıtlı", href: "/btk-ve-kvkk-dogrulama" },
  { phrase: "kvkk uyumlu", href: "/btk-ve-kvkk-dogrulama" },
  { phrase: "yakıt tasarrufu", href: "/fiyat-hesapla" },
  { phrase: "maliyet hesaplayıcı", href: "/fiyat-hesapla" },
  { phrase: "fiyat hesaplayıcı", href: "/fiyat-hesapla" },
  { phrase: "81 ilde yetkili montaj", href: "/iller" },
  { phrase: "yetkili montaj ağı", href: "/iller" },
  { phrase: "online mağaza", href: "/magaza" },
  { phrase: "kablolu gizli montaj", href: "/kablolu-arac-takip-cihazi" },
  { phrase: "motor blokaj", href: "/kablolu-arac-takip-cihazi" },
  { phrase: "istanbul", href: "/iller/istanbul" },
  { phrase: "ankara", href: "/iller/ankara" },
  { phrase: "izmir", href: "/iller/izmir" },
];

export type TextToken = string | { text: string; href: string };

const TURKISH_WORD_CHAR = /[a-zA-Z0-9çğıöşüÇĞİÖŞÜİı]/;

function isTurkishLower(text: string): string {
  return text.toLocaleLowerCase("tr-TR");
}

function isWordBoundary(text: string, start: number, end: number): boolean {
  const beforeOk = start === 0 || !TURKISH_WORD_CHAR.test(text[start - 1]);
  const afterOk = end >= text.length || !TURKISH_WORD_CHAR.test(text[end]);
  return beforeOk && afterOk;
}

/**
 * Pure, deterministic tokenizer that turns matched phrases into internal links.
 * Caps links per paragraph and total per article, avoids self-links and duplicate hrefs.
 */
export function tokenizeParagraphWithLinks(
  text: string,
  options: {
    currentPath: string;
    usedHrefs: Set<string>;
    maxLinksInParagraph?: number;
    maxTotalLinks?: number;
  }
): TextToken[] {
  const maxLinksInParagraph = options.maxLinksInParagraph ?? 2;
  const maxTotalLinks = options.maxTotalLinks ?? 5;

  if (!text || options.usedHrefs.size >= maxTotalLinks || maxLinksInParagraph <= 0) {
    return [text];
  }

  const lowerText = isTurkishLower(text);
  const candidates: Array<{ start: number; end: number; href: string; len: number }> = [];

  for (const rule of CONTEXTUAL_LINK_RULES) {
    if (rule.href === options.currentPath) continue;
    if (options.usedHrefs.has(rule.href)) continue;

    const lowerPhrase = isTurkishLower(rule.phrase);
    let searchFrom = 0;

    while (searchFrom < lowerText.length) {
      const idx = lowerText.indexOf(lowerPhrase, searchFrom);
      if (idx === -1) break;
      const end = idx + lowerPhrase.length;

      if (isWordBoundary(text, idx, end)) {
        candidates.push({ start: idx, end, href: rule.href, len: lowerPhrase.length });
        break; // only first valid occurrence per rule in this paragraph
      }
      searchFrom = idx + 1;
    }
  }

  if (candidates.length === 0) return [text];

  // Prefer longest phrase first, then earliest position
  candidates.sort((a, b) => (b.len !== a.len ? b.len - a.len : a.start - b.start));

  const selected: Array<{ start: number; end: number; href: string }> = [];
  const chosenHrefsInPara = new Set<string>();

  for (const cand of candidates) {
    if (selected.length >= maxLinksInParagraph) break;
    if (options.usedHrefs.size + selected.length >= maxTotalLinks) break;
    if (chosenHrefsInPara.has(cand.href)) continue;

    const overlaps = selected.some(
      (s) => cand.start < s.end && cand.end > s.start
    );
    if (overlaps) continue;

    selected.push({ start: cand.start, end: cand.end, href: cand.href });
    chosenHrefsInPara.add(cand.href);
  }

  if (selected.length === 0) return [text];

  selected.sort((a, b) => a.start - b.start);

  const tokens: TextToken[] = [];
  let cursor = 0;
  for (const match of selected) {
    if (match.start > cursor) {
      tokens.push(text.slice(cursor, match.start));
    }
    tokens.push({ text: text.slice(match.start, match.end), href: match.href });
    options.usedHrefs.add(match.href);
    cursor = match.end;
  }
  if (cursor < text.length) {
    tokens.push(text.slice(cursor));
  }

  return tokens;
}
