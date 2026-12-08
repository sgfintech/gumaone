import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Photo from "@/components/home/Photo";
import { PayongClipDefs, PayongMark, Stagger, Item } from "@/components/home/Payong";
import { APPS, CORE_APPS, UPCOMING_APPS, MARQUEE_LOGOS } from "@/lib/apps";
import { PHOTOS } from "@/lib/photos";

/*
  Investor page. Every number here is either from our own app registry or
  cited public data (DTI / PSA). No traction, revenue or forecasts are claimed.
*/
const IR = "ceo@sggwebs.com";
const mail = (subject) => `mailto:${IR}?subject=${encodeURIComponent(subject)}`;
const DTI_URL = "https://dti.gov.ph/resources/msme-statistics";

/* Latest published MSME counts per market (millions). Definitions and years differ by country. */
const MARKETS = [
  { country: "Philippines", n: 1.1, count: "1.1M", home: true, why: "Home market. Our apps are live here today.", source: "DTI / PSA, 2022", url: DTI_URL },
  { country: "Indonesia", n: 64, count: "64M", why: "The region’s largest base of micro sellers, already selling through chat and e-wallets.", source: "Ministry of Cooperatives & SMEs, 2023", url: "https://databoks.katadata.co.id/en/energy/statistics/96a92a1d36ee7fe/data-check-gibran-claims-indonesia-has-64-million-msmes-is-it-true" },
  { country: "Thailand", n: 3.2, count: "3.2M", why: "Dense SME base with heavy motorbike delivery and social selling.", source: "OSMEP, 2022", url: "https://statista.com/statistics/1337417/thailand-number-of-msmes" },
  { country: "Taiwan", n: 1.67, count: "1.67M", why: "Mature SME economy and one of the largest Filipino worker communities abroad.", source: "MOEA SME White Paper, 2023", url: "https://fwnews.com.tw/there-are-1-67-million-small-and-medium-sized-enterprises-and-nearly-58-of-them-employ-migrant-workers/" },
  { country: "Malaysia", n: 1.1, count: "1.1M", why: "Similar retail and delivery patterns, plus a large Filipino community.", source: "DOSM, 2023", url: "https://dosm.gov.my/portal-main/release-content/micro-small--medium-enterprises-msmes-performance-2023" },
  { country: "Singapore", n: 0.34, count: "340K", why: "Regional hub for partners and capital, with a large Filipino workforce.", source: "SingStat, 2023", url: "https://www.singstat.gov.sg/modules/infographics/singapore-enterprise-landscape" },
];
const TAM_M = Math.round(MARKETS.reduce((t, m) => t + m.n, 0));

const ROADMAP = [
  {
    when: "Now",
    title: "Philippines",
    body: "Prove the full loop with Filipino merchants, riders and families: sell, get paid, deliver, sell again.",
    apps: "Guma Kart, Kuya Eddie, PrintAir live or in beta",
  },
  {
    when: "Next",
    title: "Southeast Asia and Taiwan",
    body: "Software that needs no local supply travels first. Kuya Eddie follows the Filipino communities already living in Singapore, Malaysia and Taiwan.",
    apps: "Veyron POS, GumaPrint, GUMAweb, AI Studio, GumaDial, Kuya Eddie",
  },
  {
    when: "Later, if it earns it",
    title: "Europe",
    body: "Europe has about 33 million SMEs (Eurostat). Our software-only apps could serve them without building local logistics, alongside Filipino communities in Europe.",
    apps: "AI Studio, GUMAweb, GumaDial, Veyron POS",
  },
];

const live = APPS.filter((a) => a.status === "live" || a.status === "beta");

const REASONS = [
  {
    title: "One engine, many apps",
    body: "Account, payments, AI and delivery are built once and shared. Each new app starts with all of it, so launching the next one should cost less than the last, and customers of one app are already signed in to the rest.",
  },
  {
    title: "Built by people who did the work",
    body: "The team ran a print shop and sold on Facebook for twelve years before writing these apps. The products come from problems we had ourselves, not from a market report.",
  },
  {
    title: "Provincial first",
    body: "We are based in Porac, Pampanga, and start where national platforms are thinnest: provincial merchants, riders and the OFW families who support them.",
  },
];

const REVENUE = [
  ["Transaction fees", "A small share of completed orders, bookings and deliveries."],
  ["Subscriptions", "Monthly plans for merchant tools such as POS, print management and AI assistants."],
  ["Value-added services", "Delivery, payments and promoted placement, priced per use."],
];

const MILESTONES = [
  "Prove demand in priority marketplace and service pilots",
  "Bring producers, merchants and service providers on board with direct customer access",
  "Raise conversion, fulfilment and merchant productivity with practical AI tools",
  "Report completed transactions, repeat usage, seller earnings and contribution margin",
];

const PATHS = [
  {
    who: "Angel investors",
    body: "We are exploring a ₱5 million seed round. Talk directly with the founder about the roadmap, proposed allocation and milestones.",
    cta: "Discuss the seed round",
    subject: "Guma One seed round: angel investor",
  },
  {
    who: "Institutional investors",
    body: "Funds, corporates and development partners can request the investor brief and a diligence pack covering the company, products and plan.",
    cta: "Request the diligence pack",
    subject: "Guma One: institutional investor brief request",
  },
  {
    who: "Individual investors",
    body: "We are not offering shares to the public today. Register your interest and we will contact you only if a compliant opportunity opens, such as a registered crowdfunding round.",
    cta: "Register your interest",
    subject: "Guma One: individual investor interest",
  },
];

const PIPELINE = [
  { label: "Live or in beta", keys: ["live", "beta"] },
  { label: "In development", keys: ["building"] },
  { label: "Coming soon", keys: ["soon"] },
];

function AppChip({ app }) {
  const logo = MARQUEE_LOGOS[app.key];
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-night/5">
      <span className="flex items-center h-9 min-w-0">
        {logo ? <img src={logo} alt={app.name} loading="lazy" className="max-h-9 max-w-[140px] w-auto object-contain" /> : <span className="font-semibold text-night">{app.name}</span>}
      </span>
      <span className="t-small text-slate2 text-right truncate">{app.categoryLabel}</span>
    </li>
  );
}

export default function Investors() {
  return (
    <div className="g1 min-h-screen bg-white text-night overflow-x-hidden">
      <PayongClipDefs />
      <Navbar />
      <main>
        {/* 1. The pitch, and the facts beside it */}
        <section className="pt-20">
          <div className="max-w-7xl mx-auto px-6 pt-14 lg:pt-20 pb-20 lg:pb-28 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            <Stagger className="lg:col-span-7">
              <Item as="p" className="font-semibold text-sunink">For investors</Item>
              <Item as="h1" className="mt-4 t-display lg:!text-[clamp(3rem,1.4rem+3.4vw,5rem)] max-w-[18ch]">
                The engine for Southeast Asia’s small businesses, starting at home.
              </Item>
              <Item as="p" className="mt-8 t-lead max-w-[38ch]">
                Guma One is seven core apps being built on one shared engine: account, payments, AI and local delivery. We are proving it with Filipino merchants first, then taking it to the region’s ~{TAM_M} million small businesses.
              </Item>
              <Item className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href={mail("Guma One investor brief request")} className="group inline-flex items-center gap-2 rounded-full bg-sunink text-white px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:scale-[0.98]">
                  Request the investor brief <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a href="#ways-to-invest" className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night transition-colors">
                  Ways to invest
                </a>
              </Item>
            </Stagger>

            <Stagger className="lg:col-span-5">
              <Item as="dl" className="rounded-[24px] bg-tone p-7 sm:p-9 divide-y divide-tone-3">
                {[
                  ["Stage", "Seed. Exploring a ₱5 million round"],
                  ["Portfolio", `${CORE_APPS.length} core apps, ${live.length} live or in beta today; ${UPCOMING_APPS.length} more in the works`],
                  ["Live now", live.map((a) => a.name).join(", ")],
                  ["Market", `~${TAM_M}M MSMEs across six Asian markets; 1.1M serviceable today`],
                  ["Business model", "Transaction fees, subscriptions and value-added services"],
                  ["Company", "SGG IT Services, Porac, Pampanga"],
                ].map(([k, v]) => (
                  <div key={k} className="py-4 first:pt-0 last:pb-0 grid grid-cols-[7.5rem_1fr] gap-4">
                    <dt className="t-small text-slate2 pt-0.5">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </Item>
            </Stagger>
          </div>
        </section>

        {/* 2. The market: TAM / SAM / SOM, counted in businesses, every figure sourced */}
        <section id="market" className="bg-night text-white scroll-mt-24">
          <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <Stagger className="lg:grid lg:grid-cols-12 lg:gap-10 items-end">
              <Item as="h2" className="lg:col-span-7 t-head max-w-[15ch]">Built in the Philippines. Sized for the region.</Item>
              <Item as="p" className="lg:col-span-5 mt-6 lg:mt-0 text-haze max-w-[44ch]">
                Small businesses across Southeast Asia and Taiwan share the same habits: orders taken in chat, payment by e-wallet, delivery by motorbike. An engine that works for a seller in Pampanga can be adapted for a seller in Surabaya or Kaohsiung.
              </Item>
            </Stagger>

            <div className="mt-16 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              {/* nested circles: TAM holds SAM holds SOM */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto w-full max-w-[420px] aspect-square" aria-hidden="true">
                  <div className="absolute inset-0 rounded-full bg-night-2 ring-1 ring-white/10" />
                  <div className="absolute rounded-full bg-sunink" style={{ inset: "30%" }} />
                  <div className="absolute rounded-full bg-sun" style={{ inset: "43%" }} />
                  <span className="absolute left-1/2 top-[11%] -translate-x-1/2 font-semibold text-white/80">TAM</span>
                  <span className="absolute left-1/2 top-[33%] -translate-x-1/2 font-semibold text-white">SAM</span>
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 t-small font-bold text-night">SOM</span>
                </div>
              </div>
              <Stagger as="dl" className="lg:col-span-7 space-y-9">
                <Item className="grid sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-2">
                  <dt>
                    <span className="block t-small font-semibold text-haze">TAM · total addressable</span>
                    <span className="block display t-head text-white">~{TAM_M}M</span>
                  </dt>
                  <dd className="text-haze sm:pt-6">Micro, small and medium businesses across our six target markets: the Philippines, Indonesia, Thailand, Taiwan, Malaysia and Singapore.</dd>
                </Item>
                <Item className="grid sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-2">
                  <dt>
                    <span className="block t-small font-semibold text-haze">SAM · serviceable today</span>
                    <span className="block display t-head text-mango">1.1M</span>
                  </dt>
                  <dd className="text-haze sm:pt-6">Philippine MSMEs, the market our apps are built and run for now: Filipino-first, local payments, local delivery.</dd>
                </Item>
                <Item className="grid sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-2">
                  <dt>
                    <span className="block t-small font-semibold text-haze">SOM · first to win</span>
                    <span className="block display t-lead text-sun mt-2">Set by pilots</span>
                  </dt>
                  <dd className="text-haze sm:pt-6">The merchants we can realistically serve first, starting close to our base in Pampanga. Targets are set from pilot results and shared in the investor brief, not guessed here.</dd>
                </Item>
              </Stagger>
            </div>

            {/* the six markets, with sources */}
            <div className="mt-20 overflow-x-auto -mx-6 px-6">
              <table className="w-full min-w-[640px] text-left">
                <caption className="sr-only">Number of small and medium businesses by market</caption>
                <thead>
                  <tr className="t-small text-haze border-b border-white/15">
                    <th scope="col" className="py-3 pr-6 font-semibold">Market</th>
                    <th scope="col" className="py-3 pr-6 font-semibold text-right">MSMEs</th>
                    <th scope="col" className="py-3 pr-6 font-semibold">Why it matters to Guma One</th>
                    <th scope="col" className="py-3 font-semibold">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKETS.map((m) => (
                    <tr key={m.country} className="border-b border-white/10 align-baseline">
                      <th scope="row" className="py-4 pr-6 font-semibold whitespace-nowrap">
                        {m.country}
                        {m.home && <span className="ml-2 rounded-full bg-sun text-night px-2 py-0.5 text-[12px] font-bold align-middle">Home</span>}
                      </th>
                      <td className="py-4 pr-6 text-right font-spartan font-bold t-lead tabular-nums">{m.count}</td>
                      <td className="py-4 pr-6 text-haze">{m.why}</td>
                      <td className="py-4 t-small whitespace-nowrap">
                        <a href={m.url} target="_blank" rel="noopener" className="underline underline-offset-4 text-haze hover:text-white">{m.source}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 t-small text-haze max-w-[80ch]">
                Counts come from each government’s latest published figures, so years and definitions differ. Indonesia’s total is mostly micro businesses. TAM is a count of businesses, not a revenue projection.
              </p>
            </div>
          </div>
        </section>

        {/* 2b. Where we go after the Philippines */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <Stagger className="lg:grid lg:grid-cols-12 lg:gap-10 items-end">
              <Item as="h2" className="lg:col-span-6 t-head max-w-[13ch]">Philippines first. Then the region.</Item>
              <Item as="p" className="lg:col-span-6 mt-6 lg:mt-0 max-w-[46ch]">
                Expansion follows evidence. Each step starts only once the one before it shows real transactions and healthy unit economics.
              </Item>
            </Stagger>
            <Stagger as="ol" className="mt-14 grid md:grid-cols-3 gap-5">
              {ROADMAP.map((r, i) => (
                <Item as="li" key={r.title} className={`rounded-[24px] p-7 sm:p-8 ${i === 0 ? "bg-night text-white" : "bg-tone"}`}>
                  <p className={`t-small font-semibold ${i === 0 ? "text-sun" : "text-sunink"}`}>{r.when}</p>
                  <h3 className="mt-3 t-lead">{r.title}</h3>
                  <p className={`mt-3 ${i === 0 ? "text-haze" : ""}`}>{r.body}</p>
                  <p className={`mt-5 t-small font-semibold ${i === 0 ? "text-white" : "text-night"}`}>{r.apps}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </section>

        {/* 3. Why this team and this model */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <Stagger className="max-w-3xl">
              <Item as="h2" className="t-head">Why Guma One.</Item>
            </Stagger>
            <Stagger className="mt-14 grid md:grid-cols-3 gap-x-10 gap-y-12">
              {REASONS.map((r) => (
                <Item key={r.title}>
                  <PayongMark className="w-10" />
                  <h3 className="mt-5 t-lead">{r.title}</h3>
                  <p className="mt-3 max-w-[38ch]">{r.body}</p>
                </Item>
              ))}
            </Stagger>
          </div>
        </section>

        {/* 4. The portfolio by stage, straight from the app registry */}
        <section className="bg-tone">
          <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <Stagger className="lg:flex lg:items-end lg:justify-between lg:gap-10">
              <Item as="h2" className="t-head max-w-[14ch]">The portfolio, by stage.</Item>
              <Item as="p" className="mt-6 lg:mt-0 max-w-[40ch]">
                We scale what real transactions validate. Apps move from coming soon to live only when there is demand to serve.
              </Item>
            </Stagger>
            <div className="mt-14 grid lg:grid-cols-3 gap-8">
              {PIPELINE.map(({ label, keys }) => {
                const apps = APPS.filter((a) => keys.includes(a.status));
                return (
                  <div key={label}>
                    <h3 className="flex items-baseline justify-between font-semibold">
                      {label} <span className="t-small text-slate2 font-normal">{apps.length} apps</span>
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {apps.map((a) => <AppChip key={a.key} app={a} />)}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Money in, and what the seed round has to prove */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid lg:grid-cols-2 gap-16 lg:gap-12">
            <Stagger>
              <Item as="h2" className="t-head max-w-[12ch]">How it makes money.</Item>
              <Item as="dl" className="mt-10 space-y-7">
                {REVENUE.map(([k, v]) => (
                  <div key={k} className="border-t-2 border-tone-3 pt-5">
                    <dt className="t-lead font-semibold">{k}</dt>
                    <dd className="mt-1.5 text-slate2 max-w-[44ch]">{v}</dd>
                  </div>
                ))}
              </Item>
            </Stagger>
            <Stagger>
              <Item as="h2" className="t-head max-w-[14ch]">What the seed round proves.</Item>
              <Item as="ol" className="mt-10 space-y-5">
                {MILESTONES.map((m, i) => (
                  <li key={m} className="grid grid-cols-[2.5rem_1fr] gap-3 items-baseline">
                    <span className="font-spartan font-bold text-sunink t-lead">{i + 1}</span>
                    <span className="font-semibold">{m}</span>
                  </li>
                ))}
              </Item>
              <Item as="p" className="mt-8 t-small text-slate2 max-w-[48ch]">
                The roadmap, proposed allocation of funds and measurable milestones are in the investor brief.
              </Item>
            </Stagger>
          </div>
        </section>

        {/* 6. One door per kind of investor */}
        <section id="ways-to-invest" className="bg-white px-3 md:px-5 scroll-mt-24">
          <div className="bg-leaf-soft">
            <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
              <Stagger className="lg:grid lg:grid-cols-12 lg:gap-10 items-end">
                <Item as="h2" className="lg:col-span-6 t-head max-w-[13ch]">Ways to invest.</Item>
                <Item as="p" className="lg:col-span-6 mt-6 lg:mt-0 max-w-[44ch]">
                  Whether you write angel cheques, manage a fund or want to back a Filipino company as an individual, start with a conversation.
                </Item>
              </Stagger>
              <Stagger className="mt-14 grid md:grid-cols-3 gap-5">
                {PATHS.map((p) => (
                  <Item key={p.who} as="article" className="flex flex-col rounded-[24px] bg-white p-7 sm:p-8">
                    <h3 className="t-lead">{p.who}</h3>
                    <p className="mt-3 flex-1">{p.body}</p>
                    <a href={mail(p.subject)} className="group mt-8 inline-flex items-center gap-2 self-start rounded-full bg-night text-white px-5 py-3 font-semibold transition-[transform,background-color] duration-200 hover:bg-sunink hover:-translate-y-0.5">
                      {p.cta} <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Item>
                ))}
              </Stagger>
              <div className="mt-14 grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 hidden md:block">
                  <Photo src={PHOTOS.cart.src} alt={PHOTOS.cart.alt} shape="payong" className="w-full max-w-[360px] aspect-[5/4]" />
                </div>
                <div className="md:col-span-7">
                  <p className="t-lead font-semibold max-w-[34ch]">Prefer to talk first? Write to the founder directly.</p>
                  <a href={mail("Guma One investor conversation")} className="mt-4 inline-flex items-center gap-2 font-semibold text-sunink hover:text-night">
                    <Mail size={18} /> {IR}
                  </a>
                  <p className="mt-10 t-small text-slate2 max-w-[62ch]">
                    This page describes strategy and planned products. It is not verified revenue, traction or a financial forecast, and it is not an offer to sell or a solicitation to buy securities. Any financing is subject to due diligence, definitive agreements and applicable Philippine law.
                  </p>
                  <Link to="/" className="mt-6 inline-block t-small font-semibold underline underline-offset-4 hover:text-sunink">Back to the home page</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
