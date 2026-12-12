import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bike,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Database,
  Instagram,
  MapPin,
  MessageCircle,
  MessagesSquare,
  NotebookPen,
  PackageCheck,
  Pause,
  Play,
  Printer,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UserRoundCheck,
  Wallet,
} from "lucide-react";
import "./hero-narrative.css";

const SIGNUP = "/signup?entry=guma-commerce";
const AUTOPLAY_MS = 7000;
const DEFAULT_SLIDE = 2;

type Slide = {
  id: string;
  tab: string;
  badge: string;
  header: string;
  subheader: string;
  primary: { label: string; to: string };
  secondary?: { label: string; href: string };
  art: "pain" | "moment" | "flow" | "outcome";
};

const SLIDES: Slide[] = [
  {
    id: "pain",
    tab: "01. The Pain",
    badge: "THE REALITY FOR SOCIAL SELLERS",
    header: "Running a small business shouldn't feel like chaos.",
    subheader:
      "Chats in Messenger. Payments in screenshots. Deliveries in rider group chats. Customer records everywhere.",
    primary: { label: "Start Free", to: SIGNUP },
    art: "pain",
  },
  {
    id: "moment",
    tab: "02. The Moment",
    badge: "THE SHIFT • GUMA COMMERCE",
    header: "Turn every chat into an order.",
    subheader:
      "Guma Commerce reads the conversation, creates the order, verifies the payment, and prepares delivery.",
    primary: { label: "See How It Works", to: "/#modules" },
    art: "moment",
  },
  {
    id: "flow",
    tab: "03. The Flow",
    badge: "THE FLOW • END-TO-END AUTOMATION",
    header: "From chat to customer doorstep.",
    subheader:
      "Orders, payments, delivery, and customer records flow through one system.",
    primary: { label: "Start Free with Guma Commerce", to: SIGNUP },
    secondary: { label: "See the Flow", href: "#modules" },
    art: "flow",
  },
  {
    id: "outcome",
    tab: "04. The Outcome",
    badge: "THE ASSET • CUSTOMER 360",
    header: "Own your customers. Not just your sales.",
    subheader:
      "Every order builds a customer record you control. Follow up faster, sell again, and grow without depending on one platform.",
    primary: { label: "Start Building Your Customer List", to: SIGNUP },
    art: "outcome",
  },
];

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReduce(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduce;
}

function Cta({
  label,
  to,
  href,
  secondary = false,
  testId,
}: {
  label: string;
  to?: string;
  href?: string;
  secondary?: boolean;
  testId?: string;
}) {
  const className = secondary
    ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-night/15 bg-white px-5 py-3 text-[14px] font-semibold text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2"
    : "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sunink px-6 py-3.5 text-[14px] font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2 active:scale-[0.98]";

  const content = (
    <>
      {label}
      <ArrowRight size={17} className={secondary ? "" : "transition-transform duration-200 group-hover:translate-x-1"} aria-hidden="true" />
    </>
  );

  if (to) return <Link to={to} data-testid={testId} tabIndex={0} className={className}>{content}</Link>;
  return <a href={href} data-testid={testId} tabIndex={0} className={className}>{content}</a>;
}

/* ---------- Card primitives ---------- */

function Card({
  children,
  className = "",
  tone = "white",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "white" | "dark" | "mint" | "warm";
}) {
  const background =
    tone === "dark"
      ? "bg-[#0D243D] text-white ring-white/10"
      : tone === "mint"
        ? "bg-[#EAF4E5] text-night ring-[#CFE5C5]"
        : tone === "warm"
          ? "bg-[#FFF4DF] text-night ring-[#F3DFC0]"
          : "bg-white text-night ring-tone-3";
  return (
    <div className={`rounded-2xl p-3.5 shadow-[0_16px_36px_-24px_rgba(15,47,81,0.5)] ring-1 ${background} ${className}`}>
      {children}
    </div>
  );
}

function MiniIcon({ Icon, tone = "bg-tone text-sunink" }: { Icon: React.ElementType; tone?: string }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${tone}`}>
      <Icon size={15} aria-hidden="true" />
    </span>
  );
}

function Pill({ children, tone = "bg-tone text-slate2" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.09em] ${tone}`}>{children}</span>;
}

/* ---------- Slide illustrations ---------- */

function PainArt() {
  return (
    <div className="relative h-full min-h-[360px]">
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <g fill="none" stroke="#D97757" strokeWidth="1.1" strokeDasharray="2 3" strokeLinecap="round">
          <path d="M 34 33 C 42 38 46 43 50 47" />
          <path d="M 67 35 C 60 40 56 44 53 48" />
          <path d="M 37 68 C 44 64 49 59 52 55" />
          <path d="M 68 67 C 61 62 57 58 54 54" />
        </g>
        <g stroke="#D97757" strokeWidth="1.5" strokeLinecap="round">
          <path d="M 47 39 L 50 42 M 50 39 L 47 42" />
          <path d="M 53 62 L 56 65 M 56 62 L 53 65" />
        </g>
      </svg>

      <Card className="hn-art-card absolute left-0 top-0 w-[47%] -rotate-2" tone="warm">
        <div className="flex items-start justify-between gap-2">
          <MiniIcon Icon={MessagesSquare} tone="bg-white text-sunink" />
          <Pill tone="bg-[#F8D9CC] text-[#9D3D22]">47 unread</Pill>
        </div>
        <p className="mt-2 text-[10px] font-semibold">Messenger Chat</p>
        <p className="mt-1 text-[9px] leading-snug text-slate2">“HM po? Available pa?”</p>
        <p className="mt-2 text-[8px] text-[#9D3D22]">Buyers waiting</p>
      </Card>

      <Card className="hn-art-card absolute right-0 top-[7%] w-[44%] rotate-2">
        <MiniIcon Icon={ReceiptText} tone="bg-[#FFF0D5] text-[#9A6518]" />
        <p className="mt-2 text-[10px] font-semibold">GCash Screenshot</p>
        <p className="mt-1 text-[9px] leading-snug text-slate2">“Sent na po!”</p>
        <div className="mt-2 flex items-center gap-1.5 text-[8px] font-semibold text-[#9D3D22]">
          <span className="size-1.5 rounded-full bg-[#D97757]" />
          Unverified ref #
        </div>
      </Card>

      <Card className="hn-art-card absolute bottom-[7%] left-[4%] w-[45%] rotate-1">
        <MiniIcon Icon={Bike} tone="bg-[#E2F1F8] text-[#1E6E91]" />
        <p className="mt-2 text-[10px] font-semibold">Rider Group Chat</p>
        <p className="mt-1 text-[9px] leading-snug text-slate2">“Sir saan banda sa San Fernando?”</p>
        <p className="mt-2 text-[8px] text-slate2">Landmark-based directions</p>
      </Card>

      <Card className="hn-art-card absolute bottom-0 right-0 w-[46%] -rotate-1">
        <div className="flex items-center justify-between gap-2">
          <MiniIcon Icon={NotebookPen} tone="bg-[#FDEBCD] text-[#8B5A18]" />
          <Pill tone="bg-[#F4E7D0] text-[#8B5A18]">Manual</Pill>
        </div>
        <p className="mt-2 text-[10px] font-semibold">Notebook Orders</p>
        <div className="mt-2 space-y-1 text-[8px] text-slate2">
          <p className="line-through">#1042 — tracking lost</p>
          <p className="line-through">#1043 — no address</p>
        </div>
      </Card>

      <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#B4492A] shadow-lg ring-1 ring-[#F0CDBE]">
        <Sparkles size={20} aria-hidden="true" />
      </span>
    </div>
  );
}

function MomentArt() {
  return (
    <div className="flex h-full min-h-[360px] flex-col justify-center gap-2">
      <Card className="w-[92%]">
        <div className="flex items-center gap-2.5">
          <MiniIcon Icon={MessageCircle} />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold">Customer Chat</p>
            <p className="truncate text-[8px] text-slate2">Taglish inquiry + address pasted</p>
          </div>
          <Pill tone="bg-[#EAF4E5] text-[#3D7A12]">Inbox</Pill>
        </div>
      </Card>

      <ArrowDown size={17} className="mx-auto text-sunink" aria-hidden="true" />

      <Card className="mx-auto w-[94%]" tone="dark">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10">
            <Sparkles size={17} className="text-[#8DC63F]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#A7F3D0]">Guma Commerce</p>
            <p className="mt-0.5 text-[13px] font-semibold">GUMA OS Engine</p>
          </div>
        </div>
        <div className="mt-3 grid gap-1.5 text-[8px] text-white/80 sm:grid-cols-3">
          <span>AI extracts items</span>
          <span>Validates PSGC</span>
          <span>Locks deal</span>
        </div>
      </Card>

      <ArrowDown size={17} className="mx-auto text-sunink" aria-hidden="true" />

      <Card className="w-[88%] border-l-4 border-l-[#6EAE1E]">
        <div className="flex items-center gap-2.5">
          <MiniIcon Icon={PackageCheck} tone="bg-[#EAF4E5] text-[#3D7A12]" />
          <div>
            <p className="text-[10px] font-semibold">Order Created</p>
            <p className="text-[8px] text-slate2">Ready for waybill & rider dispatch</p>
          </div>
          <Check size={16} className="ml-auto text-[#3D7A12]" aria-hidden="true" />
        </div>
      </Card>
    </div>
  );
}

const FLOW_ROWS = [
  { label: "Chat", module: "Guma Commerce", detail: "FB Messenger / IG / Viber", Icon: MessagesSquare, tone: "bg-tone text-sunink" },
  { label: "Order", module: "Deal Created", detail: "PSGC Verified Address", Icon: ClipboardList, tone: "bg-[#EAF4E5] text-[#3D7A12]" },
  { label: "Payment", module: "GumaPay", detail: "QR Ph / GCash / COD Reconciled", Icon: CreditCard, tone: "bg-[#FFF0D5] text-[#8B5A18]" },
  { label: "Delivery", module: "GumaPrint & BayanGo", detail: "Waybill & Rider Dispatched", Icon: Truck, tone: "bg-[#E2F1F8] text-[#1E6E91]" },
  { label: "Customer", module: "Customer 360", detail: "Repeat Buyer Profile Saved", Icon: UserRoundCheck, tone: "bg-tone text-sunink" },
];

function FlowArt() {
  return (
    <div className="flex h-full min-h-[360px] flex-col justify-center">
      <div className="relative rounded-2xl bg-white p-4 ring-1 ring-tone-3">
        <span className="absolute bottom-9 left-[35px] top-9 w-px bg-tone-3" aria-hidden="true" />
        <div className="relative space-y-2">
          {FLOW_ROWS.map(({ label, module, detail, Icon, tone }, index) => (
            <div
              key={label}
              className="hn-flow-row flex items-center gap-3 rounded-xl px-1.5 py-1.5"
            >
              <span className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full ring-4 ring-white ${tone}`}>
                <Icon size={16} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <p className="text-[12px] font-semibold text-night">{label}</p>
                  <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-sunink">{module}</span>
                </div>
                <p className="mt-0.5 text-[8px] leading-snug text-slate2">{detail}</p>
              </div>
              <span className="text-[8px] font-bold text-slate2">{String(index + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#0D243D] px-3 py-2 text-white">
        <span className="text-[9px] font-semibold">One flow, one customer record</span>
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#A7F3D0]">Guma OS</span>
      </div>
    </div>
  );
}

const SOURCES = [
  { label: "Orders", module: "Guma Kart", Icon: ShoppingBag, tone: "bg-[#EAF4E5] text-[#3D7A12]" },
  { label: "Payments", module: "GumaPay", Icon: Wallet, tone: "bg-[#FFF0D5] text-[#8B5A18]" },
  { label: "Chats", module: "Guma Commerce", Icon: MessagesSquare, tone: "bg-tone text-sunink" },
  { label: "Deliveries", module: "BayanGo", Icon: Bike, tone: "bg-[#E2F1F8] text-[#1E6E91]" },
];

function OutcomeArt() {
  return (
    <div className="flex h-full min-h-[360px] flex-col justify-center gap-2">
      <Card className="w-full border-t-4 border-t-sunink">
        <div className="flex items-center gap-2.5">
          <MiniIcon Icon={Database} tone="bg-[#EAF4E5] text-[#3D7A12]" />
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-sunink">Customer 360 Database</p>
            <p className="mt-0.5 text-[8px] text-slate2">Lifetime Spend • Verified PH Mobile • PSGC Address • Repeat Tags</p>
          </div>
          <Pill tone="bg-[#E0F1EE] text-sunink">Owned</Pill>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-2 px-3" aria-hidden="true">
        {[0, 1, 2, 3].map((item) => (
          <span key={item} className="flex justify-center text-sunink">
            <ArrowUp size={18} />
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {SOURCES.map(({ label, module, Icon, tone }) => (
          <Card key={label} className="p-3">
            <div className="flex items-center gap-2">
              <MiniIcon Icon={Icon} tone={tone} />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold">{label}</p>
                <p className="mt-0.5 text-[8px] text-slate2">{module}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <p className="text-center text-[8px] font-semibold uppercase tracking-[0.12em] text-slate2">
        Every source feeds the same customer record
      </p>
    </div>
  );
}

function SlideArt({ kind }: { kind: Slide["art"] }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#F7F4EC] p-4 ring-1 ring-tone-3" aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,rgba(13,36,61,0.8)_1px,transparent_1px)] [background-size:17px_17px]" />
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-[#E4F1E8]" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 size-36 rounded-full bg-[#FBE4B9] opacity-60" />
      <div className="relative h-full">
        {kind === "pain" && <PainArt />}
        {kind === "moment" && <MomentArt />}
        {kind === "flow" && <FlowArt />}
        {kind === "outcome" && <OutcomeArt />}
      </div>
      <span className="pointer-events-none absolute bottom-2 right-3 text-[42px] font-bold leading-none tracking-[-0.08em] text-night/10">
        {kind === "pain" ? "01" : kind === "moment" ? "02" : kind === "flow" ? "03" : "04"}
      </span>
    </div>
  );
}

/* ---------- Carousel ---------- */

export default function HeroNarrativeCarousel() {
  const [index, setIndex] = useState(DEFAULT_SLIDE);
  const [hovering, setHovering] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const reduce = usePrefersReducedMotion();
  const paused = hovering || manualPaused || reduce;

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const go = (next: number, manual = true) => {
    if (manual) setManualPaused(true);
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(SLIDES.length - 1);
    }
  };

  const onTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchX.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 42) return;
    go(index + (delta < 0 ? 1 : -1));
  };

  const activeSlide = SLIDES[index];

  return (
    <section
      className="hn-shell border-b border-tone-3"
      data-testid="hero"
      data-slide={activeSlide.id}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-8 md:pb-16 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center rounded-full border border-[#CFE5C5] bg-white/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-sunink shadow-sm">
            GUMA OS <span className="mx-1.5 text-[#8DC63F]">•</span> POWERED BY GUMA COMMERCE
          </p>
          <p className="text-[11px] font-semibold text-slate2">For Philippine social sellers</p>
        </div>

        <div role="group" aria-label="Choose a story" className="mt-7 grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
          {SLIDES.map((slide, slideIndex) => {
            const active = slideIndex === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => go(slideIndex)}
                aria-current={active ? "true" : undefined}
                data-testid={`hero-tab-${slideIndex + 1}`}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[10.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 sm:w-auto sm:justify-start sm:text-[11px] ${
                  active
                    ? "border-sunink bg-white text-night shadow-sm"
                    : "border-transparent bg-white/65 text-slate2 hover:bg-white hover:text-night"
                }`}
              >
                <span className={`size-1.5 rounded-full ${active ? "bg-sunink" : "bg-tone-3"}`} />
                {slide.tab}
              </button>
            );
          })}
        </div>

        <div className={`mt-3 ${reduce ? "hidden" : ""}`} aria-hidden="true">
          <div className="h-0.5 overflow-hidden rounded-full bg-tone-3">
            <span
              key={index}
              className="hn-progress-fill"
              style={{ animationPlayState: paused ? "paused" : "running" }}
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous story"
              data-testid="hero-prev"
              className="grid size-11 place-items-center rounded-full border border-night/10 bg-white text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next story"
              data-testid="hero-next"
              className="grid size-11 place-items-center rounded-full border border-night/10 bg-white text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setManualPaused((value) => !value)}
            aria-label={manualPaused ? "Resume autoplay" : "Pause autoplay"}
            data-testid="hero-play-toggle"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-night/10 bg-white px-4 py-2.5 text-[11px] font-semibold text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40"
          >
            {manualPaused ? <Play size={14} className="translate-x-px" aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {manualPaused ? "Resume" : "Pause"} autoplay
          </button>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Guma OS stories"
          tabIndex={0}
          data-testid="hero-carousel"
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="mt-5 touch-pan-y rounded-[30px] outline-none focus-visible:ring-2 focus-visible:ring-sunink/30 focus-visible:ring-offset-4"
        >
          <div className="relative grid">
            {SLIDES.map((slide, slideIndex) => {
              const active = slideIndex === index;
              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${slideIndex + 1} of ${SLIDES.length}: ${slide.tab}`}
                  aria-hidden={!active}
                  data-testid={`hero-slide-${slideIndex + 1}`}
                  data-slide-index={slideIndex + 1}
                  data-active={active ? "true" : "false"}
                  className={`hn-slide col-start-1 row-start-1 grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 ${
                    active ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-sunink">
                      <span className="h-px w-6 bg-sunink/60" />
                      {slide.badge}
                    </p>
                    <h1 data-testid="hero-headline" className="t-display max-w-[18ch] lg:!text-[clamp(2.35rem,1.1rem+2.8vw,3.9rem)]">
                      {slide.header}
                    </h1>
                    <p className="mt-4 max-w-[53ch] text-[16px] leading-relaxed text-slate2 md:text-[17px]">
                      {slide.subheader}
                    </p>
                    <div className="hn-reveal mt-7 flex flex-wrap items-center gap-3" style={{ "--hn-delay": "120ms" } as React.CSSProperties}>
                      <Cta label={slide.primary.label} to={slide.primary.to} testId="hero-primary" />
                      {slide.secondary && (
                        <Cta label={slide.secondary.label} href={slide.secondary.href} secondary testId="hero-secondary" />
                      )}
                    </div>
                  </div>
                  <div className="hn-reveal w-full max-w-[500px] justify-self-center lg:justify-self-end" style={{ "--hn-delay": "70ms" } as React.CSSProperties}>
                    <SlideArt kind={slide.art} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-tone-3 pt-3">
          <p className="text-[11px] font-semibold text-slate2">
            {manualPaused ? "Autoplay paused — use the play button to resume." : "Autoplay every 7 seconds. Hover to pause."}
          </p>
          <p className="text-[11px] font-bold text-night" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
