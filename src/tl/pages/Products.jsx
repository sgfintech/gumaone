import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Stagger, Item } from "@/tl/components/home/Payong";
import { PageShell, Section, StageBadge, InvestorCta } from "@/tl/components/site/Kit";
import { CORE_TOOLS, ADDON_TOOLS, HOUSEHOLD_APPS, STAGES } from "@/tl/lib/company";
import { UPCOMING_APPS } from "@/tl/lib/apps";
import { WAITLIST } from "@/tl/lib/waitlist";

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
              {p.stage === "live" ? `Buksan ang ${p.name}` : "Buksan ang public preview"} <ArrowUpRight size={16} />
            </a>
          ) : WAITLIST[p.key] ? (
            <Link to={`/waitlist/${p.key}`} className="inline-flex items-center rounded-full bg-night px-5 py-2.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-sunink active:scale-[0.97]">
              Sumali sa {p.name} waitlist
            </Link>
          ) : (
            <Link to={`/apps/${p.key}`} className="inline-flex items-center rounded-full bg-night px-5 py-2.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-sunink active:scale-[0.97]">
              Higit pa tungkol sa {p.name}
            </Link>
          )}
        </div>
      </div>
      <dl className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
        {[["Para kanino ito", p.customer], ["Ang problema", p.problem], ["Role nito sa GUMA OS", p.osRole]].map(([k, v]) => (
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
            <Item as="h1" className="t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)]">Ang intelligent tools ng GUMA OS.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2">Bawat tool, isang business job ang ginagawa, gumagamit ng AI para sa mabibigat na gawain at binubuo para magtulungan silang lahat. Nasa may-ari pa rin ang kontrol, at ang mga tool lang na kailangan ng negosyo ang kinukuha niya.</Item>
          </Stagger>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 t-small text-slate2">
            {Object.values(STAGES).map((s) => <li key={s.label}><span className="font-semibold text-night">{s.label}:</span> {s.note}</li>)}
          </ul>
        </div>
      </section>

      <Section id="core" eyebrow="Ang core loop" title="Magbenta, mabayaran, i-deliver."
        lead="Ang tatlong tool na unang pinapatunayan ng pre-seed round. Sabay silang nagdadala ng order mula sa chat hanggang pintuan ng customer.">
        <ul className="space-y-4 mt-10">{CORE_TOOLS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
      </Section>

      <Section id="addons" tone="tone" eyebrow="Mga add-on tool" title="Lumaki at mag-automate kapag ready na."
        lead="Mga tool na idinadagdag kapag gumagana na ang loop: ang counter, supplies, marketing, follow-up, at supply at demand.">
        <ul className="space-y-4 mt-10">{ADDON_TOOLS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
        <p className="mt-6 t-small text-slate2 max-w-[70ch]">Ang public preview ay isang site na puwedeng buksan ng kahit sino. Hindi ibig sabihin nito na available na ito sa lahat o ginagamit na ng mga nagbabayad na customer.</p>
      </Section>

      <Section id="household" eyebrow="Built din on GUMA OS" title="Para sa mga household, hindi sa business owner.">
        <ul className="space-y-4 mt-8">{HOUSEHOLD_APPS.map((p) => <ProductCard key={p.key} p={p} />)}</ul>
      </Section>

      <Section id="upcoming" tone="tone" eyebrow="Mga darating pang concept" title="Mga ideya para mamaya, hindi kasama sa core."
        lead="May iba pang product na na-explore ang team. Hindi sila kasama sa plano ng GUMA OS at hindi sila ang pinopondohan ng pre-seed round.">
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
