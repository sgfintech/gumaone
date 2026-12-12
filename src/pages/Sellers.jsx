import React, { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, MessageSquareText, PackageSearch, PenLine } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { StatusBadge, SellerButton, SellerArtBanner, SellerArtTile } from "@/components/site/SellerKit";
import GumaEngine from "@/components/site/GumaEngine";
import GumaArt from "@/components/site/GumaArt";
import AILoop from "@/components/site/AILoop";
import { productByKey } from "@/lib/company";
import { SELLER_HOME as H, SELLER_TOOLS } from "@/lib/sellers";

const BrandPrefooter = lazy(() => import("@/components/site/BrandPrefooter"));

/* The homepage, for merchants: one system from chat to doorstep, the core loop first, then add-ons. Investors: /investors. */

/* Each core tool gets the illustration of the job it does, not a stock photo. */
const AI_POINTS = [
  { title: "Reads the chat", body: "Turns a conversation into an order without retyping.", Icon: MessageSquareText },
  { title: "Checks the payment", body: "Matches GCash, Maya or QR Ph before anything is fulfilled.", Icon: BadgeCheck },
  { title: "Drafts the follow-up", body: "Writes in your voice, in English or Taglish.", Icon: PenLine },
  { title: "Watches the stock", body: "Flags what will run out before it does.", Icon: PackageSearch },
];

const BUILT_FOR_ART = ["taglish", "rider", "chat"];

const HOW_STEPS = [
  ["gumachat", "Customer messages you. Intent is detected. Order is created."],
  ["gumapay", "Payment (GCash / Maya / QR Ph) is matched and verified."],
  ["bayango", "Rider is booked and tracked."],
  ["gumakart", "Everything is recorded. Customer stays in your system for the next order."],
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
      <section data-testid="hero" className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-16 md:pb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-spartan font-bold text-sunink">GUMA OS for Philippine social sellers</p>
            <h1 className="mt-4 t-display lg:!text-[clamp(2.75rem,1.2rem+3vw,4.25rem)] max-w-[20ch]">{H.headline}</h1>
            <p className="mt-6 t-lead text-slate2 max-w-[56ch]">{H.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <SellerButton href="https://kart.guma.one">Start with GumaKart — Free</SellerButton>
              <SellerButton href="#loop" quiet>See how it works</SellerButton>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <GumaArt scene="chat" className="h-16 w-24 shrink-0 rounded-2xl ring-1 ring-tone-3" />
              <p className="t-small font-semibold text-night">{H.small.text}</p>
            </div>
          </div>
          <div className="w-full max-w-[420px] mx-auto lg:max-w-[440px]">
            <GumaEngine />
          </div>
        </div>
      </section>

      <Section tone="tone" title="Running a small business shouldn't feel like chaos." lead="A normal day for most social sellers:">
        <SellerArtBanner
          className="mt-10"
          scene="shop"
          title="A normal day: chats, orders and deliveries, all at once."
          note="One shop, every job."
        />
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {H.problems.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[65ch] text-slate2">
          You didn’t start selling to become a full-time admin. You started to grow.
        </p>
      </Section>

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
              <p className="font-spartan text-xs font-bold uppercase tracking-[0.18em] text-[#9BE3C0]">Solution / Core Promise</p>
              <h2 className="mt-4 font-spartan font-bold tracking-[-0.02em] leading-[1.05] text-[clamp(2rem,1.3rem+2vw,3.4rem)] max-w-[18ch]">
                The operating system for how you actually sell.
              </h2>
              <p className="mt-5 text-haze max-w-[52ch]">
                GUMA OS connects the jobs you do every day into one automated loop — while you stay in control.
              </p>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                <span className="size-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
                AI handles the busywork. You approve.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">01</span>
                <p className="mt-3 font-semibold leading-snug text-white">Chat becomes an order</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">02</span>
                <p className="mt-3 font-semibold leading-snug text-white">Payment is matched automatically</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">03</span>
                <p className="mt-3 font-semibold leading-snug text-white">Rider is booked</p>
              </li>
              <li className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span className="font-mono text-[11px] font-semibold text-emerald-300/80">04</span>
                <p className="mt-3 font-semibold leading-snug text-white">
                  Customer is saved in <em>your</em> list
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Section id="loop" title="From chat to doorstep in one flow">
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
          You stay the boss. The system just removes the friction.
        </p>
      </Section>

      <Section tone="tone" title="Start free. Add tools when they earn their keep." lead="You stay the boss. The system just removes the friction.">
        <div className="-mx-6 mt-10 flex snap-x gap-3 overflow-x-auto px-6 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="packing" label="Packaging" />
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="counter" label="Counter" />
          <SellerArtTile className="w-[168px] shrink-0 snap-start sm:w-auto" scene="promo" label="Promos" />
        </div>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {H.addons.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} /></li>)}
        </ul>
      </Section>

      <Section title="One order. One record. One system.">
        <div className="mt-10 grid items-start gap-4 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.45fr)]">
          <figure className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <GumaArt scene="packing" className="aspect-[16/9] lg:aspect-square" />
            <figcaption className="p-5">
              <p className="font-semibold text-night">One order. One record.</p>
              <p className="mt-1 t-small text-slate2">Packed once, tracked in one place.</p>
            </figcaption>
          </figure>
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <div className="hidden md:grid grid-cols-[1fr_1.2fr_1.6fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
              <span>Job</span><span>Before</span><span>With GUMA OS</span>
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

      <Section tone="tone" title="Built in Pampanga for Philippine MSMEs" lead="We didn’t design this in a boardroom in Manila or Singapore. We built it where social selling actually happens — for the way Filipino sellers really work: phone-first, GCash-first, Taglish, and relationship-driven.">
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
        eyebrow="The intelligence layer"
        title="AI handles the busywork. You approve."
        lead="GUMA OS reads the chat, checks the payment, drafts the follow-up and watches stock. Every message and order still needs your approval."
      >
        <div className="mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="order-2 rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8 lg:order-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">What it handles</p>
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
              A simulated preview of the loop. Every message and order still needs your approval.
            </p>
          </div>
          <AILoop className="order-1 h-full lg:order-2" />
        </div>
      </Section>

      <Suspense fallback={<div className="min-h-[600px] bg-night" aria-hidden="true" />}>
        <BrandPrefooter />
      </Suspense>
    </PageShell>
  );
}
