import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FEATURE_STATUS } from "@/lib/sellers";

/* Shared pieces for the merchant pages: the homepage and /sellers/:key. */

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
