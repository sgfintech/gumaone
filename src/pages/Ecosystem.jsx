import React from "react";
import {
  BadgeCheck,
  Bike,
  Languages,
  MessageSquareText,
  PackageSearch,
  PenLine,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { PageShell, PrimaryLink, SecondaryLink, Section } from "@/components/site/Kit";
import { Stagger, Item } from "@/components/home/Payong";
import GumaArt from "@/components/site/GumaArt";
import HeroFlowVisual from "@/components/site/HeroFlowVisual";
import HeroTrustStrip from "@/components/site/HeroTrustStrip";
import StartPlanSection from "@/components/site/StartPlanSection";
import LaunchProofSection from "@/components/site/LaunchProofSection";
import { productByKey } from "@/lib/company";

/* The full How GUMA OS works page: the core loop, what the system handles, the conditions it is built for, and how to start. */

const CORE_STEPS = [
  {
    title: "Chat becomes an order",
    art: "chat",
    body: [
      "A customer messages you on Messenger or other chat.",
      "GumaChat detects the intent, creates the order, and drafts a reply in Taglish (or English).",
      "You review and approve.",
    ],
  },
  {
    title: "Payment is matched",
    art: "payment",
    body: [
      "Customer pays via GCash, Maya, or QR Ph.",
      "GumaPay automatically matches the payment to the order. No more screenshot hunting.",
    ],
  },
  {
    title: "Rider is booked",
    art: "rider",
    body: [
      "Once payment is confirmed, BayanGo books the rider and tracks the delivery.",
      "You (and the customer) see the status in real time.",
    ],
  },
  {
    title: "Customer is saved",
    art: "closing",
    body: [
      "The order, payment, and delivery details are recorded.",
      "The customer is added to your list — not Facebook’s.",
      "You can now re-engage them anytime.",
    ],
  },
];

const SYSTEM_HANDLES = [
  { title: "Reads the chat and turns it into a structured order", Icon: MessageSquareText },
  { title: "Checks and matches the payment", Icon: BadgeCheck },
  { title: "Drafts follow-ups in your voice", Icon: PenLine },
  { title: "Flags low stock before it becomes a problem", Icon: PackageSearch },
  { title: "Keeps every customer record in one place you control", Icon: Users },
];

const SELLING_CONDITIONS = [
  {
    title: "Phone-first",
    body: "Everything works from your phone.",
    Icon: Phone,
  },
  {
    title: "Taglish-ready",
    body: "Replies and ads sound local.",
    Icon: Languages,
  },
  {
    title: "GCash & Maya native",
    body: "Payment matching built for the wallets you already use.",
    Icon: Wallet,
  },
  {
    title: "Local delivery",
    body: "Integrated with the riders you rely on.",
    Icon: Bike,
  },
  {
    title: "Customer ownership",
    body: "Your list stays yours, even if a page gets suspended.",
    Icon: ShieldCheck,
  },
];

const CORE_PRODUCTS = [
  ["gumakart", "Order gateway", "Free to start"],
  ["gumachat", "Conversation to order"],
  ["gumapay", "Payment matching"],
  ["bayango", "Delivery coordination"],
];

const LATER_PRODUCTS = ["GumaAds", "PrintAir", "GumaPulse", "Veyron POS"];

export default function Ecosystem() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Stagger className="max-w-3xl">
            <Item as="p" className="font-spartan font-bold text-sunink">How GUMA OS works</Item>
            <Item as="h1" className="mt-4 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[18ch]">
              From chat to paid, delivered order—without the app juggling.
            </Item>
            <Item as="p" className="mt-6 t-lead text-slate2 max-w-[56ch]">
              GUMA OS helps Philippine social sellers turn Messenger, Facebook, and TikTok chats into paid, delivered
              orders—without juggling five apps or losing their customer list.
            </Item>
            <Item as="p" className="mt-3 text-sm leading-relaxed text-slate2 max-w-[56ch]">
              By 11pm, you’re still matching receipts and retyping addresses—and the customer list still isn’t yours.
            </Item>
            <Item className="mt-8">
              <PrimaryLink href="https://kart.guma.one">Start free with GumaKart</PrimaryLink>
            </Item>
            <Item className="mt-1">
              <HeroTrustStrip />
            </Item>
          </Stagger>
          <div className="w-full max-w-[520px] mx-auto">
            <HeroFlowVisual />
          </div>
        </div>
      </section>

      <Section
        id="core-loop"
        eyebrow="The Core Loop"
        title="From chat to doorstep — one continuous flow"
        lead="This is the heart of GUMA OS. Every order moves through the same connected path."
      >
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {CORE_STEPS.map((step, index) => (
            <li key={step.title} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
              <GumaArt scene={step.art} className="aspect-[16/9]" />
              <div className="p-6">
                <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Step {index + 1}</p>
                <h3 className="mt-2 t-lead font-semibold">{step.title}</h3>
                <div className="mt-3 space-y-2 text-slate2">
                  {step.body.map((line) => <p key={line}>{line}</p>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[65ch] rounded-2xl bg-tone px-5 py-4 font-semibold text-night">
          You remain the decision-maker. The system removes the friction.
        </p>
      </Section>

      <StartPlanSection />

      <LaunchProofSection />

      <Section
        tone="tone"
        eyebrow="What the system handles for you"
        title="The busywork happens before you open the app"
      >
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <ul className="grid gap-3">
            {SYSTEM_HANDLES.map(({ title, Icon }) => (
              <li key={title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-tone-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tone text-sunink">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <p className="font-semibold text-night">{title}</p>
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <GumaArt scene="stock" className="aspect-[16/10]" />
            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">The intelligence layer</p>
              <p className="mt-3 t-lead font-semibold">AI works in the loop. You approve.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Built for real selling conditions"
        title="Made for how Filipino sellers actually work"
      >
        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SELLING_CONDITIONS.map(({ title, body, Icon }) => (
            <li key={title} className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
              <span className="grid size-10 place-items-center rounded-xl bg-tone text-sunink">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-4 t-lead font-semibold">{title}</h3>
              <p className="mt-2 text-slate2">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="tone"
        eyebrow="Start simple, grow into the full OS"
        title="Begin with the core. Add tools when they earn their keep."
      >
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Start with</p>
            <ul className="mt-5 space-y-4">
              {CORE_PRODUCTS.map(([key, role, note]) => {
                const p = productByKey[key];
                return (
                  <li key={key} className="flex items-start gap-3">
                    <img src={p.icon} alt="" className="size-10 shrink-0 rounded-xl object-contain" />
                    <div>
                      <p className="font-semibold text-night">{p.name}</p>
                      <p className="text-slate2">
                        {role}
                        {note ? ` (${note})` : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-[24px] bg-night p-6 text-white sm:p-8">
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-[#9BE3C0]">Later</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {LATER_PRODUCTS.map((name) => (
                <li key={name} className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 font-semibold">
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-haze">You don’t need everything on day one.</p>
            <p className="mt-2 font-semibold text-white">You only add what creates clear value.</p>
          </div>
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="font-spartan font-bold text-[#9BE3C0]">The full OS</p>
              <h2 className="mt-4 t-head max-w-[18ch]">Ready to run your business as one system?</h2>
              <div className="mt-6 space-y-2 text-haze">
                <p>Stop switching between apps.</p>
                <p>Stop losing customers when a page goes down.</p>
                <p>Start with the free gateway and feel the difference.</p>
                <p>Then close the app with orders paid, riders booked, and customers saved.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
              <PrimaryLink href="https://kart.guma.one" onDark>Start with GumaKart — Free</PrimaryLink>
              <SecondaryLink href="mailto:info@sggwebs.com?subject=Talk%20to%20us%20about%20the%20full%20OS" onDark>
                Talk to us about the full OS
              </SecondaryLink>
            </div>
          </div>
          <p className="mt-12 flex items-center gap-2 t-small text-haze/80">
            <Sparkles size={14} aria-hidden="true" />
            One connected system. You stay in charge.
          </p>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
