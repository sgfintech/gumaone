import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, MessageSquareText, PackageSearch, PenLine } from "lucide-react";
import { PageShell, Section } from "@/tl/components/site/Kit";
import { StatusBadge, SellerButton, SellerArtTile } from "@/tl/components/site/SellerKit";
import HeroFlowVisual from "@/tl/components/site/HeroFlowVisual";
import HeroTrustStrip from "@/tl/components/site/HeroTrustStrip";
import ChaosToCalmSection from "@/tl/components/site/ChaosToCalmSection";
import GumaArt from "@/tl/components/site/GumaArt";
import AILoop from "@/tl/components/site/AILoop";
import { productByKey } from "@/tl/lib/company";
import { SELLER_HOME as H, SELLER_TOOLS } from "@/tl/lib/sellers";

/* The homepage, for merchants: one system from chat to doorstep, the core loop first, then add-ons. Investors: /investors. */

/* Each core tool gets the illustration of the job it does, not a stock photo. */
const AI_POINTS = [
  { title: "Binabasa ang chat", body: "Ginagawang order ang conversation nang walang retyping.", Icon: MessageSquareText },
  { title: "Chine-check ang bayad", body: "Nima-match ang GCash, Maya o QR Ph bago ma-fulfill ang kahit ano.", Icon: BadgeCheck },
  { title: "Nagdodraft ng follow-up", body: "Nagsusulat sa boses mo, sa English o Taglish.", Icon: PenLine },
  { title: "Nagbabantay sa stock", body: "Binabalaan ka kung ano ang mauubos bago pa ito maubos.", Icon: PackageSearch },
];

const BUILT_FOR_ART = ["taglish", "rider", "chat"];

const HOW_STEPS = [
  ["gumachat", "Gawing GumaKart order ang “HM po?”. Gumagawa ang GumaChat ng reply sa Taglish gamit ang totoong presyo mo sa Messenger o Instagram, at inilalagay ang itemized na order sa GumaKart para i-approve mo."],
  ["gumapay", "Mabayaran sa loob mismo ng order. Nagpapadala ang GumaKart ng one-tap checkout link sa chat, at ginagawa ang GumaPay para i-match ang bayad sa GCash, Maya o QR Ph sa order at markahan itong Paid."],
  ["bayango", "Ipasa sa rider ang bayad na order. Nagbu-book ang BayanGo ng local rider at nasusundan ng buyer mo ang delivery hanggang pinto. Susunod na ang pag-book direkta mula sa GumaKart order."],
  ["gumakart", "Napupunta sa iisang record ang bawat benta. Nag-a-update sa GumaKart ang benta, ang stock at ang history ng customer, handa para sa susunod na order."],
];

/* A tool card: live tools open their app; the rest go to their seller page or product page. */
function ToolCard({ k, status, art }) {
  const p = productByKey[k];
  const to = SELLER_TOOLS[k] ? `/sellers/${k}` : `/apps/${k}`;
  const external = p.preview;
  const cardClass =
    "group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(15,47,81,0.4)]";

  const content = (
    <>
      {art && <GumaArt scene={art} className="aspect-[16/10]" />}
      <div className={`flex flex-1 flex-col ${art ? "p-5 sm:p-6" : "p-6"}`}>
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
          {external ? (
            <ArrowUpRight size={18} className="text-slate2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          ) : (
            <ArrowRight size={18} className="text-slate2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          )}
        </div>
      </div>
    </>
  );

  if (external) {
    return (
      <a href={external} target="_blank" rel="noopener" className={cardClass}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link to={to} className={cardClass}>
      {content}
    </Link>
  );
}

export default function Sellers() {
  return (
    <PageShell>
      <section data-testid="hero" className="relative overflow-hidden bg-white py-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-spartan font-bold text-sunink">GUMA OS · BY GUMA ONE</p>
            <h1 className="mt-4 t-display lg:!text-[clamp(2.75rem,1.2rem+3vw,4.25rem)] max-w-[20ch]">{H.headline}</h1>
            <p className="mt-6 t-lead text-slate2 max-w-[56ch]">{H.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <SellerButton href="https://kart.guma.one">Simulan nang Libre sa GumaKart</SellerButton>
              <SellerButton href="#loop" quiet>Tingnan Kung Paano Gumagana</SellerButton>
            </div>
            <HeroTrustStrip />
          </div>
          <div className="lg:col-span-6">
            <HeroFlowVisual />
          </div>
        </div>
      </section>

      <ChaosToCalmSection />

      <section id="solution" data-testid="solution-promise" className="relative overflow-hidden bg-[#081D2B] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 12% 0%, rgba(52, 211, 153, 0.2), transparent 48%), radial-gradient(ellipse at 92% 100%, rgba(56, 189, 248, 0.16), transparent 46%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <p className="font-spartan text-xs font-bold uppercase tracking-[0.18em] text-[#9BE3C0]">Solusyon / Core Promise</p>
              <h2 className="mt-4 font-spartan font-bold tracking-[-0.02em] leading-[1.05] text-[clamp(2rem,1.3rem+2vw,3.4rem)] max-w-[18ch]">
                Ang operating system para sa totoong pagbebenta mo.
              </h2>
              <p className="mt-5 text-haze max-w-[52ch]">
                Pinagsasama ng GUMA OS ang mga gawain mo araw-araw sa isang automated loop, habang nasa iyo pa rin ang kontrol.
              </p>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                <span className="size-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
                AI ang gumagawa ng busywork. Ikaw ang nag-a-approve.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">01</span>
                <p className="mt-3 font-semibold leading-snug text-white">Nagiging order ang chat</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">02</span>
                <p className="mt-3 font-semibold leading-snug text-white">Automatic na naka-match ang bayad</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">03</span>
                <p className="mt-3 font-semibold leading-snug text-white">Naka-book ang rider</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">04</span>
                <p className="mt-3 font-semibold leading-snug text-white">
                  Naka-save ang customer sa <em>iyong</em> list
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Section id="loop" title="Mula “HM po?” hanggang doorstep, nang hindi umaalis sa GumaKart.">
        <ol className="mt-10 grid gap-3 md:grid-cols-2">
          {HOW_STEPS.map(([k, body], index) => {
            const p = productByKey[k];
            return (
              <li key={k} className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-sunink">0{index + 1}</span>
                  <img src={p.icon} alt="" className="size-9 shrink-0 rounded-xl object-contain" />
                  <div>
                    <h3 className="font-semibold text-night">{p.name}</h3>
                    <p className="mt-2 text-slate2">{body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 max-w-[60ch] text-slate2">
          Sumasali sa GumaKart account at customer record mo ang bawat GUMA OS module habang nagiging available ito. Ikaw pa rin ang boss.
        </p>
      </Section>

      <Section tone="tone" title="Magsimula sa GumaKart. I-on ang built-in modules habang lumalaki ka.">
        <div className="-mx-6 mt-10 flex snap-x gap-3 overflow-x-auto px-6 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="packing" label="Packaging" />
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="counter" label="Counter" />
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="promo" label="Promos" />
        </div>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {H.addons.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} /></li>)}
        </ul>
      </Section>

      <Section title="Isang order. Isang record. Isang sistema.">
        <div className="mt-10 grid items-start gap-4 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.45fr)]">
          <figure className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <GumaArt scene="packing" className="aspect-[16/9] lg:aspect-square" />
            <figcaption className="p-5">
              <p className="font-semibold text-night">Isang order. Isang record.</p>
              <p className="mt-1 t-small text-slate2">Isang beses lang i-pack, naka-track sa isang lugar.</p>
            </figcaption>
          </figure>
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <div className="hidden md:grid grid-cols-[1fr_1.2fr_1.6fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
              <span>Gawain</span><span>Dati</span><span>Sa GUMA OS</span>
            </div>
            <ul>
              {H.compare.map(([job, before, after, status]) => (
                <li key={job} className="grid md:grid-cols-[1fr_1.2fr_1.6fr] gap-1 md:gap-4 px-6 py-4 even:bg-tone">
                  <span className="font-semibold">{job}</span>
                  <span className="text-slate2">{before}</span>
                  <span className="flex flex-wrap items-center gap-2">{after} <StatusBadge status={status} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="tone" title="Gawa sa Pampanga para sa Philippine MSMEs" lead="Hindi namin ito dinisenyo sa boardroom sa Manila o Singapore. Ginawa namin ito kung saan talaga nangyayari ang social selling, para sa totoong paraan ng pagtatrabaho ng Filipino sellers: phone-first, GCash-first, Taglish, at relationship-driven.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.builtFor.map(([t, b], index) => {
            const art = BUILT_FOR_ART[index];
            return (
              <li key={t} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
                <GumaArt scene={art} className="aspect-[16/10]" />
                <div className="p-6">
                  <h3 className="t-lead font-semibold">{t}</h3>
                  <p className="mt-2 text-slate2">{b}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        eyebrow="Ang intelligence layer"
        title="AI ang gumagawa ng busywork. Ikaw ang nag-a-approve."
        lead="Binabasa ng GUMA OS ang chat, chine-check ang bayad, nagdodraft ng follow-up at nagbabantay sa stock. Kailangan pa rin ng approval mo ang bawat message at order."
      >
        <div className="mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="order-2 rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8 lg:order-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Ano ang hinahawakan nito</p>
            <ul className="mt-4 space-y-5">
              {AI_POINTS.map(({ title, body, Icon }) => (
                <li key={title} className="flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tone text-sunink">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-0.5 t-small text-slate2">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-tone-3 pt-4 t-small text-slate2">
              Simulated na preview ng loop. Kailangan pa rin ng approval mo ang bawat message at order.
            </p>
          </div>
          <AILoop className="order-1 h-full lg:order-2" />
        </div>
      </Section>
    </PageShell>
  );
}
