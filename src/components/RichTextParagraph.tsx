import Link from "next/link";
import { tokenizeParagraphWithLinks } from "@/lib/contextual-links";

interface RichTextParagraphProps {
  text: string;
  currentPath: string;
  usedHrefs: Set<string>;
  className?: string;
  maxLinksInParagraph?: number;
  maxTotalLinks?: number;
}

export default function RichTextParagraph({
  text,
  currentPath,
  usedHrefs,
  className = "text-base text-slate-700 leading-relaxed",
  maxLinksInParagraph = 2,
  maxTotalLinks = 5,
}: RichTextParagraphProps) {
  const tokens = tokenizeParagraphWithLinks(text, {
    currentPath,
    usedHrefs,
    maxLinksInParagraph,
    maxTotalLinks,
  });

  return (
    <p className={className}>
      {tokens.map((token, idx) =>
        typeof token === "string" ? (
          token
        ) : (
          <Link
            key={`${token.href}-${idx}`}
            href={token.href}
            className="font-semibold text-[#00B4D8] hover:text-[#0B2545] underline decoration-[#00B4D8]/40 underline-offset-4 transition"
          >
            {token.text}
          </Link>
        )
      )}
    </p>
  );
}
