import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Bike,
  Check,
  MessageCircle,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Wallet,
} from "lucide-react";

/*
  A 12-second, player-controlled illustration of the GUMA OS moat, for the seller hero.

  Act 1: the order scatters across four apps.
  Act 2: one order becomes one record, with nothing retyped.
  Act 3: the record compounds into an owned, repeat customer.

  Everything derives from a single `time` value, so play, pause and chapter seeks stay in sync.
  Pure React state + Tailwind transitions, no animation library, no images.
*/

const ACT_MS = 4000;
const TOTAL_MS = ACT_MS * 3;
const TICK_MS = 100;

const ACTS = [
  { key: "chat", label: "Chat", caption: "Nagsisimula sa chat.", sub: "Apat na app. Apat na beses i-retype. Isang order ang nanganganib." },
  { key: "flow", label: "Flow", caption: "Isang order. Isang record.", sub: "Naitugma ang bayad, na-book ang rider, na-save ang customer." },
  { key: "moat", label: "Moat", caption: "Lumalakas nang lumalakas ang moat.", sub: "Nagagaya ang features. Hindi ang history ng customer." },
] as const;

const ORDER_ROWS = [
  { app: "GumaChat", text: "Na-capture ang order", Icon: MessageCircle },
  { app: "GumaPay", text: "₱280, na-match", Icon: Wallet },
  { app: "BayanGo", text: "Na-book ang rider · 6 mins", Icon: Bike },
  { app: "Guma Kart", text: "Na-save ang customer", Icon: ShoppingBag },
];

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const countTo = (target: number, progress: number) => Math.round(target * clamp01(progress));

function formatTime(ms: number) {
  const seconds = Math.floor(Math.max(0, ms) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/* Respect the OS motion setting: the demo arrives on its final frame instead of playing. */
function usePrefersReducedMotion(): boolean {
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

export interface MoatDemoProps {
  className?: string;
}

export function MoatDemo({ className = "" }: MoatDemoProps) {
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [time, setTime] = useState(() => (reduce ? TOTAL_MS : 0));
  const [playing, setPlaying] = useState(!reduce);
  const [done, setDone] = useState(reduce);

  const act = Math.min(Math.floor(time / ACT_MS), ACTS.length - 1);
  const inAct = Math.min(time, TOTAL_MS) - act * ACT_MS;

  /* Hold at the first frame until the demo is actually on screen, so mobile visitors do not miss act 1. */
  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  /* One clock drives the scenes, the progress bar, the reveals and the counters. */
  useEffect(() => {
    if (!playing || done || !inView) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setTime((value) => Math.min(value + TICK_MS, TOTAL_MS));
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [playing, done, inView]);

  useEffect(() => {
    if (time < TOTAL_MS || done) return;
    setDone(true);
    setPlaying(false);
  }, [time, done]);

  /* If reduced motion is turned on mid-visit, settle on the final frame. */
  useEffect(() => {
    if (!reduce) return;
    setTime(TOTAL_MS);
    setPlaying(false);
    setDone(true);
  }, [reduce]);

  const toggle = () => {
    if (done) {
      setTime(0);
      setDone(false);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  };

  const seek = (index: number) => {
    setTime(index * ACT_MS);
    setDone(false);
    setPlaying(true);
  };

  const actWidth = (index: number) => (index < act ? 100 : index > act ? 0 : Math.min((inAct / ACT_MS) * 100, 100));

  const paid = countTo(280, act > 1 ? 1 : act === 1 ? (inAct - 150) / 700 : 0);
  const orders = act === 2 ? countTo(3, (inAct - 150) / 800) : 0;
  const lifetime = act === 2 ? countTo(840, (inAct - 200) / 900) : 0;
  const repeats = act === 2 ? countTo(2, (inAct - 400) / 700) : 0;

  const owned = act >= 1 ? 1 : 0;
  const retyped = act === 0 ? 4 : 0;
  const rowLit = (index: number) => act > 1 || (act === 1 && inAct >= 250 + index * 750);

  const layerClass = (index: number) =>
    `absolute inset-0 p-4 transition-all ease-out motion-reduce:transition-none ${
      act === index
        ? "z-10 translate-y-0 scale-100 opacity-100 delay-200 duration-500"
        : "pointer-events-none z-0 translate-y-2 scale-[0.98] opacity-0 delay-0 duration-200"
    }`;

  return (
    <section ref={sectionRef} aria-label="Demo ng product moat ng GUMA OS: isang order, nagiging customer na sa iyo at bumabalik" className={`relative isolate ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(15,94,72,0.10),transparent)]"
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-[#0D243D]/10">
        {/* Mini player strip */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#0F5E48]" />
            </span>
            <p className="truncate text-[12px] font-semibold tracking-tight text-[#0D243D]">
              GUMA OS <span className="mx-1 font-normal text-slate-300">·</span>
              <span className="font-medium text-slate-500">ang moat, sa 12 segundo</span>
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/15">
            Act {act + 1}/3
          </span>
        </div>

        {/* The screen */}
        <div className="relative bg-slate-50/70">
          <div className="relative aspect-square">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle,rgba(13,36,61,0.08)_1px,transparent_1px)] [background-size:18px_18px]"
            />

            {/* Act 1: the same order, scattered */}
            <div className={layerClass(0)} aria-hidden={act !== 0}>
              <div className="absolute left-[3%] top-[4%] w-[54%] -rotate-6 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
                <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                  <MessageCircle size={10} aria-hidden="true" />
                  Messenger
                </p>
                <p className="mt-1 text-[11px] font-medium leading-snug text-[#0D243D]">“2x wintermelon po, large”</p>
                <p className="mt-0.5 text-[9px] text-slate-400">deliver sa Balibago</p>
              </div>

              <div className="absolute right-[4%] top-[16%] w-[38%] rotate-6 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
                <p className="flex items-center gap-1 text-[9px] font-semibold text-[#0070E0]">
                  <Wallet size={10} aria-hidden="true" />
                  GCash
                </p>
                <p className="mt-0.5 text-[16px] font-bold leading-tight tabular-nums text-[#0D243D]">₱280.00</p>
                <p className="text-[8.5px] text-slate-400">Naipadala ang screenshot</p>
              </div>

              <div className="absolute left-[6%] top-[48%] w-[48%] -rotate-3 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
                <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                  <Bike size={10} aria-hidden="true" />
                  Text sa rider
                </p>
                <p className="mt-1 text-[10.5px] font-medium leading-snug text-[#0D243D]">“Saan po pick-up?”</p>
              </div>

              <div className="absolute bottom-[7%] right-[5%] w-[42%] rotate-3 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
                <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                  <NotebookPen size={10} aria-hidden="true" />
                  Notebook
                </p>
                <span className="mt-1.5 block h-1 w-4/5 rounded bg-slate-200" />
                <span className="mt-1 block h-1 w-3/5 rounded bg-slate-200" />
                <p className="mt-1 text-[8.5px] font-semibold text-rose-500">Order #1042?</p>
              </div>
            </div>

            {/* Act 2: the same order, written once */}
            <div className={layerClass(1)} aria-hidden={act !== 1}>
              <div className="flex h-full items-center justify-center">
                <div className="w-full max-w-[390px] rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-lg shadow-[#0D243D]/5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-slate-400">Order #1042</p>
                      <p className="truncate text-[12.5px] font-semibold text-[#0D243D]">Angela R. · Balibago</p>
                    </div>
                    <p className="shrink-0 text-[18px] font-bold leading-tight tabular-nums text-[#0D243D]">₱{paid.toFixed(2)}</p>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {ORDER_ROWS.map((row, index) => {
                      const lit = rowLit(index);
                      return (
                        <li
                          key={row.app}
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-all duration-500 motion-reduce:transition-none ${
                            lit ? "border-[#0F5E48]/15 bg-white" : "border-slate-200/60 bg-slate-50/60"
                          }`}
                        >
                          <span
                            className={`grid size-5 shrink-0 place-items-center rounded-full transition-all duration-500 motion-reduce:transition-none ${
                              lit ? "bg-[#0F5E48] text-white" : "bg-white text-slate-300 ring-1 ring-slate-200"
                            }`}
                          >
                            {lit ? <Check size={10} strokeWidth={3} aria-hidden="true" /> : <span className="size-1 rounded-full bg-slate-300" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className={`block text-[9.5px] font-semibold ${lit ? "text-[#0F5E48]" : "text-slate-400"}`}>{row.app}</span>
                            <span className={`block truncate text-[11px] font-medium ${lit ? "text-[#0D243D]" : "text-slate-400"}`}>{row.text}</span>
                          </span>
                          <row.Icon size={13} className={lit ? "text-[#0F5E48]" : "text-slate-300"} aria-hidden="true" />
                        </li>
                      );
                    })}
                  </ul>

                  <p className="mt-2.5 flex items-center gap-1 text-[9.5px] font-semibold text-[#0F5E48]">
                    <BadgeCheck size={11} aria-hidden="true" />
                    One record · walang ni-retype
                  </p>
                </div>
              </div>
            </div>

            {/* Act 3: the record starts compounding */}
            <div className={layerClass(2)} aria-hidden={act !== 2}>
              <div className="flex h-full items-center justify-center">
                <div className="w-full max-w-[390px] rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-lg shadow-[#0D243D]/5">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-50 text-[10px] font-bold text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/15">
                      AR
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold text-[#0D243D]">Angela R.</p>
                      <p className="text-[9.5px] text-slate-400">GCash · Balibago, Angeles</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F5E48] px-2 py-0.5 text-[8.5px] font-bold tracking-[0.06em] text-white">
                      <ShieldCheck size={10} aria-hidden="true" />
                      SA IYO
                    </span>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2 rounded-xl bg-slate-50/80 px-3 py-2.5">
                    <div>
                      <p className="text-[8.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">Lifetime value</p>
                      <p className="mt-1 text-[26px] font-bold leading-none tabular-nums text-[#0D243D]">₱{lifetime}</p>
                    </div>
                    <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
                      {[0.4, 0.7, 1].map((height, index) => (
                        <span
                          key={height}
                          className="block w-2.5 rounded-t-sm bg-[#0F5E48]/80 transition-all duration-700 motion-reduce:transition-none"
                          style={{ height: act === 2 ? `${height * 100}%` : "0%", transitionDelay: `${120 + index * 120}ms` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1">
                    {["1st", "2nd", "3rd"].map((label, index) => (
                      <span
                        key={label}
                        className={`flex-1 rounded-md px-1 py-1 text-center text-[8.5px] font-semibold tabular-nums transition-colors duration-500 motion-reduce:transition-none ${
                          index < orders ? "bg-emerald-50 text-[#0F5E48]" : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {label} · ₱280
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-2 ring-1 ring-inset ring-[#0F5E48]/10">
                    <Send size={11} className="shrink-0 text-[#0F5E48]" aria-hidden="true" />
                    <span className="text-[10px] font-semibold text-[#0F5E48]">Nakapila ang payday promo</span>
                    <Check size={11} className="ml-auto shrink-0 text-[#0F5E48]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Caption */}
        <div className="border-t border-slate-200/80 px-3.5 pb-3 pt-3">
          <div className="relative h-[38px]">
            {ACTS.map((item, index) => (
              <div
                key={item.key}
                aria-hidden={act !== index}
                className={`absolute inset-0 transition-all motion-reduce:transition-none ${
                  act === index ? "translate-y-0 opacity-100 delay-150 duration-300" : "translate-y-1 opacity-0 delay-0 duration-150"
                }`}
              >
                <p className="text-[13px] font-semibold text-[#0D243D]">{item.caption}</p>
                <p className="mt-0.5 truncate text-[11px] leading-snug text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Player controls */}
        <div className="px-3.5 pb-3">
          <div className="flex gap-1" aria-hidden="true">
            {ACTS.map((item, index) => (
              <span key={item.key} className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200/80">
                <span
                  className="block h-full rounded-full bg-[#0F5E48] transition-all duration-150 ease-linear motion-reduce:transition-none"
                  style={{ width: `${actWidth(index)}%` }}
                />
              </span>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggle}
              aria-label={done ? "Ulitin ang moat demo" : playing ? "I-pause ang moat demo" : "I-play ang moat demo"}
              className={`flex h-7 shrink-0 items-center justify-center gap-1 rounded-full bg-[#0F5E48] text-white transition-all duration-300 hover:bg-[#0D243D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48]/40 focus-visible:ring-offset-2 motion-reduce:transition-none ${
                done ? "px-2.5" : "w-7"
              }`}
            >
              {done ? (
                <>
                  <RotateCcw size={12} aria-hidden="true" />
                  <span className="text-[9.5px] font-semibold">Ulitin</span>
                </>
              ) : playing ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} className="translate-x-px" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-0.5">
              {ACTS.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => seek(index)}
                  aria-current={act === index ? "step" : undefined}
                  aria-label={`${item.label}: i-play ang act ${index + 1} ng 3`}
                  className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold transition-colors duration-200 ${
                    act === index ? "bg-emerald-50 text-[#0F5E48]" : "text-slate-400 hover:text-[#0D243D]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <span className="ml-auto whitespace-nowrap text-[9.5px] font-medium tabular-nums text-slate-500">
              {formatTime(time)} / {formatTime(TOTAL_MS)}
            </span>
          </div>
        </div>

        {/* Moat ledger: the payoff stays visible under every act */}
        <div className="grid grid-cols-3 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-slate-50/60">
          <div className="px-3 py-2.5">
            <p className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.02em] text-slate-400">Customers mo</p>
            <p className={`mt-0.5 text-[16px] font-bold leading-none tabular-nums transition-colors duration-500 ${owned ? "text-[#0F5E48]" : "text-slate-400"}`}>
              {owned}
            </p>
          </div>
          <div className="px-3 py-2.5">
            <p className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.02em] text-slate-400">Ni-retype</p>
            <p className={`mt-0.5 text-[16px] font-bold leading-none tabular-nums transition-colors duration-500 ${retyped ? "text-rose-500" : "text-[#0F5E48]"}`}>
              {retyped}
            </p>
          </div>
          <div className="px-3 py-2.5">
            <p className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.02em] text-slate-400">Ulitang order</p>
            <p className={`mt-0.5 text-[16px] font-bold leading-none tabular-nums transition-colors duration-500 ${repeats ? "text-[#0F5E48]" : "text-slate-400"}`}>
              {repeats}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MoatDemo;
