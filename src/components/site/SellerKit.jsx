import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/home/Photo";
import { FEATURE_STATUS } from "@/lib/sellers";

/* Shared pieces for the merchant pages: the homepage and /sellers/:key. */

/* A wide scene photo with a light caption card, so the picture carries the section's point. */
export function SellerPhotoBanner({ photo, title, note, className = "" }) {
  return (
    <figure className={`relative overflow-hidden rounded-[24px] ring-1 ring-tone-3 ${className}`}>
      <Photo src={photo.src} alt={photo.alt} className="aspect-[16/9] sm:aspect-[21/7]" imgClassName="object-cover" />
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-white px-4 py-3 shadow-soft sm:absolute sm:inset-x-5 sm:bottom-5 sm:rounded-2xl sm:bg-white/95">
        <p className="font-semibold text-night">{title}</p>
        {note && <p className="t-small text-slate2">{note}</p>}
      </figcaption>
    </figure>
  );
}

/* A small, light photo tile for showing adjacent tools. */
export function SellerPhotoTile({ photo, label, className = "" }) {
  return (
    <figure className={`group overflow-hidden rounded-[20px] bg-white ring-1 ring-tone-3 ${className}`}>
      <Photo
        src={photo.src}
        alt={photo.alt}
        className="aspect-[16/10]"
        imgClassName="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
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
export function SellerButton({ to, href, children, onDark = false, quiet = false }) {
  const base = quiet
    ? `font-semibold underline decoration-2 underline-offset-[6px] ${onDark ? "text-white decoration-sun" : "text-night decoration-sun hover:decoration-night"}`
    : `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${onDark ? "bg-sun text-night hover:bg-white" : "bg-sunink text-white hover:bg-night"}`;
  const inner = <>{children}{!quiet && <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />}</>;
  if (to) return <Link to={to} className={base}>{inner}</Link>;
  const ext = href?.startsWith("http");
  return <a href={href} className={base} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{inner}{ext && <span className="sr-only"> (opens in a new tab)</span>}</a>;
}
