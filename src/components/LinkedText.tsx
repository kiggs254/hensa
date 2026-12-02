import Link from "next/link";
import { Fragment } from "react";

/**
 * Renders `text` with the first mention of each phrase in `links` turned into
 * an internal link — so a product or catalogue named in homepage copy always
 * points to its page (SEO brief: "internal link to every product or catalogue
 * mentioned"). Matching is case-insensitive; longer phrases win.
 */
export default function LinkedText({
  text,
  links,
  className = "font-semibold underline decoration-current/30 underline-offset-[3px] transition-colors hover:text-orange hover:decoration-orange",
  tabIndex,
}: {
  text: string;
  links?: [phrase: string, href: string][];
  className?: string;
  tabIndex?: number;
}) {
  if (!links?.length) return <>{text}</>;

  const lower = text.toLowerCase();
  const hits: { start: number; end: number; href: string }[] = [];
  for (const [phrase, href] of [...links].sort((a, b) => b[0].length - a[0].length)) {
    const start = lower.indexOf(phrase.toLowerCase());
    if (start < 0) continue;
    const end = start + phrase.length;
    if (hits.some((h) => start < h.end && end > h.start)) continue;
    hits.push({ start, end, href });
  }
  hits.sort((a, b) => a.start - b.start);

  const out: React.ReactNode[] = [];
  let at = 0;
  hits.forEach((h, i) => {
    if (h.start > at) out.push(<Fragment key={`t${i}`}>{text.slice(at, h.start)}</Fragment>);
    out.push(
      <Link key={`l${i}`} href={h.href} className={className} tabIndex={tabIndex}>
        {text.slice(h.start, h.end)}
      </Link>,
    );
    at = h.end;
  });
  if (at < text.length) out.push(<Fragment key="end">{text.slice(at)}</Fragment>);
  return <>{out}</>;
}
