import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Bike,
  Check,
  CreditCard,
  MessagesSquare,
  Printer,
  ShoppingBag,
  Store,
} from "lucide-react";

const SIGNUP = "/signup?entry=guma-commerce";

type Module = {
  name: string;
  status: string;
  description: string;
  to: string;
  Icon: React.ElementType;
  tone: string;
};

const START: Module = {
  name: "Guma Commerce",
  status: "Start Here • Free",
  description:
    "Unified Messenger, Instagram and Viber inbox with Customer 360, PSGC address validation and a deal pipeline.",
  to: "/sellers/gumachat",
  Icon: MessagesSquare,
  tone: "bg-[#EAF4E5] text-[#3D7A12]",
};

const STOREFRONTS: Module[] = [
  {
    name: "Guma Kart",
    status: "Storefront",
    description: "Free standalone web storefront and instant mobile checkout link.",
    to: "/sellers/gumakart",
    Icon: ShoppingBag,
    tone: "bg-tone text-sunink",
  },
  {
    name: "Veyron POS",
    status: "In-store",
    description: "Point-of-sale synced to the same inventory and Customer 360 graph.",
    to: "/apps/veyron",
    Icon: Store,
    tone: "bg-[#EEEAFB] text-[#5B45A0]",
  },
];

const FULFILLMENT: Module[] = [
  {
    name: "GumaPay",
    status: "Payments",
    description: "Automated QR Ph, e-wallet verification and COD cash-flow reconciliation.",
    to: "/sellers/gumapay",
    Icon: CreditCard,
    tone: "bg-[#FFF0D5] text-[#8B5A18]",
  },
  {
    name: "GumaPrint",
    status: "Print",
    description: "One-click thermal courier waybills and branded packaging print-on-demand.",
    to: "/sellers/printair",
    Icon: Printer,
    tone: "bg-[#FBE4E0] text-[#9D3D22]",
  },
  {
    name: "BayanGo",
    status: "Delivery",
    description: "Local rider dispatch and courier booking directly from any active deal.",
    to: "/sellers/bayango",
    Icon: Bike,
    tone: "bg-[#E2F1F8] text-[#1E6E91]",
  },
];

function ModuleCard({ module, featured = false }: { module: Module; featured?: boolean }) {
  const { name, status, description, to, Icon, tone } = module;
  return (
    <Link
      to={to}
      data-testid={featured ? "commerce-card" : "ecosystem-card"}
      data-module={name}
      className={`group flex h-full flex-col rounded-[22px] p-5 ring-1 transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-22px_rgba(15,47,81,0.4)] ${
        featured
          ? "bg-[#0D243D] text-white ring-white/10"
          : "bg-white text-night ring-tone-3 hover:bg-[#FBFDF9]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
          <Icon size={18} aria-hidden="true" />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] ${
            featured ? "bg-[#EAF4E5] text-[#2E5D0E]" : "bg-tone text-slate2"
          }`}
        >
          {status}
        </span>
      </div>
      <h3 className={`mt-4 text-[18px] font-semibold ${featured ? "text-white" : "text-night"}`}>{name}</h3>
      <p className={`mt-2 text-[13px] leading-relaxed ${featured ? "text-white/70" : "text-slate2"}`}>{description}</p>
      {featured && (
        <div className="mt-4 grid gap-1.5 rounded-xl bg-white/[0.06] p-3 text-[9px] font-semibold text-white/65">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span>Messenger + Instagram</span>
            <span className="text-[#B7E88C]">Unified inbox</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Customer 360 sidebar</span>
            <Check size={12} className="text-[#B7E88C]" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between">
            <span>PSGC address check</span>
            <Check size={12} className="text-[#B7E88C]" aria-hidden="true" />
          </div>
        </div>
      )}
      <span className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] font-semibold ${featured ? "text-[#B7E88C]" : "text-sunink"}`}>
        {featured ? "Start with Guma Commerce" : `Explore ${name}`}
        <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function GumaOsEcosystemSection() {
  return (
    <section id="modules" data-testid="modules-section" className="scroll-mt-24 bg-tone">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sunink">The Guma OS ecosystem</p>
          <h2 className="mt-3 t-head">Start at the chat. Expand into the whole business.</h2>
          <p className="mt-5 max-w-[62ch] t-lead text-slate2">
            Guma Commerce is the front door. Meet buyers where they already message, then add storefronts,
            payments, print and delivery as the shop grows.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-full bg-white px-4 py-2 ring-1 ring-tone-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-sunink">Tier 1 · Conversational acquisition</span>
              <span className="text-[10px] font-semibold text-slate2">Start here</span>
            </div>
            <ModuleCard module={START} featured />
            <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate2" aria-hidden="true">
              <ArrowDown size={15} className="text-sunink" />
              Once the chat becomes a deal
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-full bg-white px-4 py-2 ring-1 ring-tone-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-sunink">Tier 2 · Storefronts & POS</span>
              <span className="text-[10px] font-semibold text-slate2">Sell anywhere</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {STOREFRONTS.map((module) => <ModuleCard key={module.name} module={module} />)}
            </div>

            <div className="flex items-center justify-center gap-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate2" aria-hidden="true">
              <ArrowDown size={15} className="text-sunink" />
              Then complete the handoff
            </div>

            <div className="flex items-center justify-between rounded-full bg-white px-4 py-2 ring-1 ring-tone-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-sunink">Tier 3 · Payments, print & fulfillment</span>
              <span className="text-[10px] font-semibold text-slate2">Finish strong</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {FULFILLMENT.map((module) => <ModuleCard key={module.name} module={module} />)}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#CFE5C5] bg-white px-5 py-4">
          <p className="text-[13px] font-semibold text-night">
            <span className="text-sunink">Guma Commerce is free to start.</span> Add the next module when the order volume asks for it.
          </p>
          <Link
            to={SIGNUP}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sunink px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-night"
          >
            Start Free with Guma Commerce
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
