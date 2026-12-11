import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import AppWheel from "@/components/home/AppWheel";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, PrimaryLink, SecondaryLink, InvestorCta } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import OrderStory from "@/components/home/OrderStory";
import { COMPANY, FOUNDER, PRODUCTS, CORE_TOOLS, ADDON_TOOLS, STATUS_TODAY, DTI_URL } from "@/lib/company";
import { WAITLIST } from "@/lib/waitlist";

const EASE = [0.23, 1, 0.32, 1];
const fade = (d) => ({ initial: { opacity: 0, transform: "translateY(12px)" }, animate: { opacity: 1, transform: "translateY(0px)" }, transition: { delay: d * 0.75, duration: 0.6, ease: EASE } });

function HomeHero() {
  return (
    <section className="relative isolate bg-white overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-white/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:from-[30%] lg:via-white/70 lg:via-[48%] lg:to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 pt-10 lg:pt-16 pb-20 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-6">
          {/* The product is the headline; Guma One is the company that builds it. */}
          <motion.h1 {...fade(0.04)} className="t-display lg:!text-[clamp(2.75rem,1.2rem+3vw,4.25rem)] max-w-[16ch]">
            <span className="block font-spartan tracking-[-0.01em] text-sunink">GUMA OS.</span>
            <span className="block">Your whole business, working as one.</span>
          </motion.h1>
          <motion.p {...fade(0.12)} className="mt-5 font-spartan font-bold text-[clamp(1.25rem,1rem+1vw,1.75rem)] leading-tight tracking-[-0.01em]">
            <span className="text-night whitespace-nowrap">All-in-one.</span> <span className="text-leaf whitespace-nowrap">AI-powered.</span> <span className="text-[#1D6FA3] whitespace-nowrap">Human-led.</span>
          </motion.p>
          {/*
            The system carries the weight: one connected, intelligent whole that thinks ahead.
            The owner keeps the decisions. The nine tools are the supporting line, not the headline.
          */}
          <motion.p {...fade(0.18)} className="mt-4 t-lead text-night max-w-[46ch]">
            One intelligent system for Philippine small businesses. Selling, payments, delivery and every job around them share one customer record, so nothing is typed twice and nothing gets lost in the chats. GUMA OS handles the busywork and spots what needs attention. You make the calls.
          </motion.p>
          <motion.p {...fade(0.21)} className="mt-3 t-small font-semibold text-sunink">
            One app, nine tools. Starting with sell, get paid, deliver.
          </motion.p>
          <motion.dl {...fade(0.24)} className="mt-7 grid grid-cols-3 max-w-[30rem] divide-x divide-tone-3 rounded-2xl bg-white/80 ring-1 ring-tone-3">
            {[
              [String(PRODUCTS.filter((p) => p.stage === "live").length), "tools live today"],
              [String(PRODUCTS.filter((p) => p.stage === "mvp").length), "tools in MVP stage"],
              ["13", "years in the making"],
            ].map(([n, label]) => (
              <div key={label} className="px-4 py-3 flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[13px] leading-snug text-slate2">{label}</dt>
                <dd className="font-spartan font-bold text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none text-night">{n}</dd>
              </div>
            ))}
          </motion.dl>
          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink to="/investors#contact">Request the investor brief</PrimaryLink>
            <SecondaryLink href={`mailto:${COMPANY.investorEmail}?subject=${encodeURIComponent("GUMA OS: 20-minute call")}`}>Or book a 20-minute call</SecondaryLink>
          </motion.div>
          <motion.p {...fade(0.36)} className="mt-8 t-small text-slate2">
            GUMA OS is built by {COMPANY.brand} in Porac, Pampanga, starting with micro and small businesses in {COMPANY.beachhead} (1.1 million MSMEs in the Philippines: <a href={DTI_URL} target="_blank" rel="noopener" className="underline underline-offset-4">DTI, 2022</a>).
          </motion.p>
        </div>
        <div className="lg:col-span-6 relative">
          {/*
            Background: a hand holding a phone (Pexels, Jakub Zerdzicki; screen recoloured).
            Anchored to the wheel so the hub always sits on the centre of the phone screen,
            which is at 72.27% across and 44.29% down the image (measured from the screen outline).
          */}
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 w-[260%] aspect-[2400/1500] pointer-events-none" style={{ transform: "translate(-72.27%, -44.29%)" }}>
            <img src="/photos/hero-hand-phone.webp" alt="" width={2400} height={1500} decoding="async" fetchPriority="high" className="w-full h-full opacity-90 select-none" draggable={false} />
          </div>
          <AppWheel />
        </div>
      </div>
    </section>
  );
}

// In the order of a business day (same order as the tools).
// [business job, how it is done today, tool key, what the tool does in a line]
const TOOLS = [
  ["Getting found online", "None, or a page nobody can find", "gumaweb", "A free website for the business, ready to claim."],
  ["Taking orders", "Typed out from Messenger and Viber chats", "gumakart", "Chat orders land in one list, ready to pay and ship."],
  ["Selling at the counter", "A notebook, and stock counted by eye", "veyron", "Ring up sales, keep one stock count and save every sale to the customer's record."],
  ["Getting paid", "GCash screenshots checked one by one", "gumapay", "Every payment matched to its order, through licensed partners."],
  ["Delivery", "A rider found by text", "bayango", "Book a local rider and track the drop to the door."],
  ["Restocking supplies", "Phone calls to print shops", "printair", "Order printed cups, labels and packaging in bulk and follow the job."],
  ["Marketing and ads", "A few photos posted when there is time", "aistudio", "One prompt becomes a video ad and a week of posts."],
  ["Bringing customers back", "Hoping regulars remember you", "gumachat", "One inbox, and an AI agent that drafts reminders and promos for the owner to approve."],
  ["Knowing how the business is doing", "Guesswork at the end of the month", "gumapulse", "Sales, stock and payments in one view, with what needs attention."],
];

function Problem() {
  return (
    <Section
      id="problem"
      tone="tone"
      eyebrow="The problem"
      title="Meet Liza's milk tea shop."
      lead="Liza is one of 1.1 million Philippine businesses that run on chats, a notebook and memory, on a Facebook page that could be suspended overnight, taking the customers with it. Follow her day, and the cycle around it, through GUMA OS instead."
    >
      <OrderStory />
      <details className="mt-10 group/all">
        <summary className="cursor-pointer list-none inline-flex items-center gap-2 font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px]">
          See all nine business jobs and the tool for each
          <span aria-hidden="true" className="text-sunink transition-transform duration-200 group-open/all:rotate-45">+</span>
        </summary>
      <div className="mt-6 overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
        <div className="hidden sm:grid grid-cols-[1fr_1.1fr_1.4fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
          <span>Business job</span><span>How it is done today</span><span>In GUMA OS</span>
        </div>
        <ul>
          {TOOLS.map(([job, today, key, line]) => {
            const p = PRODUCTS.find((x) => x.key === key);
            return (
              <li key={job} className="grid sm:grid-cols-[1fr_1.1fr_1.4fr] gap-1 sm:gap-4 px-6 py-4 even:bg-tone">
                <span className="font-semibold">{job}</span>
                <span className="text-slate2">{today}</span>
                <span>
                  {p.preview ? (
                    <a href={p.preview} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-sunink underline decoration-sun decoration-2 underline-offset-4 transition-colors hover:text-night">
                      {p.name} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : WAITLIST[p.key] ? (
                    <Link to={`/waitlist/${p.key}`} className="font-semibold text-sunink underline decoration-tone-3 decoration-2 underline-offset-4 transition-colors hover:decoration-sun">
                      {p.name} <span className="font-normal text-slate2">· join the waitlist</span>
                    </Link>
                  ) : (
                    <Link to={`/apps/${p.key}`} className="font-semibold text-sunink underline decoration-tone-3 decoration-2 underline-offset-4 transition-colors hover:decoration-sun">
                      {p.name}
                    </Link>
                  )}
                  <span className="block text-slate2">{line}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      </details>
    </Section>
  );
}

function Ecosystem() {
  return (
    <Section
      id="ecosystem"
      eyebrow="What GUMA is building"
      title="One record. Every tool knows it."
      lead="A customer, product or order entered once is known everywhere. That is what makes GUMA OS work as one, and what makes it hard to leave. Each tool is useful on its own; the AI layer connects them, and the owner stays in charge of every decision."
    >
      <EcosystemFlow />
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <PrimaryLink to="/apps">See all nine tools</PrimaryLink>
        <SecondaryLink to="/ecosystem">How the ecosystem works</SecondaryLink>
      </div>
    </Section>
  );
}

const MODEL = [
  { title: "Enter with the loop", body: "A free Guma Kart store, with GumaPay and BayanGo completing the sale. No upfront cost for the merchant." },
  { title: "Add tools as it grows", body: "Add-on tools for the counter, supplies, marketing, follow-ups and insights, each easier to start because the business is already set up." },
  { title: "Earn across the ecosystem", body: "Subscriptions for software, small fees on orders, print jobs and deliveries, and usage-based AI. One merchant, several revenue lines." },
];

function Opportunity() {
  return (
    <Section
      id="opportunity"
      tone="night"
      eyebrow="The commercial opportunity"
      title="One merchant. More revenue lines with every tool."
      lead="Liza's shop ends the story with seven revenue lines. That is the model: every tool a merchant adds is another line from the same customer, and every new tool reuses what the others built. The number we will report is tools per merchant."
    >
      <div className="mt-12 grid md:grid-cols-3 gap-4">
        {MODEL.map((m) => (
          <div key={m.title} className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
                        <h3 className="mt-3 t-lead font-semibold">{m.title}</h3>
            <p className="mt-2 text-haze">{m.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
          <p className="font-spartan font-bold text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] leading-none">1.1M</p>
          <p className="mt-3 text-haze">
            micro, small and medium businesses in the Philippines, our first market (
            <a href={DTI_URL} target="_blank" rel="noopener" className="underline underline-offset-4">DTI, 2022</a>). We start in {COMPANY.beachhead}.
          </p>
        </div>
        <div className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
          <p className="t-lead font-semibold">A proposed model, not yet proven</p>
          <p className="mt-3 text-haze">No revenue is reported yet. Pricing and the line between free and paid will be set from pilot results and shared in the investor brief.</p>
        </div>
      </div>
      <div className="mt-10"><PrimaryLink to="/investors" onDark>Read the investment case</PrimaryLink></div>
    </Section>
  );
}

function Status() {
  return (
    <Section
      id="status"
      eyebrow="Where we are"
      title="What's built, what isn't, and what the seed builds."
      lead="We would rather you trust the plan than be dazzled by it. Here is the honest picture."
    >
      <div className="mt-12 grid lg:grid-cols-2 gap-4">
        <div className="rounded-[24px] bg-tone p-6 sm:p-8">
          <h3 className="t-lead font-semibold">Built today</h3>
          <ul className="mt-5 space-y-3">
            {STATUS_TODAY.built.map((t) => (
              <li key={t} className="flex gap-3"><Check size={20} className="shrink-0 mt-0.5 text-leaf" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-tone p-6 sm:p-8">
          <h3 className="t-lead font-semibold">Not built yet</h3>
          <ul className="mt-5 space-y-3">
            {STATUS_TODAY.notYet.map((t) => (
              <li key={t} className="flex gap-3"><Minus size={20} className="shrink-0 mt-0.5 text-slate2" />{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {PRODUCTS.map((p) => (
          <li key={p.key} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl ring-1 ring-tone-3 px-4 py-3">
            <span className="flex items-center gap-3 font-semibold whitespace-nowrap"><img src={p.icon} alt="" className="w-8 h-8 object-contain" loading="lazy" />{p.name}</span>
            <StageBadge stage={p.stage} className="!text-[13px] !px-2" />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/*
  The focus: the founder's decision to prove one loop first (Guma Kart + GumaPay + BayanGo), with the other
  six tools as add-ons. This answers the investor's first worry about an all-in-one platform: scope.
*/
const SEED_PROVES = [
  ["Merchants who pay", "Merchants paying to use the loop, not just signing up."],
  ["Orders that complete the loop", "Orders that are sold, paid and delivered through GUMA, end to end."],
  ["A second tool adopted", "Loop merchants adding their first add-on tool: the land-and-expand model at work."],
];

function ToolCard({ p, compact }) {
  return (
    <div className={`flex h-full min-w-0 flex-col rounded-2xl bg-tone ring-1 ring-tone-3 ${compact ? "p-4" : "p-5"}`}>
      <div className="flex items-center gap-3">
        <img src={p.icon} alt="" className={`${compact ? "size-9" : "size-11"} shrink-0 rounded-xl object-contain`} loading="lazy" />
        <div className="min-w-0 leading-tight">
          <p className="font-semibold text-night">{p.name}</p>
          <p className="t-small font-semibold text-sunink">{p.job}</p>
        </div>
      </div>
      {!compact && <p className="mt-3 t-small text-slate2">{p.purpose}</p>}
      <StageBadge stage={p.stage} className={`${compact ? "mt-3" : "mt-auto"} self-start !whitespace-normal !text-[12px] !leading-snug !px-2 !py-0.5`} />
    </div>
  );
}

function Focus() {
  return (
    <Section
      id="focus"
      tone="tone"
      eyebrow="The focus"
      title="Nine tools designed. One loop proven first."
      lead="Liza's loop comes first: she sells on Guma Kart, gets paid through GumaPay, and BayanGo delivers. The seed round proves that loop with paying merchants before anything else. The other six tools are add-ons that keep the business growing and automate more of the work, adopted once the loop is working."
    >
      <div className="mt-12 rounded-[24px] bg-white p-4 sm:p-6">
        <p className="font-spartan font-bold text-night">The core loop</p>
        <ol className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-2 items-stretch">
          {CORE_TOOLS.map((p, i) => (
            <React.Fragment key={p.key}>
              <li className="min-w-0"><ToolCard p={p} /></li>
              {i < CORE_TOOLS.length - 1 && (
                <li aria-hidden="true" className="flex items-center justify-center text-slate2">
                  <ArrowRight size={18} className="hidden md:block" />
                  <ArrowDown size={18} className="md:hidden" />
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>
        <p className="mt-3 t-small text-slate2">GumaPay runs through licensed payment partners; GUMA does not hold customer funds.</p>
      </div>

      <div className="mt-4 rounded-[24px] bg-white p-4 sm:p-6">
        <p className="font-spartan font-bold text-night">Add-on tools <span className="font-sans font-normal text-slate2">· grow and automate when ready</span></p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ADDON_TOOLS.map((p) => <li key={p.key} className="min-w-0"><ToolCard p={p} compact /></li>)}
        </ul>
      </div>

      <div className="mt-4 rounded-[24px] bg-night p-6 sm:p-8 text-white">
        <p className="t-lead font-semibold">What the seed round proves</p>
        <dl className="mt-5 grid gap-5 md:grid-cols-3">
          {SEED_PROVES.map(([k, v]) => (
            <div key={k}>
              <dt className="font-spartan font-bold text-sun-2">{k}</dt>
              <dd className="mt-1.5 text-haze">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 t-small text-haze">No revenue is reported yet. These are the numbers the pilot is built to produce, and the ones we will report.</p>
      </div>
    </Section>
  );
}

/* Why GUMA can win: who else serves Philippine micro sellers, what they do well, and where GUMA is different. */
const RIVALS = [
  ["Global business suites", "Shopify, Zoho", "Complete, proven software.", "Built for businesses with the time and budget to set it up. GUMA starts free, inside the chat apps provincial sellers already use."],
  ["Philippine chat and POS apps", "Peddlr, ChatGenie, Prosperna", "Turn chats into orders, run a simple POS or online store.", "GUMA connects what happens after the order: the payment matched, a local rider booked and the customer brought back, in one system."],
  ["Payment and delivery networks", "GCash, Maya, Lalamove", "Rails that millions already use.", "GUMA works with licensed payment partners rather than replacing them, and adds provincial delivery where national networks are thin."],
  ["Well-funded merchant super apps", "Southeast Asia, 2019–2023", "Raised heavily and grew fast.", "Several grew faster than their revenue. GUMA proves one paying loop before adding tools, and every tool is designed to earn per transaction."],
];

function Competition() {
  return (
    <Section
      id="competition"
      tone="tone"
      eyebrow="The competition"
      title="Why GUMA can win where others didn't."
      lead="GUMA is not inventing a category. It is built for the part of the market the big platforms serve least: provincial micro sellers who run their business through chat."
    >
      <div className="mt-12 overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
        <div className="hidden md:grid grid-cols-[1.1fr_1fr_1.6fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
          <span>Who</span><span>What they do well</span><span>Where GUMA is different</span>
        </div>
        <ul>
          {RIVALS.map(([who, names, well, diff]) => (
            <li key={who} className="grid md:grid-cols-[1.1fr_1fr_1.6fr] gap-1 md:gap-4 px-6 py-4 even:bg-tone">
              <span><span className="block font-semibold">{who}</span><span className="t-small text-slate2">{names}</span></span>
              <span className="text-slate2">{well}</span>
              <span>{diff}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {[
          ["Provincial first", "Central Luzon before Metro Manila: where sellers are least served and riders are hardest to find."],
          ["Built by an operator", "Twelve years running a print shop and selling on Facebook. The founder has lived every step of the loop."],
          ["The loop, not one feature", "Selling, payment and delivery as one flow is harder to copy than any single app."],
        ].map(([t, b]) => (
          <div key={t} className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
            <h3 className="t-lead font-semibold">{t}</h3>
            <p className="mt-2 text-slate2">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Founder() {
  return (
    <Section id="founder">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <Stagger className="lg:col-span-7">
          <Item className="flex items-center gap-4">
            {!FOUNDER.photo.placeholder && (
              <img src={FOUNDER.photo.value} alt={`${FOUNDER.name.value}, ${FOUNDER.role.value}`} width={72} height={72} loading="lazy" className="size-[72px] shrink-0 rounded-full object-cover object-top ring-4 ring-white" />
            )}
            <p className="leading-tight"><span className="block font-semibold text-night">{FOUNDER.name.value}</span><span className="t-small text-slate2">{FOUNDER.role.value}</span></p>
          </Item>
          <Item as="h2" className="mt-6 t-head max-w-[18ch]">Built by someone who ran the business first.</Item>
          <Item as="p" className="mt-5 font-semibold text-night max-w-[48ch]">Lost close to a million pesos on a system that was never delivered. Then learned to build it himself.</Item>
          <Item as="p" className="mt-3 t-lead text-slate2 max-w-[48ch]">{FOUNDER.short}</Item>
          <Item className="mt-8"><SecondaryLink to="/about">Read the founder's story</SecondaryLink></Item>
        </Stagger>
        <div className="lg:col-span-5 rounded-[24px] bg-tone p-6 sm:p-8">
          <dl className="space-y-4">
            {[
              ["Founder", `${FOUNDER.name.value}, ${FOUNDER.role.value}`],
              ["Company", `${COMPANY.legalName}, operating as ${COMPANY.brand}`],
              ["Base", COMPANY.base],
              ["First market", `Philippine MSMEs, starting in ${COMPANY.beachhead}`],
              ["Stage", "Preparing a seed round"],
            ].map(([k, val]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3">
                <dt className="text-slate2">{k}</dt>
                <dd className="font-semibold">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

function Merchants() {
  const previews = PRODUCTS.filter((p) => p.preview);
  return (
    <section id="contact" className="bg-white scroll-mt-40">
      <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <p className="t-lead font-semibold max-w-[34ch]">Merchant or partner? Try a live tool or write to us.</p>
        <div className="flex flex-wrap items-center gap-2">
          {previews.map((p) => (
            <a key={p.key} href={p.preview} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-tone px-4 py-2 font-semibold transition-[transform,background-color,color] duration-200 hover:bg-night hover:text-white active:scale-[0.97]">
              {p.name} <ArrowUpRight size={15} />
            </a>
          ))}
          <a href={`mailto:${COMPANY.generalEmail}`} className="inline-flex items-center rounded-full ring-1 ring-tone-3 px-4 py-2 font-semibold transition-[transform,background-color] duration-200 hover:bg-tone active:scale-[0.97]">{COMPANY.generalEmail}</a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageShell>
      <HomeHero />
      <Problem />
      <Founder />
      <Focus />
      <Ecosystem />
      <Competition />
      <Opportunity />
      <Status />
      <InvestorCta />
      <Merchants />
    </PageShell>
  );
}
