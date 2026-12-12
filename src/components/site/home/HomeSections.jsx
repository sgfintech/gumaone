import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Bike,
  Check,
  ClipboardList,
  CreditCard,
  Image as ImageIcon,
  Lock,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Music2,
  Repeat2,
  Smartphone,
  Store,
  TrendingUp,
  Truck,
  UserRoundCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Section } from "@/components/site/Kit";
import { StatusBadge } from "@/components/site/SellerKit";
import { productByKey } from "@/lib/company";

/* ---------- The chaos ---------- */

const PROBLEMS = [
  {
    kind: "chats",
    title: "Missed chats",
    body: "A buyer asks at 11 PM. By morning, she has bought from another shop.",
    badge: "3 unread",
  },
  {
    kind: "orders",
    title: "Manual order tracking",
    body: "Orders live in notebooks, screenshots and memory.",
    badge: "Copy-paste",
  },
  {
    kind: "payment",
    title: "Payment screenshot checking",
    body: "Every GCash receipt has to be checked by hand.",
    badge: "One by one",
  },
  {
    kind: "rider",
    title: "Rider coordination",
    body: "Booking a rider means another group chat and another wait.",
    badge: "Another chat",
  },
  {
    kind: "customer",
    title: "Customer data trapped in Facebook",
    body: "If the page goes, the customer list goes with it.",
    badge: "Locked in",
  },
];

const PROBLEM_ART = {
  chats: { Icon: MessagesSquare, tone: "bg-leaf-soft text-leaf" },
  orders: { Icon: ClipboardList, tone: "bg-tone text-sunink" },
  payment: { Icon: ImageIcon, tone: "bg-[#FBE4B9] text-night" },
  rider: { Icon: Bike, tone: "bg-[#D9EEF8] text-night" },
  customer: { Icon: Lock, tone: "bg-tone-2 text-slate2" },
};

function ProblemArt({ kind, badge }) {
  const { Icon, tone } = PROBLEM_ART[kind];
  return (
    <div className="relative aspect-[16/8] overflow-hidden rounded-t-[24px] bg-tone-2">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle,rgba(13,36,61,0.8)_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <div aria-hidden="true" className="absolute -right-8 -top-8 size-28 rounded-full bg-white/55" />
      {kind === "rider" && (
        <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M 18 38 C 35 20 60 18 80 30" fill="none" stroke="#2BA8E0" strokeWidth="1.2" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="80" cy="30" r="2.5" fill="#0F5E48" />
        </svg>
      )}
      <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-3 shadow-[0_14px_30px_-22px_rgba(15,47,81,0.55)] ring-1 ring-tone-3">
        <div className="flex items-center gap-2">
          <span className={`grid size-7 place-items-center rounded-lg ${tone}`}>
            <Icon size={14} aria-hidden="true" />
          </span>
          <span className="text-[10px] font-semibold text-night">{badge}</span>
          {kind === "customer" && <Lock size={12} className="ml-auto text-slate2" aria-hidden="true" />}
        </div>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-tone-3" />
          <span className="block h-1.5 w-2/3 rounded-full bg-tone-3" />
          <span className={`block h-1.5 rounded-full ${kind === "chats" ? "w-1/2 bg-leaf/35" : "w-1/3 bg-tone-3"}`} />
        </div>
      </div>
      {kind === "customer" && (
        <span className="absolute bottom-2 right-3 grid size-7 place-items-center rounded-full bg-white text-slate2 ring-1 ring-tone-3">
          <Lock size={12} aria-hidden="true" />
        </span>
      )}
      {kind === "payment" && (
        <span className="absolute bottom-2 right-3 grid size-7 place-items-center rounded-full bg-white text-sunink ring-1 ring-tone-3">
          <Check size={13} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}

export function ChaosSection() {
  return (
    <Section
      testId="chaos-section"
      title="The sale is easy. The busywork isn't."
      lead="Most small businesses manage one sale using five different tools."
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PROBLEMS.map((problem) => (
          <li key={problem.kind} data-testid="chaos-card" data-problem={problem.kind} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <ProblemArt kind={problem.kind} badge={problem.badge} />
            <div className="p-5">
              <h3 className="font-semibold leading-snug">{problem.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate2">{problem.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- The flow ---------- */

const FLOW_STEPS = [
  { label: "Chat", Icon: MessagesSquare, tone: "bg-tone text-sunink", body: "A buyer asks in a chat." },
  { label: "Order", Icon: ClipboardList, tone: "bg-leaf-soft text-leaf", body: "The details become one order." },
  { label: "Payment", Icon: CreditCard, tone: "bg-[#FBE4B9] text-night", body: "The payment is checked once." },
  { label: "Delivery", Icon: Bike, tone: "bg-[#D9EEF8] text-night", body: "A local rider is booked." },
  { label: "Customer", Icon: UserRoundCheck, tone: "bg-tone text-sunink", body: "The buyer is saved to your list." },
  { label: "Repeat Purchase", Icon: Repeat2, tone: "bg-leaf-soft text-leaf", body: "Follow up, and sell again." },
];

export function FlowSection() {
  return (
    <Section
      id="flow"
      testId="flow-section"
      tone="tone"
      title="One flow from first message to delivery."
      lead="The sale, payment and delivery are one line — not five tabs."
    >
      <div className="relative mt-10">
        <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-8 hidden h-px bg-gradient-to-r from-transparent via-emerald/35 to-transparent lg:block" />
        <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {FLOW_STEPS.map(({ label, Icon, tone, body }, index) => (
            <li key={label} data-testid="flow-step" data-step={label} className="relative z-10 rounded-[20px] bg-white p-4 ring-1 ring-tone-3">
              <div className="flex items-center justify-between gap-2">
                <span className={`grid size-9 place-items-center rounded-full ${tone}`}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold tracking-[0.1em] text-slate2">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-3 text-[14px] font-semibold leading-tight">{label}</h3>
              <p className="mt-1 text-[12px] leading-snug text-slate2">{body}</p>
              {index < 5 && (
                <span aria-hidden="true" className="absolute -right-[9px] top-1/2 z-20 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-white text-sunink ring-1 ring-tone-3 lg:grid">
                  <ArrowRight size={11} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-center t-small font-semibold text-night">
        <Repeat2 size={15} className="text-sunink" aria-hidden="true" />
        The customer buys again. The flow starts with less work.
      </p>
    </Section>
  );
}

/* ---------- Products ---------- */

const PRODUCT_CARDS = [
  { key: "gumakart", label: "GumaKart", status: "live", body: "Turn chats and comments into orders.", cta: "Open GumaKart", href: "https://kart.guma.one", external: true },
  { key: "gumapay", label: "GumaPay", status: "mvp", body: "Check GCash, Maya and QR Ph payments.", cta: "See GumaPay", to: "/sellers/gumapay" },
  { key: "bayango", label: "BayanGo", status: "live", body: "Book a local rider from the same order.", cta: "See BayanGo", to: "/sellers/bayango" },
  { key: "gumachat", label: "GumaChat", status: "mvp", body: "One inbox for customers, riders and suppliers.", cta: "See GumaChat", to: "/sellers/gumachat" },
  { key: "veyron", label: "Veyron POS", status: "coming", body: "Keep counter sales and stock in one count.", cta: "See Veyron", to: "/apps/veyron" },
  { key: "printair", label: "PrintAir", status: "live", body: "Stickers, labels and packaging, quoted fast.", cta: "Get a quote", href: "https://printair.guma.one", external: true },
  { key: "aistudio", label: "GumaAds", status: "live", body: "Product photos, videos and posts from one prompt.", cta: "See GumaAds", to: "/sellers/aistudio" },
  { key: "gumapulse", label: "GumaPulse", status: "mvp", body: "See what will run out before it does.", cta: "See GumaPulse", to: "/apps/gumapulse" },
];

function ProductCard({ product }) {
  const p = productByKey[product.key];
  const ctaClass = "inline-flex min-h-11 items-center gap-1.5 rounded-md text-[12px] font-semibold text-sunink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2";
  const cta = (
    <>
      {product.cta}
      <ArrowRight size={14} aria-hidden="true" />
    </>
  );

  return (
    <li data-testid="product-card" data-product={product.label} className="flex h-full flex-col rounded-[24px] bg-white p-5 ring-1 ring-tone-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-18px_rgba(15,47,81,0.4)]">
      <div className="flex items-start justify-between gap-3">
        <img src={p.icon} alt="" className="size-10 shrink-0 rounded-xl object-contain" loading="lazy" />
        <StatusBadge status={product.status} />
      </div>
      <h3 className="mt-3 font-semibold">{product.label}</h3>
      <p className="mt-1 text-[13px] leading-relaxed text-slate2">{product.body}</p>
      <div className="mt-auto pt-3">
        {product.external ? (
          <a href={product.href} target="_blank" rel="noopener" className={ctaClass}>
            {cta}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Link to={product.to} className={ctaClass}>{cta}</Link>
        )}
      </div>
    </li>
  );
}

export function ProductsSection() {
  return (
    <Section
      testId="products-section"
      title="Add what you need as you grow."
      lead="Start with the tools you need. Add the next one when the shop asks."
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCT_CARDS.map((product) => <ProductCard key={product.key} product={product} />)}
      </ul>
    </Section>
  );
}

/* ---------- Customer ownership ---------- */

const SOURCES = [
  { label: "Facebook", Icon: MessagesSquare },
  { label: "Messenger", Icon: MessageCircle },
  { label: "TikTok", Icon: Music2 },
  { label: "SMS", Icon: Smartphone },
];

function OwnershipDiagram() {
  return (
    <div className="rounded-[24px] bg-[#F7F4EC] p-4 ring-1 ring-tone-3 sm:p-6">
      <div className="grid items-center gap-3 lg:grid-cols-[1fr_auto_1.1fr]">
        <div className="grid grid-cols-2 gap-2">
          {SOURCES.map(({ label, Icon }) => (
            <div key={label} data-testid="ownership-source" data-source={label} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[12px] font-semibold text-night ring-1 ring-tone-3">
              <Icon size={15} className="text-sunink" aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 lg:flex-col">
          <ArrowDown size={17} className="text-sunink lg:hidden" aria-hidden="true" />
          <ArrowRight size={17} className="hidden text-sunink lg:block" aria-hidden="true" />
          <div className="flex items-center gap-2 rounded-full bg-[#0D243D] px-4 py-2.5 text-white" data-testid="ownership-guma">
            <img src="/logos/guma-os-mark-dark.svg" alt="" className="size-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em]">GUMA OS</span>
          </div>
          <ArrowRight size={17} className="hidden text-sunink lg:block" aria-hidden="true" />
          <ArrowDown size={17} className="text-sunink lg:hidden" aria-hidden="true" />
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-tone-3" data-testid="ownership-database">
          <div className="flex items-center gap-3 border-b border-tone-3 pb-3">
            <span className="grid size-9 place-items-center rounded-full bg-[#E4F1E8] text-[10px] font-bold text-emerald-700">AR</span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold">Angela R.</p>
              <p className="text-[10px] text-slate2">Customer Database · kept in GUMA</p>
            </div>
            <UserRoundCheck size={17} className="ml-auto text-sunink" aria-hidden="true" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Orders", "Payments", "Chats", "Deliveries"].map((item) => (
              <span key={item} className="rounded-lg bg-tone px-2 py-1.5 text-[10px] font-semibold text-slate2">{item}</span>
            ))}
          </div>
          <p className="mt-3 text-[10px] font-semibold text-sunink">A customer you can reach again.</p>
        </div>
      </div>
    </div>
  );
}

export function OwnershipSection() {
  return (
    <Section
      id="ownership"
      testId="ownership-section"
      tone="tone"
      title="Your customers should belong to you."
      lead={
        <>
          Platforms change. Pages get suspended. Algorithms shift.{" "}
          <span className="font-semibold text-night">Your customer relationships stay in GUMA.</span>
        </>
      }
    >
      <div className="mt-10 grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
        <div className="flex flex-col justify-between rounded-[24px] bg-[#0D243D] p-6 text-white">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300/80">The customer record</p>
            <h3 className="mt-3 t-lead">A list you keep, wherever you sell next.</h3>
            <p className="mt-3 text-haze">
              Orders, payments, chats and deliveries become one profile. It stays with your shop, not the page that introduced you.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[12px] font-semibold text-emerald-200">
            <Check size={15} aria-hidden="true" />
            Owned by you.
          </div>
        </div>
        <OwnershipDiagram />
      </div>
    </Section>
  );
}

/* ---------- Growth ---------- */

const GROWTH_STAGES = [
  { label: "Sell", Icon: Store, body: "Turn chats and posts into orders." },
  { label: "Get Paid", Icon: Wallet, body: "See every payment in one place." },
  { label: "Deliver", Icon: Truck, body: "Book the rider from the order." },
  { label: "Retain Customers", Icon: Users, body: "Keep the name, number and history." },
  { label: "Advertise", Icon: Megaphone, body: "Make posts from what you sell." },
  { label: "Scale", Icon: TrendingUp, body: "Add stock, staff and stores." },
];

export function GrowthSection() {
  return (
    <Section testId="growth-section" title="Grow without adding complexity." lead="Each stage adds one capability, not another app to manage.">
      <div className="relative mt-10">
        <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-8 hidden h-px bg-gradient-to-r from-transparent via-emerald/30 to-transparent lg:block" />
        <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {GROWTH_STAGES.map(({ label, Icon, body }, index) => (
            <li key={label} data-testid="growth-step" data-step={label} className="relative z-10 rounded-[20px] bg-white p-4 ring-1 ring-tone-3">
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-full bg-tone text-sunink">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold text-slate2">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-3 text-[14px] font-semibold leading-tight">{label}</h3>
              <p className="mt-1 text-[12px] leading-snug text-slate2">{body}</p>
              {index < 5 && (
                <span aria-hidden="true" className="absolute -right-[9px] top-1/2 z-20 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-white text-sunink ring-1 ring-tone-3 lg:grid">
                  <ArrowRight size={11} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
