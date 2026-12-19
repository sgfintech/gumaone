import React from "react";
import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, Placeholder, PrimaryLink, SecondaryLink } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import InquiryForm from "@/components/site/InquiryForm";
import MarketFunnel from "@/components/site/MarketFunnel";
import { COMPANY, FOUNDER, PRODUCTS, CORE_TOOLS, ADDON_TOOLS, STATUS_TODAY, DTI_URL, productByKey } from "@/lib/company";

/*
  The investor landing page, in the order an investor asks the questions: proposition, problem, solution,
  go-to-market, tools, model, why now, expansion, status, team, pre-seed round, risks, contact.
  GumaKart leads; the rest of GUMA OS is the expansion. Every number is cited public data, except the
  TAM/SAM/SOM revenue potential (labelled illustrative) and the pre-seed targets, which match the
  investor deck (1,000 merchants in 12 to 14 months; ₱1.8B a year in order value by year 3, base case).
  No traction, revenue, valuation, raise amount, instrument or terms are published: a public page must
  not read as an offer of securities. Those go to investors one to one.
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
  ["proposition", "Proposition"], ["market", "Problem"], ["why-now", "Why now"], ["building", "Solution"], ["gtm", "Go-to-market"],
  ["products", "Tools"], ["connect", "How they connect"], ["different", "Differentiation"], ["model", "Revenue model"],
  ["expansion", "Expansion"], ["status", "Status"], ["team", "Team"], ["milestones", "Pre-seed round"], ["risks", "Risks"], ["contact", "Contact"],
];

/* The problem: the five tools a growing merchant stitches together every day. */
const PROBLEM_STEPS = [
  ["Chat", "Answering hundreds of Messenger and Viber inquiries by hand."],
  ["Payments", "Checking GCash, Maya and bank transfer screenshots one by one."],
  ["Packaging", "Chasing local printers and suppliers for boxes, stickers and labels."],
  ["Delivery", "Pinning addresses and booking riders one delivery at a time."],
  ["Bookkeeping", "Updating spreadsheets late at night, with no real-time view of cash."],
];

/* The solution: one connected gateway, carried by the tools in the register. */
const PILLARS = [
  ["Sell everywhere, one stock count", "Social-selling checkout links and a counter POS on one live inventory.", ["gumakart", "veyron"]],
  ["Get paid without the checking", "QR Ph, e-wallet and down-payment matching, with cash on delivery reconciled, through licensed partners.", ["gumapay"]],
  ["Print and restock on time", "Packaging, stickers and labels ordered as print jobs, with supply kept in step with demand.", ["printair", "gumapulse"]],
  ["Deliver, market and follow up", "Local riders booked from the order, ads made from the menu, and customers answered and brought back, with the owner approving.", ["bayango", "aistudio", "gumachat"]],
];

/* Go-to-market: disciplined sequencing, land and expand. */
const PHASES = [
  ["1 · Land", "GumaKart", "Chat inquiries become checkout links and orders.", "Free entry, then paid plans", "live"],
  ["2 · Monetize", "GumaPay", "No more screenshot checking: each payment matched to its order.", "Paid plans: payment checks are the reason to upgrade", "mvp"],
  ["3 · Fulfil", "BayanGo, then PrintAir", "Riders booked from the order; packaging reordered before it runs out.", "Delivery and print margins", "live"],
  ["4 · Grow", "Veyron POS, GumaPulse, GumaAds, GumaChat", "The counter, supply, marketing and follow-ups on the same system.", "Add-on plans and AI usage", "development"],
];

/* Use of funds, by share of the round. Same split as the investor deck (December 2026). */
const FUNDS = [
  [45, "Product and engineering", "The AI closer in Messenger and Instagram, payment checks and courier booking, and the core team."],
  [25, "Merchant acquisition and community", "Pilot sellers onboarded in person, seller communities and the referral programme in Central Luzon."],
  [12, "Infrastructure and AI", "Hosting, AI usage and the systems that keep every order traceable."],
  [8, "Compliance and legal", "Payments compliance, data privacy and the company's legal set-up."],
  [10, "Reserve", "A buffer for the unexpected."],
];

/* Pre-seed targets. Same as the investor deck (December 2026). Targets, not results. */
const TARGETS = [
  ["10", "pilot sellers running the full loop, chat to delivered order, in the first three months"],
  ["1,000", "active merchants in 12 to 14 months, Central Luzon first"],
  ["₱1.8B", "order value a year through GumaKart by year 3, base case"],
];

const WHY_NOW = [
  ["Selling has already moved into chat", "Philippine small businesses already take orders in Messenger and accept e-wallet payments. The habit exists; the connected system does not."],
  ["QR Ph and AI have reached micro-business prices", "Nationwide QR Ph payments and affordable AI make end-to-end automation workable for a sari-sari store or a print shop for the first time."],
  ["Central Luzon is underserved", "Pampanga, Bulacan, Nueva Ecija and Tarlac form a large commercial corridor that national platforms serve least. GUMA starts there."],
  ["A lean base", "Building from Pampanga keeps costs low, so seed capital goes into product and merchants rather than overhead."],
];

const COMPARE = [
  { alt: "Marketplaces (for example Shopee, Lazada)", gives: "Traffic and payments", gap: "The platform owns the customer relationship and sets the fees. No tools for the counter, print or local delivery." },
  { alt: "Global SaaS (for example Shopify, Square)", gives: "Strong single tools", gap: "Priced and built for larger businesses, one function at a time, with little provincial or Filipino-language fit." },
  { alt: "Philippine chat-order tools (for example Page365, Take App)", gives: "Order capture and payment links inside the chat", gap: "Payments are still checked by screenshot or receipt upload, one at a time." },
  { alt: "Single-purpose local apps (POS, delivery, print)", gives: "One job done well", gap: "Each needs its own sign-up and data entry. Nothing connects them." },
  { alt: "Do it yourself (chat, personal e-wallet, notebook)", gives: "Free and familiar", gap: "Everything is retyped, nothing is tracked and growth stalls at what the owner can remember." },
];

const EDGES = [
  ["One ecosystem, not one tool", "A merchant can start anywhere and grow into the rest without starting over. Competitors sell one function."],
  ["A free way in", "A free GumaKart store is designed to keep the cost of acquiring a merchant low. The pilot will measure what it actually costs."],
  ["Built for provincial Philippine businesses", "Filipino and Taglish workflows, local payment habits and delivery outside the big cities."],
  ["Founders from the customer's world", "Twelve years running a print shop and selling online. The products come from lived problems."],
];

const REVENUE = [
  ["Free entry", "Basic store, quotes.", "Acquisition. Brings merchants in at no cost.", "Planned"],
  ["Paid plans", "Automatic payment checks and courier booking first; helper accounts and higher volume for busier shops.", "Recurring revenue, priced against hours saved and payments not missed.", "Proposed"],
  ["Online-payment fee", "A small fee on online-paid orders on the free plan only; paid plans pay none. Cash on delivery and direct e-wallet payments are never charged.", "Revenue that grows with sales, without a cut of every order.", "Proposed"],
  ["Delivery and print margins", "A margin on BayanGo deliveries and PrintAir print jobs booked from the order.", "The upside case: revenue on every parcel, not only every seller.", "Proposed"],
  ["Usage-based AI", "Credits for AI video ads, posts and automation above a plan's allowance.", "High-margin usage revenue.", "Proposed"],
  ["Services and partners", "Setup and onboarding; payment and remittance revenue only through licensed partners.", "Higher-touch and partner revenue.", "Proposed"],
];

const EXPANSION = [
  ["Now", "Central Luzon", "Prove one complete business loop with pilot merchants near our base in Porac, Pampanga."],
  ["Next", "The Philippines", "Repeat the loop in other provinces once unit economics are healthy."],
  ["Later", "The rest of Southeast Asia", "Software that needs no local supply travels first, and new tools plug into the same core. Expansion follows evidence, not ambition."],
];

const MILESTONES = [
  ["Months 1 to 3: prove the loop", "Ten pilot sellers in Central Luzon take real orders from chat to delivered, and we report orders closed, time to the first paid order and the share that needed no manual fix."],
  ["Months 4 to 9: turn on revenue", "The paid plan opens, the AI closer goes live in Messenger and Instagram, and the referral programme takes GumaKart from 150 to 500 merchants."],
  ["Months 10 to 12: 1,000 merchants", "One thousand active merchants, with paid-plan conversion, retention and revenue per merchant reported from real cohorts."],
];

const RISKS = [
  ["Focus", "Eight tools is a lot for an early team.", "This round funds one loop in GumaKart: chat to paid, delivered order. The other tools follow evidence."],
  ["Revenue model", "Most social sellers take cash on delivery or direct e-wallet payments, which carry no fee.", "Revenue comes from paid plans, not a cut of every order. The price is tested with pilot sellers before billing opens, and the paid plan is sold on what it saves: payment checks and courier booking."],
  ["Regulation", "Payments, stored value and remittance are regulated.", "GUMA will offer these only through licensed partners and claims no regulatory approval it does not hold."],
  ["Trust in payments", "GumaPay is in the MVP stage; merchants may hesitate to change how they get paid.", "Merchants keep paying into GCash and Maya directly; GumaPay only matches payments to orders, so there is nothing new to trust with the money."],
  ["Support load", "Provincial micro-businesses need hands-on onboarding.", "Guided onboarding in GumaKart, GumaChat's agents for routine questions, and local onboarding partners."],
  ["Data and consent", "Customer messages and purchase history are personal data.", "Follow-ups only to customers who opted in, owner approval before sending, and export and deletion as product features."],
  ["Competition", "Large platforms could copy single features.", "Compete on the connected ecosystem and provincial reach, not on one feature."],
  ["Key person", "Execution depends heavily on the founder today.", "Pre-seed funding hires the first two roles and documents the processes."],
];

function Proposition() {
  return (
    <section id="proposition" className="bg-night text-white scroll-mt-40">
      <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-20 grid lg:grid-cols-12 gap-12 items-end">
        <Stagger className="lg:col-span-7">
          <Item as="p" className="font-spartan font-bold text-sun-2">GUMA ONE · PRE-SEED THESIS</Item>
          <Item as="h1" className="mt-4 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[20ch]">
            Turn every chat into a paid, delivered order.
          </Item>
          <Item as="p" className="mt-6 t-lead text-haze max-w-[52ch]">
            GumaKart gives the Philippines' social sellers one shop link that answers the buyer, checks that the payment really arrived and books the rider. It is the front door of GUMA OS, Guma One's platform for small businesses, and the loop this round proves first, starting in Central Luzon.
          </Item>
          <Item className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink href="#contact" onDark>Request the investor brief</PrimaryLink>
            <SecondaryLink href={`mailto:${COMPANY.investorEmail}?subject=${encodeURIComponent("GUMA OS: 20-minute investor call")}`} onDark>Or book a 20-minute call</SecondaryLink>
          </Item>
        </Stagger>
        <dl className="lg:col-span-5 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/10">
          {[
            ["Category", COMPANY.category],
            ["First market", `Philippine MSMEs, ${COMPANY.beachhead} first`],
            ["Lead product", "GumaKart, live at kart.guma.one"],
            ["Stage", `Preparing a pre-seed round. ${PRODUCTS.length} GUMA OS tools: ${["live", "mvp", "development"].map((s) => [PRODUCTS.filter((p) => p.stage === s).length, s]).filter(([n]) => n).map(([n, s]) => `${n} ${s === "mvp" ? "in MVP stage" : s === "live" ? "live" : "in development"}`).join(", ")}`],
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

/* The seed thesis in three layers: the free way in, the shared layer, and the revenue that grows on top. */
const LAYERS = [
  ["The wedge", "GumaKart", "A free storefront and order ledger that fixes social-selling chaos and holds the merchant's products, buyers and orders from day one."],
  ["The infrastructure", "GUMA OS", "The shared identity and data layer every module is being built on, so a merchant keeps one account and one record instead of stitching tools together."],
  ["The expansion", "modules inside GumaKart", "Paid plans for payment checks (GumaPay) and courier booking, then BayanGo delivery margins and the AI closer (GumaChat), each new revenue from a merchant already acquired. Veyron POS sits alongside for shops that also sell at a counter."],
];

export default function Investors() {
  return (
    <PageShell>
      <Proposition />
      <PageNav />

      <Section id="market" eyebrow="The problem and the market" title="Commerce happens in chat. Every tool works alone."
        lead="Across the Philippines and Southeast Asia, people buy in chat threads, not Western shopping carts. A growing merchant stitches together five or more disconnected tools every day.">
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PROBLEM_STEPS.map(([t, b], i) => (
            <li key={t} className="rounded-[24px] bg-tone p-5">
              <span className="grid size-7 place-items-center rounded-full bg-night font-spartan font-bold text-[13px] text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-1.5 t-small text-slate2">{b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-[70ch]">
          <span className="font-semibold">The result:</span> hours of repetitive admin, lost orders, payment errors and stalled growth. Global platforms such as Shopify are priced and built for a different market, and fit poorly with chat-first selling, cash on delivery and QR Ph.
        </p>
        <h3 className="mt-14 font-spartan font-bold text-[1.375rem] text-night">How big the market is</h3>
        <div className="mt-4 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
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
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_NOW.map(([t, b]) => (
            <div key={t} className="rounded-[24px] bg-white p-6"><h3 className="t-lead font-semibold">{t}</h3><p className="mt-3 text-slate2">{b}</p></div>
          ))}
        </div>
      </Section>

      <Section id="building" eyebrow="The solution" title="One loop first. Every module earns more from the same seller."
        lead="Three layers. The owner approves anything important.">
        <dl className="mt-10 grid gap-x-8 gap-y-8 lg:grid-cols-3">
          {LAYERS.map(([layer, name, body]) => (
            <div key={layer} className="border-t-2 border-night pt-5">
              <dt className="t-lead font-semibold"><span className="text-sunink">{layer}:</span> {name}</dt>
              <dd className="mt-2 text-slate2">{body}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-14 grid md:grid-cols-2 gap-4">
          {PILLARS.map(([t, b, keys]) => (
            <li key={t} className="flex flex-col rounded-[24px] bg-tone p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
              <p className="mt-auto pt-4 flex flex-wrap gap-2">
                {keys.map((k) => productByKey[k] && (
                  <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 t-small font-semibold text-night">
                    <img src={productByKey[k].icon} alt="" className="size-5 object-contain" />{productByKey[k].name}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="products" tone="tone" eyebrow="Intelligent tools" title="One system designed. One loop proven first."
        lead="The pre-seed round proves the core loop: sell on GumaKart, get paid through GumaPay, deliver with BayanGo. The add-on tools keep the business growing once the loop works.">
        <div id="gtm" className="mt-12 scroll-mt-48">
          <h3 className="font-spartan font-bold text-[1.375rem] text-night">Go-to-market: land, then expand</h3>
          <p className="mt-2 text-slate2 max-w-[70ch]">GumaKart leads every merchant rollout as the daily workspace. Modules roll out inside GumaKart, starting in Central Luzon and then across the Philippines and Southeast Asia, so each new capability can earn more from merchants already on the platform. The first three phases make up the core loop.</p>
        <div className="mt-4 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[760px] text-left">
            <thead className="t-small text-slate2 bg-tone">
              <tr><th className="px-5 py-3 font-bold">Phase</th><th className="px-5 py-3 font-bold">Tools</th><th className="px-5 py-3 font-bold">Merchant value</th><th className="px-5 py-3 font-bold">Revenue driver</th><th className="px-5 py-3 font-bold">Stage today</th></tr>
            </thead>
            <tbody>
              {PHASES.map(([phase, tools, value, revenue, stage]) => (
                <tr key={phase} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-spartan font-bold text-sunink whitespace-nowrap">{phase}</td>
                  <td className="px-5 py-4 font-semibold">{tools}</td>
                  <td className="px-5 py-4">{value}</td>
                  <td className="px-5 py-4 text-slate2">{revenue}</td>
                  <td className="px-5 py-4"><StageBadge stage={stage} className="!text-[12px] !px-2 !py-0.5" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 t-small text-slate2">Stage today shows the lead tool of each phase.</p>
        </div>

        {[["The core loop", CORE_TOOLS], ["Add-on tools", ADDON_TOOLS]].map(([heading, tools]) => (
          <div key={heading} className="mt-12 first:mt-12">
            <h3 className="font-spartan font-bold text-[1.375rem] text-night">{heading}</h3>
            <ul className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((p) => (
                <li key={p.key} className="flex flex-col rounded-[24px] bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                    <div className="flex min-w-0 items-center gap-4">
                      <img src={p.icon} alt="" className="w-12 h-12 shrink-0 rounded-xl" loading="lazy" />
                      <div className="min-w-0"><h4 className="t-lead font-semibold leading-tight">{p.name}</h4><p className="t-small text-sunink font-semibold">{p.function}</p></div>
                    </div>
                    <StageBadge stage={p.stage} />
                  </div>
                  <p className="mt-4 mb-5">{p.purpose}</p>
                  <p className="mt-auto border-t border-tone-2 pt-4 t-small text-slate2"><span className="font-bold text-night">Role in GUMA OS.</span> {p.osRole}</p>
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
        <p className="mt-4 t-small text-slate2 max-w-[70ch]">Standalone chat tools have no order ledger, and global platforms such as Shopify are built for web-first carts, not Taglish selling in Messenger. GUMA's edge is owning the GumaKart order record and connecting GCash and Maya reconciliation (GumaPay) and local dispatch (BayanGo) to it under one account. That defensibility has to be earned: switching costs grow with every order, and only as merchants adopt more than one module.</p>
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
        <p className="mt-4 max-w-[70ch]"><span className="font-semibold">Why it matters:</span> unlike software sold on subscription alone, GUMA earns across the whole transaction. As a merchant sells more, revenue per merchant grows with it, which is the basis for retention. Retention and lifetime value will be reported from pilot cohorts, not projected here.</p>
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
            <p className="t-lead font-semibold">The pre-seed round funds the first two hires: a senior engineer for the AI closer and payments, and a growth lead for pilot sellers and referrals.</p>
            <SecondaryLink to="/about">Read the founder story</SecondaryLink>
          </div>
        </div>
      </Section>

      <Section id="milestones" eyebrow="Pre-seed round" title="The pre-seed round, and what it is for."
        lead="Guma One is preparing a pre-seed round to prove GumaKart's loop with pilot sellers, open the paid plan and reach 1,000 active merchants in 12 to 14 months, starting in Central Luzon. The amount, instrument and terms are shared one to one with qualified investors, not published here.">
        <ol className="mt-12 grid md:grid-cols-3 gap-4">
          {MILESTONES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-tone p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-[24px] bg-tone p-6 sm:p-8">
          <p className="t-lead font-semibold">Use of funds</p>
          <ul className="mt-5 space-y-4">
            {FUNDS.map(([pct, t, b]) => (
              <li key={t}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{t}</span>
                  <span className="font-spartan font-bold text-sunink tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-sunink" style={{ width: `${pct}%` }} /></div>
                <p className="mt-1.5 t-small text-slate2">{b}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 rounded-[24px] bg-night p-6 sm:p-8 text-white">
          <p className="t-lead font-semibold">Pre-seed targets</p>
          <dl className="mt-5 grid gap-5 md:grid-cols-3">
            {TARGETS.map(([n, t]) => (
              <div key={t}>
                <dt className="font-spartan font-bold text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-none text-sun-2">{n}</dt>
                <dd className="mt-2 text-haze">{t}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 t-small text-haze">Targets, not results: no revenue is reported yet.</p>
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
            <h2 className="t-head">Partner with us.</h2>
            <p className="mt-5 text-haze">We are looking for angel investors, operators and early-stage funds who understand emerging-market payments, software and logistics. Tell us who you are and what you would like; the founder replies personally.</p>
            <ul className="mt-8 space-y-3 text-haze">
              <li><span className="font-semibold text-white">Investor brief.</span> A short written case: market, model, milestones and use of funds.</li>
              <li><span className="font-semibold text-white">A 20-minute call.</span> With the founder.</li>
              <li><span className="font-semibold text-white">Data room, on request.</span> Investment memo, financial model and product demo, shared after a first conversation under a confidentiality agreement.</li>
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
