import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FEATURE_STATUS } from "@/lib/sellers";

/* Shared pieces for the preview seller pages (/sellers). */

/* A thin strip at the very top: this is a preview, not part of the investor site. */
export function PreviewStrip() {
  // keep preview pages out of search results until they are approved
  React.useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <div className="bg-mango/20 text-night">
      <p className="max-w-7xl mx-auto px-6 py-2 text-[13px] font-semibold">
        Preview of the GUMA OS seller site. Not linked from guma.one yet. Items marked <ConfirmChip /> are still to be checked.
      </p>
    </div>
  );
}

export function StatusBadge({ status }) {
  const s = FEATURE_STATUS[status];
  if (!s) return null;
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap ${s.tone}`}>{s.label}</span>;
}

export function ConfirmChip() {
  return <span className="inline-flex items-center rounded-md bg-mango/25 px-1.5 py-px text-[11px] font-bold text-[#0B6E9C] align-middle">To confirm</span>;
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
