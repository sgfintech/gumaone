import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import AppWheel from "@/components/home/AppWheel";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, PrimaryLink, SecondaryLink, InvestorCta } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import { COMPANY, PRODUCTS, STATUS_TODAY, DTI_URL } from "@/lib/company";

const EASE = [0.23, 1, 0.32, 1];
const fade = (d) => ({ initial: { opacity: 0, transform: "translateY(12px)" }, animate: { opacity: 1, transform: "translateY(0px)" }, transition: { delay: d * 0.75, duration: 0.6, ease: EASE } });

function HomeHero() {
  return (
    <section className="relative isolate bg-white overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-white/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-white lg:from-[30%] lg:via-white/70 lg:via-[48%] lg:to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 pt-10 lg:pt-16 pb-20 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-6">
          <motion.p {...fade(0)} className="inline-flex flex-wrap items-center gap-x-2 rounded-full bg-night px-4 py-2 text-[14px] text-white">
            <span className="font-spartan font-bold">GUMA OS</span>
            <span className="text-haze">SMB Digital Operating Ecosystem</span>
          </motion.p>
          <motion.h1 {...fade(0.08)} className="mt-7 t-display lg:!text-[clamp(2.4rem,1.1rem+2.3vw,3.3rem)] max-w-[21ch]">
            <span className="block">One connected ecosystem.</span>
            <span className="block text-sunink">Every business operation working together.</span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-7 t-lead text-night max-w-[44ch]">
            Guma One is building GUMA OS: eight apps for getting found, selling, getting paid, printing, delivery and business insight, designed to work as one system for Philippine small businesses. A business starts with the app it needs and adds the rest as it grows.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink to="/investors">See the investor case</PrimaryLink>
            <SecondaryLink to="/ecosystem">How GUMA OS works</SecondaryLink>
          </motion.div>
          <motion.p {...fade(0.32)} className="mt-8 t-small text-slate2">
            Starting with micro and small businesses in {COMPANY.beachhead}, from Porac, Pampanga.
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

const TOOLS = [
  ["Orders", "Taken in Messenger and Viber chats", "Guma Kart"],
  ["Website", "None, or a page nobody can find", "GumaWeb"],
  ["Payments", "GCash screenshots checked one by one", "GumaPay"],
  ["Printing", "Phone calls to print shops", "PrintAir"],
  ["Delivery", "A rider found by text", "BayanGo"],
  ["Marketing and replies", "Done late at night, if at all", "Guma AI Studio"],
  ["Knowing how the business is doing", "Guesswork at the end of the month", "GumaPulse"],
];

function Problem() {
  return (
    <Section
      id="problem"
      tone="tone"
      eyebrow="The problem"
      title="A small business runs on tools that do not talk to each other."
      lead="The owner retypes the same order in three places, loses track of who paid and cannot see which customers come back. Software that fixes this exists, but it is built for bigger firms and sold one tool at a time."
    >
      <div className="mt-12 overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
        <div className="hidden sm:grid grid-cols-[1fr_1.3fr_1fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold uppercase tracking-[0.06em] text-slate2">
          <span>Business job</span><span>How it is done today</span><span>In GUMA OS</span>
        </div>
        <ul>
          {TOOLS.map(([job, today, app]) => (
            <li key={job} className="grid sm:grid-cols-[1fr_1.3fr_1fr] gap-1 sm:gap-4 px-6 py-4 border-t border-tone-2 first:border-t-0">
              <span className="font-semibold">{job}</span>
              <span className="text-slate2">{today}</span>
              <span className="font-semibold text-sunink">{app}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Ecosystem() {
  return (
    <Section
      id="ecosystem"
      eyebrow="What GUMA is building"
      title="Eight products, one operating ecosystem."
      lead="Each product is useful on its own. GUMA OS is the layer designed to connect them, so a business never has to enter the same customer, product or order twice."
    >
      <EcosystemFlow />
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <PrimaryLink to="/apps">See all eight products</PrimaryLink>
        <SecondaryLink to="/ecosystem">How the ecosystem works</SecondaryLink>
      </div>
    </Section>
  );
}

const MODEL = [
  { n: "01", title: "Enter free", body: "A free business website through GumaWeb, or a free Guma Kart store. No upfront cost for the merchant." },
  { n: "02", title: "Adopt more", body: "As the business grows it adds payments, printing, delivery, AI and insights, each easier to start because the business is already set up." },
  { n: "03", title: "Earn across the ecosystem", body: "Subscriptions for software, small fees on orders, print jobs and deliveries, and usage-based AI. One merchant, several revenue lines." },
];

function Opportunity() {
  return (
    <Section
      id="opportunity"
      tone="night"
      eyebrow="The commercial opportunity"
      title="Enter with one product. Grow into the ecosystem."
      lead="Every product a merchant adopts adds revenue and makes leaving harder. Every new product can reuse what the others have built. That is what makes an ecosystem worth more than the same apps sold separately."
    >
      <div className="mt-12 grid md:grid-cols-3 gap-4">
        {MODEL.map((m) => (
          <div key={m.n} className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
            <p className="font-spartan font-bold text-sun-2">{m.n}</p>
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
      <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PRODUCTS.map((p) => (
          <li key={p.key} className="flex items-center justify-between gap-3 rounded-2xl ring-1 ring-tone-3 px-4 py-3">
            <span className="flex items-center gap-3 font-semibold"><img src={p.icon} alt="" className="w-8 h-8 rounded-lg" loading="lazy" />{p.name}</span>
            <StageBadge stage={p.stage} className="!text-[12px] !px-2" />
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
          <Item as="p" className="t-small font-bold uppercase tracking-[0.08em] text-sunink">Who is behind it</Item>
          <Item as="h2" className="mt-3 t-head max-w-[18ch]">Built by people who ran the business first.</Item>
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
        <p className="t-lead font-semibold max-w-[34ch]">Merchant or partner? Try a public preview or write to us.</p>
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
      <Founder />
      <InvestorCta />
      <Merchants />
    </PageShell>
  );
}
