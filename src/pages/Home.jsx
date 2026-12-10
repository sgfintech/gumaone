import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import AppWheel from "@/components/home/AppWheel";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, PrimaryLink, SecondaryLink, InvestorCta } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import OrderStory from "@/components/home/OrderStory";
import { COMPANY, PRODUCTS, STATUS_TODAY, DTI_URL } from "@/lib/company";
import { APPS, MARQUEE_LOGOS, STATUS as APP_STATUS } from "@/lib/apps";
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
            <span className="block">Nine intelligent tools. One owner in charge.</span>
          </motion.h1>
          <motion.p {...fade(0.12)} className="mt-5 font-spartan font-bold text-[clamp(1.25rem,1rem+1vw,1.75rem)] leading-tight tracking-[-0.01em]">
            <span className="text-night whitespace-nowrap">All-in-one.</span> <span className="text-leaf whitespace-nowrap">AI-powered.</span> <span className="text-[#1D6FA3] whitespace-nowrap">Human-led.</span>
          </motion.p>
          <motion.p {...fade(0.18)} className="mt-4 t-lead text-night max-w-[44ch]">
            The business optimization system for Philippine small businesses: smart tools for every job, from getting found to bringing customers back, built to work as one. AI does the busywork. You keep the business, and grow it.
          </motion.p>
          <motion.dl {...fade(0.24)} className="mt-7 grid grid-cols-3 max-w-[30rem] divide-x divide-tone-3 rounded-2xl bg-white/80 ring-1 ring-tone-3">
            {[
              [String(PRODUCTS.filter((p) => p.stage === "live").length), "tools live today"],
              [String(PRODUCTS.filter((p) => p.stage === "mvp").length), "tools in MVP stage"],
              ["1.1M", "MSMEs in our first market"],
            ].map(([n, label]) => (
              <div key={label} className="px-4 py-3 flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[13px] leading-snug text-slate2">{label}</dt>
                <dd className="font-spartan font-bold text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none text-night">{n}</dd>
              </div>
            ))}
          </motion.dl>
          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink to="/investors">See the investor case</PrimaryLink>
            <SecondaryLink to="/ecosystem">How GUMA OS works</SecondaryLink>
          </motion.div>
          <motion.p {...fade(0.36)} className="mt-8 t-small text-slate2">
            GUMA OS is built by {COMPANY.brand} in Porac, Pampanga, starting with micro and small businesses in {COMPANY.beachhead} (MSME count: <a href={DTI_URL} target="_blank" rel="noopener" className="underline underline-offset-4">DTI, 2022</a>).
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
      lead="Today it runs on four chats, a notebook and Liza's memory. Follow her day, and the cycle around it, through GUMA OS instead."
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
      title="Nine intelligent tools, one business optimization system."
      lead="Each tool is useful on its own. GUMA OS is the AI layer designed to connect them, so a business never has to enter the same customer, product or order twice, and the owner stays in charge of every decision."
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
  { title: "Enter free", body: "A free business website through GumaWeb, or a free Guma Kart store. No upfront cost for the merchant." },
  { title: "Adopt more", body: "As the business grows it adds payments, printing, delivery, AI and insights, each easier to start because the business is already set up." },
  { title: "Earn across the ecosystem", body: "Subscriptions for software, small fees on orders, print jobs and deliveries, and usage-based AI. One merchant, several revenue lines." },
];

function Opportunity() {
  return (
    <Section
      id="opportunity"
      tone="night"
      eyebrow="The commercial opportunity"
      title="Start with one. Add the rest."
      lead="Every tool a merchant adopts adds revenue and makes leaving harder. Every new tool can reuse what the others have built. That is what makes one system worth more than the same tools sold separately."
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
      title="What is built, and what comes next."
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

/* Apps planned to plug into GUMA OS after the nine tools. Shown here, not in the hero picture. */
const NEXT_KEYS = ["gumaprint", "gumadial", "abios", "rektafuel", "solarekta", "rekta", "seafoodsgo", "farmmer", "gumalo"];

function NextApps() {
  const next = NEXT_KEYS.map((k) => APPS.find((a) => a.key === k)).filter(Boolean);
  return (
    <Section
      id="next"
      eyebrow="On the waitlist"
      title="Next on GUMA OS."
      lead={`${next.length} more apps are designed to plug into GUMA OS once the core is proven. They are in development or planned, not yet available.`}
    >
      <ul className="mt-12 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-3">
        {next.map((a) => (
          <li key={a.key}>
            <Link
              to={`/apps/${a.key}`}
              className="group flex h-full flex-col gap-4 rounded-[20px] bg-tone p-5 ring-1 ring-tone-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(15,47,81,0.35)]"
            >
              <span className="flex h-10 items-center">
                {MARQUEE_LOGOS[a.key] ? (
                  <img src={MARQUEE_LOGOS[a.key]} alt={a.name} loading="lazy" className="max-h-10 w-auto max-w-[180px] object-contain object-left" />
                ) : (
                  <span className="font-semibold">{a.name}</span>
                )}
              </span>
              <span className="mt-auto flex flex-wrap items-center justify-between gap-2">
                <span className="t-small text-slate2">{a.categoryLabel}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-night">{APP_STATUS[a.status]?.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Founder() {
  return (
    <Section id="founder" tone="tone">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <Stagger className="lg:col-span-7">
          <Item as="h2" className="t-head max-w-[18ch]">Built by people who ran the business first.</Item>
          <Item as="p" className="mt-5 t-lead text-slate2 max-w-[48ch]">
            The founding team ran a print shop and sold on Facebook for twelve years in Pampanga before building these products. GUMA comes from problems they lived: orders lost in Messenger, payments chased by text, riders who never reach the barangay.
          </Item>
          <Item className="mt-8"><SecondaryLink to="/about">About the company and founder</SecondaryLink></Item>
        </Stagger>
        <div className="lg:col-span-5 rounded-[24px] bg-white p-6 sm:p-8">
          <dl className="space-y-4">
            {[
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
      <Ecosystem />
      <Opportunity />
      <Status />
      <NextApps />
      <Founder />
      <InvestorCta />
      <Merchants />
    </PageShell>
  );
}
