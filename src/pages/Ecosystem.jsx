import React from "react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, Section, StageBadge, InvestorCta, SecondaryLink } from "@/components/site/Kit";
import EcosystemFlow from "@/components/site/EcosystemFlow";
import HeroFlowVisual from "@/components/site/HeroFlowVisual";

/* How GUMA OS is intended to work. Every cross-product connection here is planned, and labelled so. */

const LAYERS = [
  ["One business identity", "The business signs up once. Its name, location, products and customers are shared by every GUMA tool it uses."],
  ["Shared intelligence", "GumaAds writes for every tool, GumaChat's agents follow up with customers, and GumaPulse matches supply with demand and lines up supplier reorders. A person approves anything important."],
  ["The tools", "Intelligent tools, each useful alone: Guma Kart, Veyron POS, GumaPay, BayanGo, PrintAir, GumaAds, GumaChat and GumaPulse. Kuya Eddie, a household app, is built on the same system."],
  ["Shared transactions", "Orders, payments through licensed partners, print jobs and deliveries move between tools without retyping."],
];

const CONNECTIONS = [
  ["Guma Kart → GumaPay", "Each order's payment is checked, matched and recorded once, whichever way the buyer paid."],
  ["Guma Kart + Veyron POS → one record", "Online and counter sales come off one stock count and land on one customer record."],
  ["Guma Kart → BayanGo", "A paid order books a local delivery with tracking for the buyer."],
  ["Any tool → PrintAir", "Packaging, labels and flyers ordered in bulk from the merchant's own dashboard."],
  ["GumaAds → all tools", "Video ads and posts made from the merchant's own products and prices."],
  ["Customer record → GumaChat", "Reminders, back-in-stock notes and promos drafted from purchase history, sent only after the owner approves, and only to customers who opted in."],
  ["Kuya Eddie → local merchants", "Household errands and purchases routed to merchants in the ecosystem."],
  ["All tools → GumaPulse → suppliers", "Sales and stock from every tool forecast what will run out; a supplier reorder is drafted for the owner to approve."],
];

export default function Ecosystem() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-10 md:pb-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Stagger className="max-w-3xl">
            <Item as="h1" className="t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)]">How GUMA OS is designed to work.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2">
              A small business has the same jobs every day: sell online and at the counter, get paid, deliver, restock, keep up with marketing, bring customers back and keep supply in step with demand. GUMA OS connects them into one automated system, so the business runs as one and the owner stays in charge. The tools are being built first; the connections are what comes next.
            </Item>
          </Stagger>
          <div className="w-full max-w-[420px] mx-auto lg:max-w-[440px]">
            <HeroFlowVisual />
          </div>
        </div>
      </section>

      <Section id="flow" eyebrow="The business loop" title="From first customer to repeat customer.">
        <EcosystemFlow showPhotos />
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
            <thead className="t-small text-slate2 bg-tone">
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

      <Section tone="tone" eyebrow="Next" title="See each tool in detail.">
        <p className="mt-6"><SecondaryLink to="/apps">The intelligent tools</SecondaryLink></p>
      </Section>

      <InvestorCta />
    </PageShell>
  );
}
