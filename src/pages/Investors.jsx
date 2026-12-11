import React from "react";
import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, Placeholder, PrimaryLink, SecondaryLink } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import InquiryForm from "@/components/site/InquiryForm";
import MarketFunnel from "@/components/site/MarketFunnel";
import { COMPANY, FOUNDER, PRODUCTS, CORE_TOOLS, ADDON_TOOLS, STATUS_TODAY, DTI_URL } from "@/lib/company";

/*
  The investor landing page, in the order an investor asks the questions.
  Every number is cited public data, except the TAM/SAM/SOM revenue potential, which is
  labelled illustrative. No traction, revenue, valuation, raise amount
  or terms are published: those go in the investor brief once the founders confirm them.
*/

/* Latest published MSME counts per market. Definitions and years differ by country. */
const MARKETS = [
  { country: "Philippines", count: "1.1M", role: "First market. Beachhead in Central Luzon.", source: "DTI / PSA, 2022", url: DTI_URL },
  { country: "Indonesia", count: "64M", role: "Largest base of micro sellers in the region.", source: "Ministry of Cooperatives & SMEs, 2023", url: "https://databoks.katadata.co.id/en/energy/statistics/96a92a1d36ee7fe/data-check-gibran-claims-indonesia-has-64-million-msmes-is-it-true" },
  { country: "Thailand", count: "3.2M", role: "Dense SME base, social selling and motorbike delivery.", source: "OSMEP, 2022", url: "https://statista.com/statistics/1337417/thailand-number-of-msmes" },
  { country: "Vietnam", count: "1M+", role: "Fast-growing base of new businesses; formal firms only, household businesses not counted.", source: "National Statistics Office via VietNamNet", url: "https://vietnamnet.vn/en/more-than-1-million-businesses-nationwide-in-operation-2482615.html" },
  { country: "Malaysia", count: "1.1M", role: "Similar retail and delivery patterns.", source: "DOSM, 2023", url: "https://dosm.gov.my/portal-main/release-content/micro-small--medium-enterprises-msmes-performance-2023" },
  { country: "Singapore", count: "340K", role: "Regional hub for partners and capital.", source: "SingStat, 2023", url: "https://www.singstat.gov.sg/modules/infographics/singapore-enterprise-landscape" },
];

const NAV = [
  ["proposition", "Proposition"], ["market", "Market"], ["why-now", "Why now"], ["building", "What we build"],
  ["products", "Tools"], ["connect", "How they connect"], ["different", "Differentiation"], ["model", "Revenue model"],
  ["expansion", "Expansion"], ["status", "Status"], ["team", "Team"], ["milestones", "Milestones"], ["risks", "Risks"], ["contact", "Contact"],
];

const WHY_NOW = [
  ["Selling has already moved into chat", "Philippine small businesses already take orders in Messenger and accept e-wallet payments. The habit exists; the connected tools do not."],
  ["AI has become affordable at micro-business prices", "Writing posts, answering customers and suggesting reorders used to need staff. AI makes it possible for a sari-sari store or a print shop."],
  ["Provincial markets are underserved", "National platforms concentrate on big cities. Provincial merchants, riders and suppliers are the gap GUMA starts from."],
];

const COMPARE = [
  { alt: "Marketplaces (for example Shopee, Lazada)", gives: "Traffic and payments", gap: "The platform owns the customer relationship and sets the fees. No tools for the counter, print or local delivery." },
  { alt: "Global SaaS (for example Shopify, Square)", gives: "Strong single tools", gap: "Priced and built for larger businesses, one function at a time, with little provincial or Filipino-language fit." },
  { alt: "Single-purpose local apps (POS, delivery, print)", gives: "One job done well", gap: "Each needs its own sign-up and data entry. Nothing connects them." },
  { alt: "Do it yourself (chat, personal e-wallet, notebook)", gives: "Free and familiar", gap: "Everything is retyped, nothing is tracked and growth stalls at what the owner can remember." },
];

const EDGES = [
  ["One ecosystem, not one tool", "A merchant can start anywhere and grow into the rest without starting over. Competitors sell one function."],
  ["A free way in", "GumaWeb's free business website and a free Guma Kart store lower the cost of acquiring a merchant to near zero."],
  ["Built for provincial Philippine businesses", "Filipino and Taglish workflows, local payment habits and delivery outside the big cities."],
  ["Founders from the customer's world", "Twelve years running a print shop and selling online. The products come from lived problems."],
];

const REVENUE = [
  ["Free entry", "Business website, basic store, quotes.", "Acquisition. Brings merchants in at no cost.", "Planned"],
  ["Software subscriptions", "Premium store and website tools, GumaAds and GumaPulse plans.", "Recurring revenue that grows with each product adopted.", "Proposed"],
  ["Transaction fees", "A small share of orders, print jobs, deliveries and payments processed through GumaPay's licensed partners.", "Revenue that grows with merchant sales volume.", "Proposed"],
  ["Usage-based AI", "Credits for AI video ads, posts and automation above a plan's allowance.", "High-margin usage revenue.", "Proposed"],
  ["Services and partners", "Setup and onboarding; payment and remittance revenue only through licensed partners.", "Higher-touch and partner revenue.", "Proposed"],
];

const EXPANSION = [
  ["Now", "Central Luzon", "Prove one complete business loop with pilot merchants near our base in Porac, Pampanga."],
  ["Next", "The Philippines", "Repeat the loop in other provinces once unit economics are healthy."],
  ["Later", "The rest of Southeast Asia", "Software that needs no local supply travels first. Expansion follows evidence, not ambition."],
];

const MILESTONES = [
  ["Prove the first business loop", "Pilot merchants in Central Luzon sell, get paid and deliver through GUMA products, with real transactions."],
  ["Launch the GumaWeb free-website programme", "With business verification, consent, correction and takedown built in before any site is published."],
  ["Connect the first two products", "One GUMA account and one customer record shared by two products, starting with Guma Kart."],
  ["Report the numbers that matter", "Active merchants, products per merchant, order volume, repeat purchases and contribution margin."],
];

const USE_OF_FUNDS = ["Product and engineering", "Merchant acquisition and onboarding", "Compliance, legal and partnerships", "Operations and support"];

const RISKS = [
  ["Focus", "Nine tools is a lot for an early team.", "Prove one loop with two or three tools first; the rest follow evidence."],
  ["Regulation", "Payments, stored value and remittance are regulated.", "GUMA will offer these only through licensed partners and claims no regulatory approval it does not hold."],
  ["Data and consent", "Pre-built business websites use public business data.", "Verification, consent, correction, suppression and takedown before launch."],
  ["Competition", "Large platforms could copy single features.", "Compete on the connected ecosystem and provincial reach, not on one feature."],
  ["Key person", "Execution depends heavily on the founder today.", "Seed funding builds the core team and documented processes."],
];

function Proposition() {
  return (
    <section id="proposition" className="bg-night text-white scroll-mt-40">
      <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-20 grid lg:grid-cols-12 gap-12 items-end">
        <Stagger className="lg:col-span-7">
          <Item as="h1" className="t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[20ch]">
            The investor case for GUMA OS.
          </Item>
          <Item as="p" className="mt-6 t-lead text-haze max-w-[50ch]">
            Guma One is building GUMA OS, an AI-powered, human-led business optimization system: nine intelligent tools, designed to work together, that let a micro or small business get found, sell, get paid, deliver, restock, market and bring customers back from one place, with the owner in charge. Merchants enter free with one tool and adopt more as they grow. Each tool adopted is another revenue line from the same customer.
          </Item>
          <Item className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink href="#contact" onDark>Request the investor brief</PrimaryLink>
            <SecondaryLink href="#contact" onDark>Book an introductory call</SecondaryLink>
          </Item>
        </Stagger>
        <dl className="lg:col-span-5 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/10">
          {[
            ["Category", COMPANY.category],
            ["First market", `Philippine MSMEs, ${COMPANY.beachhead} first`],
            ["Intelligent tools", `${PRODUCTS.length}: ${["live", "mvp", "development"].map((s) => [PRODUCTS.filter((p) => p.stage === s).length, s]).filter(([n]) => n).map(([n, s]) => `${n} ${s === "mvp" ? "in MVP stage" : s === "live" ? "live" : "in development"}`).join(", ")}`],
            ["Stage", "Preparing a seed round"],
          ].map(([k, v]) => (
            <div key={k} className="bg-night-2 p-5">
              <dt className="t-small text-haze">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PageNav() {
  return (
    <nav aria-label="On this page" className="sticky top-[120px] z-30 bg-white shadow-[0_10px_24px_-18px_rgba(15,47,81,0.35)]">
      <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-3 py-1.5 t-small font-semibold text-slate2 hover:bg-tone hover:text-night">{label}</a>
        ))}
      </div>
    </nav>
  );
}

export default function Investors() {
  return (
    <PageShell>
      <Proposition />
      <PageNav />

      <Section id="market" eyebrow="The problem and the market" title="Every tool works alone."
        lead="A typical micro business takes orders in chat, gets paid into a personal e-wallet, tracks stock in a notebook and finds a rider by text. Every step is manual and nothing connects. GUMA starts with the Philippines and is designed for markets across the region that work the same way.">
        <div className="mt-12 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Micro, small and medium businesses by market</caption>
            <thead className="bg-tone t-small text-slate2">
              <tr><th className="px-5 py-3 font-bold">Market</th><th className="px-5 py-3 font-bold">MSMEs</th><th className="px-5 py-3 font-bold">Relevance</th><th className="px-5 py-3 font-bold">Source</th></tr>
            </thead>
            <tbody>
              {MARKETS.map((m) => (
                <tr key={m.country} className="border-t border-tone-2">
                  <td className="px-5 py-3 font-semibold">{m.country}</td>
                  <td className="px-5 py-3 font-spartan font-bold">{m.count}</td>
                  <td className="px-5 py-3 text-slate2">{m.role}</td>
                  <td className="px-5 py-3"><a href={m.url} target="_blank" rel="noopener" className="t-small underline underline-offset-4">{m.source}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 t-small text-slate2 max-w-[70ch]">
          Counts of businesses from each government's latest published figures; years and definitions differ, and Indonesia's total is mostly micro businesses. Across all ten ASEAN countries the ASEAN Secretariat counts about 70 million MSMEs. These are counts, not revenue projections.
        </p>
        <MarketFunnel />
      </Section>

      <Section id="why-now" tone="tone" eyebrow="Why now" title="The habits exist. The system does not.">
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {WHY_NOW.map(([t, b]) => (
            <div key={t} className="rounded-[24px] bg-white p-6"><h3 className="t-lead font-semibold">{t}</h3><p className="mt-3 text-slate2">{b}</p></div>
          ))}
        </div>
      </Section>

      <Section id="building" eyebrow="What GUMA is building" title="GUMA OS, an SMB Digital Operating Ecosystem."
        lead="GUMA OS is the AI layer that coordinates a set of intelligent business tools. Its job is SMB Ecosystem Orchestration: one business identity, one customer record and orders that move between tools, so the business runs as one system instead of nine apps. It is not one giant app; each tool stays focused and can be adopted on its own, and the owner approves anything important." />

      <Section id="products" tone="tone" eyebrow="Nine intelligent tools" title="Nine tools designed. One loop proven first."
        lead="The seed round proves the core loop: sell on Guma Kart, get paid through GumaPay, deliver with BayanGo. The six add-on tools keep the business growing once the loop works.">
        {[["The core loop", CORE_TOOLS], ["Add-on tools", ADDON_TOOLS]].map(([heading, tools]) => (
          <div key={heading} className="mt-12 first:mt-12">
            <h3 className="font-spartan font-bold text-[1.375rem] text-night">{heading}</h3>
            <ul className="mt-4 grid md:grid-cols-2 gap-4">
              {tools.map((p) => (
                <li key={p.key} className="rounded-[24px] bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-4">
                      <img src={p.icon} alt="" className="w-12 h-12 shrink-0 rounded-xl" loading="lazy" />
                      <div className="min-w-0"><h4 className="t-lead font-semibold leading-tight">{p.name}</h4><p className="t-small text-sunink font-semibold">{p.function}</p></div>
                    </div>
                    <StageBadge stage={p.stage} className="!whitespace-normal text-right" />
                  </div>
                  <p className="mt-4">{p.purpose} {p.osRole}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-6"><SecondaryLink to="/apps">Customer, problem and role for each tool</SecondaryLink></p>
      </Section>

      <Section id="connect" eyebrow="How the products connect" title="Enter anywhere, grow into the rest.">
        <EcosystemFlow />
      </Section>

      <Section id="different" tone="tone" eyebrow="Competitive differentiation" title="Others sell one tool. GUMA connects the business.">
        <div className="mt-12 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <thead className="t-small text-slate2 bg-tone-2">
              <tr><th className="px-5 py-3 font-bold">Alternative</th><th className="px-5 py-3 font-bold">What it offers</th><th className="px-5 py-3 font-bold">What it leaves open</th></tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.alt} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-semibold">{c.alt}</td><td className="px-5 py-4">{c.gives}</td><td className="px-5 py-4 text-slate2">{c.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {EDGES.map(([t, b]) => (
            <div key={t} className="rounded-[24px] bg-white p-6"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-slate2">{b}</p></div>
          ))}
        </div>
        <p className="mt-4 t-small text-slate2 max-w-[70ch]">Defensibility has to be earned: shared merchant data, switching costs across products and local rider and supplier networks grow only as merchants adopt more than one product.</p>
      </Section>

      <Section id="model" eyebrow="Business and revenue model" title="One merchant, several revenue lines."
        lead="The model is land and expand: free entry, then subscriptions and fees as the merchant adopts more products. Revenue lines reinforce each other because they serve the same customer. All of it is proposed and still to be validated in pilots; no revenue is reported yet.">
        <div className="mt-12 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
          <table className="w-full min-w-[720px] text-left">
            <thead className="t-small text-slate2 bg-tone">
              <tr><th className="px-5 py-3 font-bold">Layer</th><th className="px-5 py-3 font-bold">What is sold</th><th className="px-5 py-3 font-bold">Why it matters</th><th className="px-5 py-3 font-bold">Status</th></tr>
            </thead>
            <tbody>
              {REVENUE.map(([l, w, y, s]) => (
                <tr key={l} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-semibold">{l}</td><td className="px-5 py-4">{w}</td><td className="px-5 py-4 text-slate2">{y}</td><td className="px-5 py-4 t-small font-semibold text-slate2">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="expansion" tone="tone" eyebrow="Initial market and expansion" title="Central Luzon first. Each step earns the next.">
        <ol className="mt-12 grid md:grid-cols-3 gap-4">
          {EXPANSION.map(([when, where, body]) => (
            <li key={where} className="rounded-[24px] bg-white p-6">
              <p className="font-spartan font-bold text-sunink">{when}</p>
              <h3 className="mt-2 t-lead font-semibold">{where}</h3>
              <p className="mt-2 text-slate2">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="status" eyebrow="Current company and product status" title="What exists today, and what does not.">
        <div className="mt-12 grid lg:grid-cols-2 gap-4">
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <h3 className="t-lead font-semibold">Built today</h3>
            <ul className="mt-5 space-y-3">{STATUS_TODAY.built.map((t) => <li key={t} className="flex gap-3"><Check size={20} className="shrink-0 mt-0.5 text-leaf" />{t}</li>)}</ul>
          </div>
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <h3 className="t-lead font-semibold">Not built yet</h3>
            <ul className="mt-5 space-y-3">{STATUS_TODAY.notYet.map((t) => <li key={t} className="flex gap-3"><Minus size={20} className="shrink-0 mt-0.5 text-slate2" />{t}</li>)}</ul>
          </div>
        </div>
        <p className="mt-4 t-small text-slate2">Stages: In market (publicly used and earning), Live · payments pending (publicly usable, payments and registration being completed), In pilot (a named pilot group), In development, Planned. No product is marked In market or In pilot until that use is confirmed.</p>
      </Section>

      <Section id="team" tone="tone" eyebrow="Founder and team" title="A founder who ran the business first.">
        <div className="mt-12 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-8">
            <p>{FOUNDER.oneLiner} GUMA comes from problems he lived: orders lost in Messenger, payments chased by text, and riders who never reach the barangay.</p>
            <dl className="mt-6 space-y-3">
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Founder</dt><dd className="font-semibold">{FOUNDER.name.placeholder || FOUNDER.role.placeholder ? <Placeholder>{FOUNDER.name.value}, {FOUNDER.role.value}</Placeholder> : `${FOUNDER.name.value}, ${FOUNDER.role.value}`}</dd></div>
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Background</dt><dd>{FOUNDER.credentials.placeholder ? <Placeholder>{FOUNDER.credentials.value}</Placeholder> : FOUNDER.credentials.value}</dd></div>
              {!FOUNDER.linkedin.placeholder && (
                <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Profile</dt><dd><a href={FOUNDER.linkedin.value} target="_blank" rel="noopener" className="font-semibold underline decoration-sun underline-offset-4">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
              )}
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Company</dt><dd className="font-semibold">{COMPANY.legalName} · {COMPANY.registration}</dd></div>
            </dl>
          </div>
          <div className="lg:col-span-5 rounded-[24px] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <p className="t-lead font-semibold">The seed round funds the core team: engineering, merchant operations and partnerships.</p>
            <SecondaryLink to="/about">Read the founder story</SecondaryLink>
          </div>
        </div>
      </Section>

      <Section id="milestones" eyebrow="Development priorities and funding milestones" title="What the seed round is for."
        lead="The raise amount and terms will be set from this milestone plan and shared in the investor brief. They are not published here.">
        <ol className="mt-12 grid md:grid-cols-2 gap-4">
          {MILESTONES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-tone p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-[24px] bg-tone p-6">
          <p className="font-semibold">Proposed use of funds, by category</p>
          <ul className="mt-3 flex flex-wrap gap-2">{USE_OF_FUNDS.map((u) => <li key={u} className="rounded-full bg-white px-4 py-2 t-small font-semibold">{u}</li>)}</ul>
          <p className="mt-3 t-small text-slate2">Allocation by category is in the investor brief.</p>
        </div>
      </Section>

      <Section id="risks" tone="tone" eyebrow="Risks and execution" title="The risks, and how we plan to manage them.">
        <div className="mt-12 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <thead className="t-small text-slate2 bg-tone-2">
              <tr><th className="px-5 py-3 font-bold">Risk</th><th className="px-5 py-3 font-bold">What could go wrong</th><th className="px-5 py-3 font-bold">How we manage it</th></tr>
            </thead>
            <tbody>
              {RISKS.map(([r, w, m]) => (
                <tr key={r} className="border-t border-tone-2 align-top"><td className="px-5 py-4 font-semibold">{r}</td><td className="px-5 py-4">{w}</td><td className="px-5 py-4 text-slate2">{m}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <section id="contact" className="bg-night text-white scroll-mt-40">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="t-head">Start a conversation.</h2>
            <p className="mt-5 text-haze">Angel investors, pre-seed and seed funds, strategic investors, corporate partners and potential advisors: tell us who you are and what you would like. The founder replies personally.</p>
            <ul className="mt-8 space-y-3 text-haze">
              <li><span className="font-semibold text-white">Investor brief.</span> A short written case: market, model, milestones and use of funds.</li>
              <li><span className="font-semibold text-white">Introductory call.</span> 30 minutes with the founder.</li>
              <li><span className="font-semibold text-white">Diligence materials.</span> Shared after a first conversation, under a confidentiality agreement where appropriate.</li>
            </ul>
            <p className="mt-8 text-haze">Prefer email? <a href={`mailto:${COMPANY.investorEmail}`} className="font-semibold text-white underline decoration-sun underline-offset-4">{COMPANY.investorEmail}</a></p>
          </div>
          <div className="lg:col-span-7"><InquiryForm source="investors" /></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <p className="t-small text-haze/80 max-w-[70ch]">
            This page describes strategy and planned products. It is not verified revenue, traction or a financial forecast, and it is not an offer to sell or a solicitation to buy securities. Guma One is not offering shares to the public. Any financing is subject to due diligence, definitive agreements and applicable Philippine law. <Link to="/privacy-policy" className="underline underline-offset-4">Privacy policy</Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
