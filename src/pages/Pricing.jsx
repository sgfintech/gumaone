import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { SellerButton } from "@/components/site/SellerKit";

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
          <p className="font-spartan font-bold text-sunink">Simple, modular pricing</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Start free in GumaKart. Pay only for the modules you turn on.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            Begin with your GumaKart storefront and order dashboard at no cost. Built-in modules
            are priced with pilot merchants, and each one shows its price before you turn it on,
            so there is no surprise number on your bill.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="https://kart.guma.one">Start with GumaKart, free</SellerButton>
            <a href="mailto:info@sggwebs.com?subject=Pricing%20question" className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night">
              Ask a pricing question
            </a>
          </div>
        </div>
      </section>

      <Section id="plans" title="What you pay today." lead="One free home in GumaKart, and modules you turn on when they earn their keep.">
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card
            label="Start here"
            title="GumaKart"
            price="Free to start"
            body="Your GumaKart storefront, order list and customer list, in one place."
            points={FREE_POINTS}
            action={<SellerButton href="https://kart.guma.one">Start free</SellerButton>}
          />
          <Card
            label="Coming next"
            title="Paid tools"
            price="Priced with the pilot"
            body="Built-in modules inside GumaKart, from GumaPay payment matching to PrintAir and BayanGo, join when their pricing is set from real pilot results."
            points={PAID_POINTS}
            action={
              <Link to="/apps" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                See the tools <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <Card
            label="Partners"
            title="Riders, printers and bigger shops"
            price="Let's talk"
            body="If you run a print shop, ride for a living, or need more than the starting setup, tell us what you need."
            points={["Partner applications", "PrintAir jobs", "BayanGo rider network"]}
            action={
              <Link to="/partners" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                Partner with us <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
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

      <Section title="Questions.">
        <div className="mt-8 max-w-3xl divide-y divide-tone-3 rounded-[24px] bg-white ring-1 ring-tone-3">
          {[
            ["Is GumaKart really free to start?", "Yes. Launch your GumaKart storefront, take orders from Messenger, Facebook or TikTok through your checkout link, and keep your customer list without paying for a plan. Paid modules are optional and show their price before you turn them on."],
            ["Do I need to log into eight different apps?", "No. GumaKart is your one home screen, and GumaChat, GumaPay, BayanGo and the other modules are being built to open inside it under one GUMA OS account. Until that single account is finished, a few modules still have their own sign-in."],
            ["How do GumaChat, GumaPay and BayanGo work together?", "They are built around the same GumaKart order. GumaChat turns the chat into an order in GumaKart, GumaPay matches the payment and marks it Paid, and BayanGo books the rider and updates delivery on that same order. GumaChat and GumaPay are in the MVP stage, and booking a rider straight from the order is coming next."],
            ["Can I use this if I also sell in a physical shop or bazaar?", "Yes. Veyron POS is the module for walk-in sales, and it is being built so your counter sales and your GumaKart orders share one stock count and one set of reports. It is still in development, so today GumaKart handles your online and chat orders, and the counter joins when Veyron POS opens."],
          ].map(([question, answer]) => (
            <details key={question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night">
                {question}
                <span className="text-sunink transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-slate2">{answer}</p>
            </details>
          ))}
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
