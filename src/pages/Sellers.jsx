import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { PreviewStrip, StatusBadge, ConfirmChip, SellerButton } from "@/components/site/SellerKit";
import { productByKey } from "@/lib/company";
import { SELLER_HOME as H, SELLER_TOOLS } from "@/lib/sellers";

/* The seller homepage (preview): one system from chat to doorstep, the core loop first, then add-ons. */

/* A tool card: links to its seller page here if it has one, otherwise to its page on guma.one. */
function ToolCard({ k, status }) {
  const p = productByKey[k];
  const to = SELLER_TOOLS[k] ? `/sellers/${k}` : `/apps/${k}`;
  return (
    <Link to={to} className="group flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-tone-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(15,47,81,0.4)]">
      <div className="flex items-center gap-3">
        <img src={p.icon} alt="" className="size-11 shrink-0 rounded-xl object-contain" />
        <div className="min-w-0 leading-tight">
          <p className="font-semibold text-night">{p.name}</p>
          <p className="t-small font-semibold text-sunink">{p.job}</p>
        </div>
      </div>
      <p className="mt-3 text-slate2">{p.purpose}</p>
      <div className="mt-auto pt-4 flex items-center justify-between gap-2">
        <StatusBadge status={status} />
        <ArrowRight size={18} className="text-slate2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </Link>
  );
}

export default function Sellers() {
  return (
    <PageShell>
      <PreviewStrip />
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-16 md:pb-24">
          <p className="font-spartan font-bold text-sunink">GUMA OS for sellers</p>
          <h1 className="mt-4 t-display lg:!text-[clamp(2.75rem,1.2rem+3vw,4.25rem)] max-w-[20ch]">{H.headline}</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">{H.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SellerButton href="https://kart.guma.one">Start with Guma Kart, free</SellerButton>
            <SellerButton href="#loop" quiet>See how it works</SellerButton>
          </div>
          <p className="mt-4 t-small text-slate2">{H.small.text} {H.small.confirm && <ConfirmChip />}</p>
        </div>
      </section>

      <Section tone="tone" title="Running a small business shouldn't feel like chaos.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.problems.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="loop" title="Start here: sell, get paid, deliver." lead="The core loop takes an order from a chat to the customer's door.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.core.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} /></li>)}
        </ul>
      </Section>

      <Section tone="tone" title="Add as you grow." lead="More of the business on one system, when you are ready.">
        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {H.addons.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} /></li>)}
        </ul>
      </Section>

      <Section title="Before, and with GUMA OS.">
        <div className="mt-10 overflow-hidden rounded-[24px] ring-1 ring-tone-3">
          <div className="hidden md:grid grid-cols-[1fr_1.2fr_1.6fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
            <span>Job</span><span>Before</span><span>With GUMA OS</span>
          </div>
          <ul>
            {H.compare.map(([job, before, after, status, confirm]) => (
              <li key={job} className="grid md:grid-cols-[1fr_1.2fr_1.6fr] gap-1 md:gap-4 px-6 py-4 even:bg-tone">
                <span className="font-semibold">{job}</span>
                <span className="text-slate2">{before}</span>
                <span className="flex flex-wrap items-center gap-2">{after} <StatusBadge status={status} />{confirm && <ConfirmChip />}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="tone" title="Built for how you actually sell.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.builtFor.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="t-head max-w-[20ch]">Ready for your next payday rush?</h2>
              <p className="mt-4 text-haze">Questions? Write to <a href="mailto:info@sggwebs.com" className="underline underline-offset-4">info@sggwebs.com</a>.</p>
            </div>
            <SellerButton href="https://kart.guma.one" onDark>Start with Guma Kart, free</SellerButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
