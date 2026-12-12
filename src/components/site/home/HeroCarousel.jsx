import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  Bike,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  Database,
  MessageCircle,
  MessagesSquare,
  MoveHorizontal,
  Music2,
  Pause,
  Play,
  ReceiptText,
  Smartphone,
  Sparkles,
  Truck,
  Unplug,
  UserRoundCheck,
} from "lucide-react";
import { SellerButton } from "@/components/site/SellerKit";
import "./hero.css";

/*
  Homepage hero.

  Four slides, defaulting to the "chat to doorstep" flow (slide 3). The carousel is
  keyboard operable, touch swipable, pauses on hover/focus and respects reduced motion.
  The illustrations are built from cards, icons and line work — no screenshots.
*/

const START_URL = "https://kart.guma.one";
const AUTOPLAY_MS = 8000;
const INITIAL_SLIDE = 2;

const SLIDES = [
  {
    id: "chaos",
    short: "The chaos",
    headline: "Running a small business shouldn't feel like chaos.",
    body: (
      <>
        <div className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
          <span className="block">Chats in Messenger.</span>
          <span className="block">Payments in screenshots.</span>
          <span className="block">Deliveries in rider group chats.</span>
          <span className="block">Customer records everywhere.</span>
        </div>
        <p className="mt-3 font-semibold text-night">GUMA brings everything into one flow.</p>
      </>
    ),
    primary: { label: "Start Free", href: START_URL },
    secondary: { label: "See How It Works", href: "#flow" },
    art: "chaos",
  },
  {
    id: "engine",
    short: "Chat to order",
    headline: "Turn every chat into an order.",
    body: "GUMA reads conversations, creates orders, verifies payments, and prepares delivery automatically.",
    primary: { label: "See the Flow", href: "#flow" },
    secondary: { label: "Watch Demo", to: "/ecosystem" },
    art: "engine",
  },
  {
    id: "flow",
    short: "The flow",
    headline: "From chat to customer doorstep.",
    body: "Orders, payments, deliveries, and customer records flow through one connected system.",
    primary: { label: "Explore GUMA OS", to: "/ecosystem" },
    secondary: { label: "View Products", to: "/apps" },
    art: "flow",
  },
  {
    id: "ownership",
    short: "Own the customer",
    headline: "Own your customers. Not just your sales.",
    body: "Every order builds a customer profile you control, so you can follow up, sell again, and grow beyond social platforms.",
    primary: { label: "Build Your Customer List", href: START_URL },
    secondary: { label: "Learn More", href: "#ownership" },
    art: "ownership",
  },
];

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReduce(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduce;
}

function HeroAction({ action, secondary = false, testId = undefined }) {
  if (secondary) {
    const className = "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-[15px] font-semibold text-night ring-1 ring-tone-3 transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2";
    return action.to
      ? <Link to={action.to} data-testid={testId} tabIndex={0} className={className}>{action.label}</Link>
      : <a href={action.href} data-testid={testId} tabIndex={0} className={className}>{action.label}</a>;
  }
  if (action.to) return <SellerButton to={action.to} testId={testId}>{action.label}</SellerButton>;
  return <SellerButton href={action.href} testId={testId}>{action.label}</SellerButton>;
}

/* ---------- Hero illustrations ---------- */

function Tile({ className = "", children }) {
  return (
    <div className={`rounded-2xl bg-white p-3 text-left shadow-[0_14px_34px_-20px_rgba(15,47,81,0.45)] ring-1 ring-tone-3 ${className}`}>
      {children}
    </div>
  );
}

function IconTile({ Icon, tone = "bg-tone text-sunink" }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${tone}`}>
      <Icon size={16} aria-hidden="true" />
    </span>
  );
}

function ChaosArt() {
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <g fill="none" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="2 3" strokeLinecap="round">
          <path d="M 38 31 C 45 35 48 40 50 45" />
          <path d="M 66 36 C 61 40 57 43 53 46" />
          <path d="M 40 66 C 47 63 51 58 53 54" />
          <path d="M 64 68 C 59 63 56 58 54 54" />
        </g>
        <g stroke="#EC8B6A" strokeWidth="1.4" strokeLinecap="round">
          <path d="M 46 37 L 49 40 M 49 37 L 46 40" />
          <path d="M 55 62 L 58 65 M 58 62 L 55 65" />
        </g>
      </svg>

      <Tile className="hero-chaos-card absolute left-[1%] top-[5%] w-[47%] -rotate-3">
        <div className="flex items-start justify-between gap-2">
          <IconTile Icon={MessagesSquare} />
          <span className="rounded-full bg-[#FEF3C7] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.08em] text-[#92400E]">3 unread</span>
        </div>
        <p className="mt-2 text-[11px] font-semibold text-night">Chats</p>
        <div className="mt-2 space-y-1">
          <span className="block h-1.5 w-4/5 rounded-full bg-tone-3" />
          <span className="block h-1.5 w-3/5 rounded-full bg-tone-3" />
        </div>
      </Tile>

      <Tile className="hero-chaos-card absolute right-[1%] top-[10%] w-[42%] rotate-3">
        <IconTile Icon={ReceiptText} tone="bg-[#FBE4B9] text-night" />
        <p className="mt-2 text-[11px] font-semibold text-night">Screenshot</p>
        <p className="mt-0.5 text-[8px] text-slate2">GCash · checked by hand</p>
      </Tile>

      <Tile className="hero-chaos-card absolute left-[6%] bottom-[5%] w-[43%] rotate-2">
        <IconTile Icon={Bike} tone="bg-[#D9EEF8] text-night" />
        <p className="mt-2 text-[11px] font-semibold text-night">Rider chat</p>
        <p className="mt-0.5 text-[8px] text-slate2">Another group chat</p>
      </Tile>

      <Tile className="hero-chaos-card absolute right-[2%] bottom-[2%] w-[45%] -rotate-2">
        <div className="flex items-center justify-between gap-2">
          <IconTile Icon={ClipboardList} tone="bg-tone text-sunink" />
          <span className="text-[7px] font-bold uppercase tracking-[0.1em] text-slate2">Manual</span>
        </div>
        <p className="mt-2 text-[11px] font-semibold text-night">Orders</p>
        <div className="mt-2 space-y-1">
          <span className="block h-1.5 w-full rounded-full bg-tone-3" />
          <span className="block h-1.5 w-2/3 rounded-full bg-tone-3" />
        </div>
      </Tile>

      <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#92400E] shadow-lg ring-1 ring-tone-3">
        <Unplug size={21} aria-hidden="true" />
      </span>
      <Sparkles size={18} className="absolute bottom-[44%] right-[42%] text-[#F5C26B]" aria-hidden="true" />
    </div>
  );
}

function EngineArt() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <Tile className="w-[82%]">
        <div className="flex items-center gap-2.5">
          <IconTile Icon={MessagesSquare} />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-night">Customer chat</p>
            <p className="text-[8px] text-slate2">“May 2x Wintermelon po.”</p>
          </div>
        </div>
      </Tile>

      <ArrowDown size={16} className="text-sunink" aria-hidden="true" />

      <div className="relative flex w-[86%] items-center gap-3 rounded-[22px] bg-[#0D243D] p-4 text-white shadow-xl ring-1 ring-white/10">
        <span className="pointer-events-none absolute inset-0 rounded-[22px] bg-[radial-gradient(circle_at_30%_20%,rgba(52,211,153,0.22),transparent_65%)]" />
        <img src="/logos/guma-os-mark-dark.svg" alt="" className="relative size-10 shrink-0" />
        <div className="relative">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-300/80">The engine</p>
          <p className="mt-0.5 text-[15px] font-semibold">GUMA OS</p>
          <p className="mt-0.5 text-[8px] text-white/45">Reads · checks · prepares</p>
        </div>
        <span className="relative ml-auto size-2 rounded-full bg-emerald-300" aria-hidden="true" />
      </div>

      <ArrowDown size={16} className="text-sunink" aria-hidden="true" />

      <Tile className="w-[82%]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-xl bg-leaf-soft text-leaf">
            <ClipboardCheck size={16} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-night">Order created</p>
            <p className="text-[8px] text-slate2">Ready for payment and pickup.</p>
          </div>
        </div>
      </Tile>
    </div>
  );
}

const ART_FLOW = [
  { label: "Chat", Icon: MessagesSquare, tone: "bg-tone text-sunink" },
  { label: "Order", Icon: ClipboardList, tone: "bg-leaf-soft text-leaf" },
  { label: "Payment", Icon: CreditCard, tone: "bg-[#FBE4B9] text-night" },
  { label: "Delivery", Icon: Truck, tone: "bg-[#D9EEF8] text-night" },
  { label: "Customer", Icon: UserRoundCheck, tone: "bg-tone text-sunink" },
];

function FlowArt() {
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate2">One flow</p>
        <span className="rounded-full bg-tone px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-sunink">GUMA OS</span>
      </div>
          <div className="relative rounded-[22px] bg-white p-4 ring-1 ring-tone-3">
        <span className="absolute bottom-6 left-[31px] top-6 w-px bg-tone-3" aria-hidden="true" />
        <span className="hero-flow-packet" aria-hidden="true" />
        <div className="relative space-y-3">
          {ART_FLOW.map(({ label, Icon, tone }, index) => (
            <div key={label} className="hero-flow-row flex items-center gap-3 rounded-xl px-1.5 py-1">
              <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full ring-4 ring-white ${tone}`}>
                <Icon size={15} aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-night">{label}</p>
                <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-slate2">{String(index + 1).padStart(2, "0")}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-slate2">From first message to repeat order</p>
    </div>
  );
}

function OwnershipArt() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <div className="grid w-[88%] grid-cols-2 gap-2">
        {[
          { label: "Facebook", Icon: MessagesSquare },
          { label: "Messenger", Icon: MessageCircle },
          { label: "TikTok", Icon: Music2 },
          { label: "SMS", Icon: Smartphone },
        ].map(({ label, Icon }) => (
          <div key={label} className="hero-source-chip flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[9px] font-semibold text-night ring-1 ring-tone-3">
            <Icon size={13} className="text-sunink" aria-hidden="true" />
            {label}
          </div>
        ))}
      </div>
      <ArrowDown size={15} className="text-sunink" aria-hidden="true" />
      <div className="flex items-center gap-2 rounded-full bg-[#0D243D] px-3 py-1.5 text-white">
        <img src="/logos/guma-os-mark-dark.svg" alt="" className="size-4" />
        <span className="text-[9px] font-bold uppercase tracking-[0.14em]">GUMA OS</span>
      </div>
      <ArrowDown size={15} className="text-sunink" aria-hidden="true" />
      <div className="w-[88%] rounded-2xl bg-white p-3 ring-1 ring-tone-3">
        <div className="flex items-center gap-2.5 border-b border-tone-3 pb-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-[#E4F1E8] text-[9px] font-bold text-emerald-700">AR</span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-night">Angela R.</p>
            <p className="text-[7.5px] text-slate2">Customer profile · saved in GUMA</p>
          </div>
          <Database size={14} className="ml-auto text-sunink" aria-hidden="true" />
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5 text-center">
          {["Orders", "Payments", "Chats", "Deliveries"].map((item) => (
            <span key={item} className="rounded-lg bg-tone px-1 py-1 text-[6.5px] font-semibold text-slate2">{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroVisual({ variant, index, short, reduce, onSwipe }) {
  const stage = useRef(null);
  const dragStart = useRef(null);

  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse") return;
    dragStart.current = { x: event.clientX, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!reduce) {
      const element = stage.current;
      if (element) {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        element.style.setProperty("--rx", `${((0.5 - y) * 6).toFixed(2)}deg`);
        element.style.setProperty("--ry", `${((x - 0.5) * 8).toFixed(2)}deg`);
        element.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      }
    }
  };

  const onPointerUp = (event) => {
    if (!dragStart.current) return;
    const delta = event.clientX - dragStart.current.x;
    dragStart.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    if (Math.abs(delta) > 42) onSwipe?.(delta < 0 ? 1 : -1);
  };

  const resetTilt = () => {
    const element = stage.current;
    if (!element) return;
    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
    element.style.setProperty("--mx", "50%");
    element.style.setProperty("--my", "40%");
  };

  return (
    <div
      ref={stage}
      data-testid="hero-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { dragStart.current = null; }}
      onPointerLeave={resetTilt}
      className="hero-stage relative aspect-[4/3] w-full cursor-grab overflow-hidden rounded-[28px] bg-[#F7F4EC] ring-1 ring-tone-3 active:cursor-grabbing"
      aria-hidden="true"
    >
      <div className="hero-stage-inner relative h-full">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle,rgba(13,36,61,0.8)_1px,transparent_1px)] [background-size:18px_18px]"
        />
        <div className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full bg-[#E4F1E8]" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 size-48 rounded-full bg-[#FBE4B9] opacity-60" />
        <span className="hero-index">{String(index).padStart(2, "0")}</span>
        <div className="relative h-full p-4 sm:p-5">
          {variant === "chaos" && <ChaosArt />}
          {variant === "engine" && <EngineArt />}
          {variant === "flow" && <FlowArt />}
          {variant === "ownership" && <OwnershipArt />}
        </div>
        <div className="hero-stage-shine" />
      </div>
      <span className="sr-only">{short} illustration</span>
    </div>
  );
}

/* ---------- Carousel ---------- */

export default function HeroCarousel() {
  const [index, setIndex] = useState(INITIAL_SLIDE);
  const [hovering, setHovering] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const touchX = useRef(null);
  const reduce = usePrefersReducedMotion();
  const paused = hovering || !playing;

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const go = (next) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  const onKeyDown = (event) => {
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

  const onTouchStart = (event) => {
    setDragOffset(0);
    touchX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchMove = (event) => {
    if (touchX.current === null) return;
    const current = event.touches[0]?.clientX;
    if (current == null) return;
    setDragOffset(Math.max(-180, Math.min(180, current - touchX.current)));
  };

  const onTouchEnd = (event) => {
    if (touchX.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    touchX.current = null;
    setDragOffset(0);
    if (Math.abs(delta) < 42) return;
    go(index + (delta < 0 ? 1 : -1));
  };

  const onTouchCancel = () => {
    touchX.current = null;
    setDragOffset(0);
  };

  return (
    <section className="hero-shell bg-white" data-testid="hero" data-slide={SLIDES[index].id}>
      <div className="max-w-7xl mx-auto px-6 pt-10 md:pt-16 pb-10 md:pb-14">
        <div className="flex items-center justify-between gap-4">
          <p className="font-spartan font-bold text-sunink">GUMA OS · From chat to customer doorstep.</p>
          <p className="hidden t-small text-slate2 sm:block">For Facebook, Messenger and TikTok sellers.</p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="GUMA OS for Philippine social sellers"
          tabIndex={0}
          data-testid="hero-carousel"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchCancel}
          className="mt-6 touch-pan-y rounded-[32px] outline-none focus-visible:ring-2 focus-visible:ring-sunink/30 focus-visible:ring-offset-4"
        >
          <div className="hero-slides relative grid" style={{ "--drag": `${dragOffset * 0.08}px` }}>
            {SLIDES.map((slide, slideIndex) => {
              const active = slideIndex === index;
              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${slideIndex + 1} of ${SLIDES.length}: ${slide.short}`}
                  aria-hidden={!active}
                  data-testid={`hero-slide-${slideIndex + 1}`}
                  data-slide-index={slideIndex + 1}
                  data-active={active ? "true" : "false"}
                  className={`hero-slide col-start-1 row-start-1 grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 ${
                    active ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="hero-slide-kicker" aria-hidden="true">
                      <span className="hero-slide-kicker-line" />
                      <span>{String(slideIndex + 1).padStart(2, "0")}</span>
                      <span className="text-slate2">/</span>
                      <span>{slide.short}</span>
                    </p>
                    <h1 data-testid="hero-headline" className="t-display max-w-[17ch] lg:!text-[clamp(2.35rem,1.1rem+2.8vw,4rem)]">{slide.headline}</h1>
                    <div className="mt-5 t-lead text-slate2 max-w-[54ch]">{slide.body}</div>
                    <div className="hero-cta-reveal mt-7 flex flex-wrap items-center gap-x-4 gap-y-3" style={{ "--cta-delay": "120ms" }}>
                      <HeroAction action={slide.primary} testId="hero-primary" />
                      <HeroAction action={slide.secondary} secondary testId="hero-secondary" />
                    </div>
                  </div>
                  <div className="hero-art-reveal w-full max-w-[500px] mx-auto" style={{ "--art-delay": "80ms" }}>
                    <HeroVisual
                      variant={slide.art}
                      index={slideIndex + 1}
                      short={slide.short}
                      reduce={reduce}
                      onSwipe={(direction) => go(index + direction)}
                    />
                  </div>
                </div>
              );
            })}
          </div>

        <div className={`mt-3 ${reduce ? "hidden" : ""}`} aria-hidden="true">
          <div className="hero-progress">
            <span key={index} className="hero-progress-fill" style={{ animationPlayState: paused ? "paused" : "running" }} />
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1 border-t border-tone-3 pt-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            data-testid="hero-prev"
            className="grid size-11 place-items-center rounded-full text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>

          <div className="flex items-center" role="group" aria-label="Choose a hero slide">
            {SLIDES.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                aria-current={slideIndex === index ? "true" : undefined}
                aria-label={`Show slide ${slideIndex + 1}: ${slide.short}`}
                data-testid={`hero-dot-${slideIndex + 1}`}
                onClick={() => go(slideIndex)}
                className="hero-dot flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2"
              >
                <span className={`h-2 rounded-full transition-[width,background-color] duration-300 ${slideIndex === index ? "w-8 bg-sunink" : "w-2 bg-tone-3 hover:bg-slate2"}`} />
                <span className="hero-dot-label hidden text-[11px] font-semibold text-night lg:inline">{slide.short}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            data-testid="hero-next"
            className="grid size-11 place-items-center rounded-full text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              data-testid="hero-play-toggle"
              className="grid size-11 place-items-center rounded-full text-night transition-colors hover:bg-tone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunink/40 focus-visible:ring-offset-2"
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} className="translate-x-px" aria-hidden="true" />}
            </button>
            <p className="t-small min-w-9 text-right font-semibold text-slate2">
              {index + 1} / {SLIDES.length}
            </p>
          </div>
        </div>
        <div className="hero-drag-hint mt-2" aria-hidden="true">
          <MoveHorizontal size={14} />
          Drag the card or swipe to explore
        </div>
        </div>
      </div>
    </section>
  );
}
