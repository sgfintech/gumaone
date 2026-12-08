import React from "react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, InvestorCta, SecondaryLink } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import { productByKey } from "@/lib/company";

/* How GUMA OS is intended to work. Every cross-product connection here is planned, and labelled so. */

const LAYERS = [
  ["One business identity", "The business signs up once. Its name, location, products and customers are shared by every GUMA product it uses."],
  ["Shared intelligence", "Guma AI Studio writes and replies for every product; GumaPulse turns their data into what the owner should do next. A person approves anything important."],
  ["The products", "Eight focused products, each useful alone: GumaWeb, Guma Kart, GumaPay, PrintAir, BayanGo, Kuya Eddie, Guma AI Studio and GumaPulse."],
  ["Shared transactions", "Orders, payments through licensed partners, print jobs and deliveries move between products without retyping."],
];

const CONNECTIONS = [
  ["GumaWeb → Guma Kart", "A claimed website gets a store, so the business can take orders the day it is found."],
  ["Guma Kart → GumaPay", "Each order's payment is checked, matched and recorded once, whichever way the buyer paid."],
  ["Guma Kart → BayanGo", "A paid order books a local delivery with tracking for the buyer."],
  ["Any product → PrintAir", "Packaging, labels and flyers ordered from the merchant's own dashboard."],
  ["Guma AI Studio → all products", "Posts, customer replies and reorder suggestions, using the merchant's own data."],
  ["Kuya Eddie → local merchants", "Household errands and purchases routed to merchants in the ecosystem."],
  ["All products → GumaPulse", "Sales, stock, payments and deliveries in one view for the owner."],
];

const FREE = ["A ready-made website for the business", "Basic business profile and contact details", "A link to start selling with Guma Kart"];
const PAID = ["A custom domain", "Advanced templates and content updates", "Online booking and selling features", "AI-written content and priority support"];
const SAFEGUARDS = [
  "Only public business information is used, with its source recorded.",
  "No website is published as the business's own until the owner verifies and claims it.",
  "Owners can correct details, opt out or have a site taken down at any time.",
  "Businesses that ask not to be contacted are suppressed from the programme.",
];

export default function Ecosystem() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-6">
          <Stagger className="max-w-3xl">
            <Item as="p" className="t-small font-bold uppercase tracking-[0.08em] text-sunink">The GUMA OS ecosystem</Item>
            <Item as="h1" className="mt-4 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)]">How GUMA OS is designed to work.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2">
              A small business has the same jobs every day: get found, sell, get paid, print, deliver, serve customers, keep up with marketing and know how it is doing. GUMA OS gives each job a focused product and connects them, so the business runs as one system. The products are being built first; the connections are what comes next.
            </Item>
          </Stagger>
        </div>
      </section>

      <Section id="flow" eyebrow="The business loop" title="From first customer to repeat customer.">
        <EcosystemFlow />
      </Section>

      <Section id="layers" tone="tone" eyebrow="What sits underneath" title="Four layers, in plain terms."
        lead="This is the architecture GUMA OS is working towards. It does not require one giant app or one database; each product stays independent and connects through shared services.">
        <ol className="mt-12 grid md:grid-cols-2 gap-4">
          {LAYERS.map(([t, b], i) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <p className="font-spartan font-bold text-sunink">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="connections" eyebrow="The connections" title="What each connection will do for a merchant.">
        <div className="mt-12 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
          <table className="w-full min-w-[600px] text-left">
            <thead className="t-small uppercase tracking-[0.06em] text-slate2 bg-tone">
              <tr><th className="px-5 py-3 font-bold">Connection</th><th className="px-5 py-3 font-bold">What the merchant gets</th><th className="px-5 py-3 font-bold">Status</th></tr>
            </thead>
            <tbody>
              {CONNECTIONS.map(([c, w]) => (
                <tr key={c} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-semibold whitespace-nowrap">{c}</td>
                  <td className="px-5 py-4">{w}</td>
                  <td className="px-5 py-4"><StageBadge stage="planned" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="gumaweb" tone="night" eyebrow="The acquisition wedge · Planned" title="&ldquo;We created and prepared your website. Claim it absolutely free.&rdquo;">
        <div className="mt-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img src={productByKey.gumaweb.icon} alt="" className="w-12 h-12 rounded-xl" />
              <StageBadge stage="planned" />
            </div>
            <p className="mt-6 text-haze">
              GumaWeb is planned to prepare a simple website for businesses that have none, then invite the owner to claim it free. Claiming brings the business into GUMA OS, where it can start selling with Guma Kart and add other products later. No sites have been created or claimed yet; the programme launches with the safeguards on the right.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
              <h3 className="font-semibold">Free</h3>
              <ul className="mt-3 space-y-2 text-haze">{FREE.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div className="rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
              <h3 className="font-semibold">Paid, optional</h3>
              <ul className="mt-3 space-y-2 text-haze">{PAID.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div className="sm:col-span-2 rounded-[24px] bg-night-2 p-6 ring-1 ring-white/10">
              <h3 className="font-semibold">Safeguards before launch</h3>
              <ul className="mt-3 space-y-2 text-haze list-disc pl-5">{SAFEGUARDS.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Next" title="See each product in detail.">
        <p className="mt-6"><SecondaryLink to="/apps">The eight core products</SecondaryLink></p>
      </Section>

      <InvestorCta />
    </PageShell>
  );
}
