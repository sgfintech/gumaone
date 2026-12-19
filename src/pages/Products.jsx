import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, InvestorCta } from "@/components/site/Kit";
import { CORE_TOOLS, ADDON_TOOLS, HOUSEHOLD_APPS, STAGES } from "@/lib/company";
import { UPCOMING_APPS } from "@/lib/apps";
import { WAITLIST } from "@/lib/waitlist";

/* The intelligent tools (core loop, then add-ons), then the household app and the upcoming concepts, kept clearly apart. */

function ProductCard({ p }) {
  return (
    <li id={p.key} className="scroll-mt-36 rounded-[24px] ring-1 ring-tone-3 p-6 sm:p-8 grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-4">
          <img src={p.icon} alt="" className="w-14 h-14 rounded-2xl" loading="lazy" />
          <div>
            <h2 className="t-lead font-semibold leading-tight">{p.name}</h2>
            <p className="t-small font-semibold text-sunink">{p.function}</p>
          </div>
        </div>
        <p className="mt-4">{p.purpose}</p>
        <div className="mt-4"><StageBadge stage={p.stage} /></div>
        <div className="mt-6">
          {p.preview ? (
            <a href={p.preview} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-sunink px-5 py-2.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97]">
              {p.stage === "live" ? `Open ${p.name}` : "Open the public preview"} <ArrowUpRight size={16} />
            </a>
          ) : WAITLIST[p.key] ? (
            <Link to={`/waitlist/${p.key}`} className="inline-flex items-center rounded-full bg-night px-5 py-2.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-sunink active:scale-[0.97]">
              Join the {p.name} waitlist
            </Link>
          ) : (
            <Link to={`/apps/${p.key}`} className="inline-flex items-center rounded-full bg-night px-5 py-2.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-sunink active:scale-[0.97]">
              More about {p.name}
            </Link>
          )}
        </div>
      </div>
      <dl className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
        {[["Who it is for", p.customer], ["The problem", p.problem], ["Role in GUMA OS", p.osRole]].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-tone p-5">
            <dt className="t-small font-bold text-slate2">{k}</dt>
            <dd className="mt-2">{v}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

export default function Products() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-4">
          <Stagger className="max-w-3xl">
            <Item as="h1" className="t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)]">The intelligent tools of GUMA OS.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2">Each tool does one business job, uses AI for the busywork and is being built to work with the others. The owner stays in charge, and adopts only the tools the business needs.</Item>
          </Stagger>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 t-small text-slate2">
            {Object.values(STAGES).map((s) => <li key={s.label}><span className="font-semibold text-night">{s.label}:</span> {s.note}</li>)}
          </ul>
        </div>
      </section>

      <Section id="core" eyebrow="The core loop" title="Sell, get paid, deliver."
        lead="The three tools the pre-seed round proves first. Together they take an order from a chat to the customer's door.">
        <ul className="space-y-4 mt-10">{CORE_TOOLS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
      </Section>

      <Section id="addons" tone="tone" eyebrow="Add-on tools" title="Grow and automate when ready."
        lead="Tools a business adds once the loop is working: the counter, supplies, marketing, follow-ups, and supply and demand.">
        <ul className="space-y-4 mt-10">{ADDON_TOOLS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
        <p className="mt-6 t-small text-slate2 max-w-[70ch]">A public preview is a site anyone can open. It does not mean the tool is generally available or used by paying customers.</p>
      </Section>

      <Section id="household" eyebrow="Also built on GUMA OS" title="For households, not business owners.">
        <ul className="space-y-4 mt-8">{HOUSEHOLD_APPS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
      </Section>

      <Section id="upcoming" tone="tone" eyebrow="Upcoming concepts" title="Ideas for later, not part of the core."
        lead="The team has explored other products. They are not part of the GUMA OS plan and are not what the pre-seed round funds.">
        <ul className="mt-8 flex flex-wrap gap-2">
          {UPCOMING_APPS.map((a) => (
            <li key={a.key}><Link to={`/apps/${a.key}`} className="inline-flex rounded-full bg-white px-4 py-2 t-small font-semibold text-slate2 hover:text-night">{a.name}</Link></li>
          ))}
        </ul>
      </Section>

      <InvestorCta />
    </PageShell>
  );
}
