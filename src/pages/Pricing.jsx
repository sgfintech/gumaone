import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3, Mail } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { SellerButton } from "@/components/site/SellerKit";
import FAQS from "@/lib/faqs";

/*
  A pricing page that does not invent prices.

  GumaKart is free to start. Paid tools are priced with pilot merchants and will show their
  price before a plan is activated. This page explains what is free, what is being priced,
  and how to talk to the team in the meantime.
*/

const FREE_POINTS = [
  "Sell through chat with a shareable checkout link",
  "Keep one order list instead of scattered screenshots",
  "Start on your phone, with no store to build",
];

const PAID_POINTS = [
  "GumaPay payment matching",
  "PrintAir packaging and print",
  "BayanGo local delivery",
  "Add-ons as the shop grows",
];

const PRICING_FAQS = FAQS.filter((faq) => faq.category === "Pricing & billing").slice(0, 4);

function Card({ label, title, price, body, points, action }) {
  return (
    <div className="flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">{label}</p>
      <h2 className="mt-2 t-lead font-semibold">{title}</h2>
      <p className="mt-4 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-none tracking-tight">{price}</p>
      <p className="mt-3 text-slate2">{body}</p>
      <ul className="mt-5 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[14px] leading-snug text-slate2">
            <Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">{action}</div>
    </div>
  );
}

export default function Pricing() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-8">
          <p className="font-spartan font-bold text-sunink">Pricing</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Start free. Pay only when a paid tool earns its keep.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            GumaKart is free to start. Paid tools are being priced with pilot sellers, and every
            paid plan shows its price before activation. No automatic charge, no surprise bill.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="https://kart.guma.one">Start with GumaKart, free</SellerButton>
            <a href="mailto:info@sggwebs.com?subject=Pricing%20question" className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night">
              Ask a pricing question
            </a>
          </div>
          <p className="mt-6 text-sm text-slate2">Free to start · No auto charge · Your customer list stays yours</p>
        </div>
      </section>

      <Section id="plans" title="What you pay today." lead="One free starting point, transparent pilot pricing for the paid tools, and a founding-seller setup.">
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card
            label="Start here"
            title="GumaKart"
            price="Free to start"
            body="Sell online through the chat apps your customers already use."
            points={FREE_POINTS}
            action={<SellerButton href="https://kart.guma.one">Start free</SellerButton>}
          />
          <Card
            label="Add what earns its keep"
            title="Paid tools"
            price="Pilot pricing"
            body="Payments, delivery, print, ads and stock join when their pricing is set from real pilot results. The price is shown before activation."
            points={PAID_POINTS}
            action={
              <Link to="/apps" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                See the tools <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <Card
            label="Before public launch"
            title="Founding sellers"
            price="Hands-on setup"
            body="A small founding cohort gets direct GumaKart setup from the team. In exchange, we ask for honest feedback and permission to share results."
            points={["Free GumaKart setup", "Direct access to the team", "First access to paid modules"]}
            action={
              <a href="mailto:info@sggwebs.com?subject=Founding%20seller%20cohort" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                <Mail size={16} aria-hidden="true" /> Join the cohort
              </a>
            }
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 ring-1 ring-tone-3">
          <p className="text-sm text-slate2">
            Run a print shop, ride for a living, or need a larger setup?
          </p>
          <Link to="/partners" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sunink hover:text-night">
            Partner with us <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <Section tone="tone" title="Why there are no monthly numbers here yet.">
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rounded-[24px] bg-white p-6 sm:p-8 ring-1 ring-tone-3">
            <p className="text-slate2">
              The tools are being built and tested with merchants in Central Luzon. A price set
              before that work would be a guess, and guessing is not how we want to start a
              relationship with a shop owner. When a paid plan opens, it will show its price
              before you activate it.
            </p>
            <p className="mt-4 text-slate2">
              In the meantime, GumaKart is free to start, and every product page says plainly
              what is live today, what is in the MVP stage, and what is still being built.
            </p>
            <Link to="/ecosystem" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
              How the system fits together <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-[24px] bg-white p-6 sm:p-8 ring-1 ring-tone-3">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sunink">
              <Clock3 size={14} aria-hidden="true" /> What is free today
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate2">
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Start a GumaKart account</li>
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Share a checkout link in chat</li>
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Use the product pages and guides</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Questions about paying.">
        <div className="mt-8 max-w-3xl divide-y divide-tone-3 rounded-[24px] bg-white ring-1 ring-tone-3">
          {PRICING_FAQS.map((faq) => (
            <details key={faq.id} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night">
                {faq.question}
                <span className="text-sunink transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-slate2">{faq.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/faq" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
            See all FAQs <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href="mailto:info@sggwebs.com?subject=Pricing%20question" className="text-sm font-semibold text-slate2 underline decoration-sun decoration-2 underline-offset-4 hover:text-night">
            Ask a pricing question
          </a>
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="rounded-[28px] bg-night px-6 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="t-head max-w-[18ch]">Start with the free tool. Add the rest when it pays.</h2>
              <p className="mt-3 text-haze">No pricing guesswork. Just the next order, handled.</p>
            </div>
            <SellerButton href="https://kart.guma.one" onDark>Start free</SellerButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
