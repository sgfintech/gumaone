import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GumaArt from "@/components/site/GumaArt";
import { FEATURE_STATUS } from "@/lib/sellers";

/* Shared pieces for the merchant pages: the homepage and /sellers/:key. */

/* A wide illustrated scene with a light caption card, so the art carries the section's point. */
export function SellerArtBanner({ scene, title, note, className = "" }) {
  return (
    <figure className={`relative overflow-hidden rounded-[24px] ring-1 ring-tone-3 ${className}`}>
      <GumaArt scene={scene} className="aspect-[16/9] sm:aspect-[16/7]" />
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-tone-3 bg-white px-4 py-3">
        <p className="font-semibold text-night">{title}</p>
        {note && <p className="t-small text-slate2">{note}</p>}
      </figcaption>
    </figure>
  );
}

/* A small illustrated tile for showing adjacent tools. */
export function SellerArtTile({ scene, label, className = "" }) {
  return (
    <figure className={`group overflow-hidden rounded-[20px] bg-white ring-1 ring-tone-3 ${className}`}>
      <GumaArt scene={scene} className="aspect-[16/10]" />
      <figcaption className="px-3 py-2 text-[12px] font-semibold leading-snug text-night sm:text-[13px]">{label}</figcaption>
    </figure>
  );
}

export function StatusBadge({ status }) {
  const s = FEATURE_STATUS[status];
  if (!s) return null;
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap ${s.tone}`}>{s.label}</span>;
}

/* A button that goes to a page here (`to`) or out to a live tool (`href`). */
export function SellerButton({ to = undefined, href = undefined, children, onDark = false, quiet = false, testId = undefined }) {
  const base = quiet
    ? `font-semibold underline decoration-2 underline-offset-[6px] ${onDark ? "text-white decoration-sun" : "text-night decoration-sun hover:decoration-night"}`
    : `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${onDark ? "bg-sun text-night hover:bg-white" : "bg-sunink text-white hover:bg-night"}`;
  const inner = <>{children}{!quiet && <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />}</>;
  if (to) return <Link to={to} data-testid={testId} tabIndex={0} className={base}>{inner}</Link>;
  const ext = href?.startsWith("http");
  return <a href={href} data-testid={testId} tabIndex={0} className={base} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{inner}{ext && <span className="sr-only"> (opens in a new tab)</span>}</a>;
}
