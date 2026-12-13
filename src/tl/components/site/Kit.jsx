import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/tl/components/Navbar";
import Footer from "@/tl/components/Footer";
import BackToTop from "@/tl/components/BackToTop";
import { PayongClipDefs, Stagger, Item } from "@/tl/components/home/Payong";
import { STAGES, COMPANY } from "@/tl/lib/company";

const BrandPrefooter = React.lazy(() => import("./BrandPrefooter"));

/* Shared building blocks for the investor-facing pages. */

export function PageShell({ children }) {
  // Pages load lazily, so a #section in the URL may not exist yet when the router scrolls.
  React.useEffect(() => {
    if (!window.location.hash) return;
    const t = setTimeout(() => document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: "smooth" }), 250);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="g1 min-h-svh bg-white text-night overflow-x-clip">
      <PayongClipDefs />
      <Navbar />
      <main className="pt-20">{children}</main>
      <React.Suspense fallback={<div className="min-h-[600px] bg-night" aria-hidden="true" />}>
        <BrandPrefooter />
      </React.Suspense>
      <Footer />
      <BackToTop />
    </div>
  );
}

/* A section with an eyebrow, a heading and an optional lead. */
export function Section({ id, eyebrow, title, lead, tone = "white", children, className = "" }) {
  const bg = tone === "tone" ? "bg-tone" : tone === "night" ? "bg-night text-white" : "bg-white";
  return (
    <section id={id} className={`${bg} scroll-mt-28 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        {(eyebrow || title || lead) && (
          <Stagger className="max-w-3xl">
            {/* `eyebrow` is kept as a prop for the in-page labels but no longer shown: the heading names the section. */}
            {title && <Item as="h2" className="t-head">{title}</Item>}
            {lead && <Item as="p" className={`mt-5 t-lead max-w-[60ch] ${tone === "night" ? "text-haze" : "text-slate2"}`}>{lead}</Item>}
          </Stagger>
        )}
        {children}
      </div>
    </section>
  );
}

export function StageBadge({ stage, className = "" }) {
  const s = STAGES[stage];
  return (
    <span title={s.note} className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold whitespace-nowrap ${s.tone} ${className}`}>
      {s.label}
    </span>
  );
}

/* Visible marker for facts the founders still have to supply. */
export function Placeholder({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-mango/15 px-2 py-0.5 text-[0.9em] font-semibold text-night">
      <span className="text-[13px] font-bold text-[#0B6E9C]">Kukumpirmahin pa:</span>
      {children}
    </span>
  );
}

export function PrimaryLink({ to, href, children, onDark = false }) {
  const cls = `group inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${
    onDark ? "bg-sun text-night hover:bg-white" : "bg-sunink text-white hover:bg-night"
  }`;
  const inner = <>{children} <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" /></>;
  return to ? <Link to={to} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>;
}

export function SecondaryLink({ to, href, children, onDark = false }) {
  const cls = `font-semibold underline decoration-2 underline-offset-[6px] transition-colors ${
    onDark ? "text-white decoration-sun hover:decoration-white" : "text-night decoration-sun hover:decoration-night"
  }`;
  return to ? <Link to={to} className={cls}>{children}</Link> : <a href={href} className={cls}>{children}</a>;
}

/* The closing call to action used on every investor-facing page. */
export function InvestorCta({ title = "Interesado sa opportunity?", body = "I-request ang investor brief o mag-book ng introductory call kasama ang founder." }) {
  return (
    <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
      <div className="bg-night text-white rounded-[28px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="t-head max-w-[18ch]">{title}</h2>
            <p className="mt-5 text-haze max-w-[48ch]">{body}</p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
            <PrimaryLink to="/investors#contact" onDark>I-request ang investor brief</PrimaryLink>
            <SecondaryLink href={`mailto:${COMPANY.investorEmail}?subject=${encodeURIComponent("GUMA OS: 20-minute call")}`} onDark>O mag-book ng 20-minute call</SecondaryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
