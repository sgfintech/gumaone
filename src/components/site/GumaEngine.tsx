import { useEffect, useRef, useState } from "react";
import { Cog, Infinity as InfinityIcon, Pause, Play } from "lucide-react";

/*
  GUMA OS automation engine, for the seller hero.

  GUMA OS is the engine at the centre. GumaKart is the gateway at the top left: the shop
  enters GUMA OS through it, while GumaChat, GumaPay and BayanGo orbit the OS. The loop runs
  gateway -> chat -> pay -> deliver, with the owner's GumaKart storefront as the place every
  order belongs.
*/

const STEP_MS = 2400;
const TICK_MS = 100;
const LOOP_MS = STEP_MS * 4;

const STAGES = [
  {
    key: "store",
    app: "GumaKart",
    label: "Gateway",
    title: "Gateway open",
    status: "Gateway",
    logo: "/logos/icon-gumakart.png",
    position: "left-[2%] top-[1%] lg:top-[4%]",
    delay: "0s",
  },
  {
    key: "chat",
    app: "GumaChat",
    label: "Chat",
    title: "Order captured",
    status: "Order in",
    logo: "/logos/icon-gumachat.svg",
    position: "right-[2%] top-[1%] lg:top-[4%]",
    delay: "0.7s",
  },
  {
    key: "pay",
    app: "GumaPay",
    label: "Pay",
    title: "Payment matched",
    status: "GCash paid",
    logo: "/logos/icon-gumapay.svg",
    position: "right-[2%] bottom-[1%] lg:bottom-[5%]",
    delay: "1.4s",
  },
  {
    key: "deliver",
    app: "BayanGo",
    label: "Deliver",
    title: "Rider booked",
    status: "6 min away",
    logo: "/logos/icon-bayango.png",
    position: "left-[2%] bottom-[1%] lg:bottom-[5%]",
    delay: "2.1s",
  },
] as const;

const ENGINE_CSS = `
@keyframes eg-spin { to { transform: rotate(360deg); } }
@keyframes eg-spin-rev { to { transform: rotate(-360deg); } }
@keyframes eg-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes eg-pulse {
  0% { transform: scale(1); opacity: 0.55; }
  70%, 100% { transform: scale(1.35); opacity: 0; }
}
@keyframes eg-dash { to { stroke-dashoffset: -48; } }
@keyframes eg-fade { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }
.eg-spin { animation: eg-spin 34s linear infinite; }
.eg-spin-rev { animation: eg-spin-rev 46s linear infinite; }
.eg-float { animation: eg-float 6s ease-in-out infinite; }
.eg-pulse { animation: eg-pulse 3.4s ease-out infinite; }
.eg-dash { animation: eg-dash 1.8s linear infinite; }
.eg-caption { animation: eg-fade 0.45s ease-out both; }
.eg-stage[data-live="false"] .eg-spin,
.eg-stage[data-live="false"] .eg-spin-rev,
.eg-stage[data-live="false"] .eg-float,
.eg-stage[data-live="false"] .eg-pulse,
.eg-stage[data-live="false"] .eg-dash { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .eg-spin, .eg-spin-rev, .eg-float, .eg-pulse, .eg-dash, .eg-caption { animation: none; }
}
`;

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

export interface GumaEngineProps {
  className?: string;
}

export function GumaEngine({ className = "" }: GumaEngineProps) {
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  const stageIndex = Math.floor(time / STEP_MS) % STAGES.length;
  const stage = STAGES[stageIndex];
  const progress = (time % STEP_MS) / STEP_MS;
  const live = inView && playing;

  /* Hold the engine still until it is on screen. */
  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  /* The loop clock: advances the active stage and the thin progress line. */
  useEffect(() => {
    if (!playing || !inView) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setTime((value) => (value + TICK_MS) % LOOP_MS);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [playing, inView]);

  /* Reduced motion: start still, on the first stage. Play remains available if asked for. */
  useEffect(() => {
    if (!reduce) return;
    setPlaying(false);
    setTime(0);
  }, [reduce]);

  const toggle = () => setPlaying((value) => !value);
  const seek = (index: number) => {
    setTime(index * STEP_MS);
    setPlaying(false);
  };

  return (
    <section ref={sectionRef} aria-label="GUMA OS automation engine: GumaKart is the gateway into the engine, with chat, payment and delivery in orbit around it" className={`relative isolate ${className}`}>
      <style>{ENGINE_CSS}</style>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(15,94,72,0.16),transparent)]"
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#081525] shadow-2xl shadow-[#0D243D]/35">
        {/* Console header: GUMA OS is the engine */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-[#0A1B2E] px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                {live && <span className="absolute inline-flex size-1.5 animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none" />}
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-300/80">GUMA OS</p>
            </div>
            <p className="mt-1 truncate text-[15px] font-semibold leading-tight tracking-tight text-white">The automation engine</p>
          </div>
          <div className="shrink-0 text-right">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-emerald-300 ring-1 ring-inset ring-emerald-300/20">
              <InfinityIcon size={9} aria-hidden="true" />
              Always on
            </span>
            <p className="mt-1.5 text-[8px] font-medium text-white/35">Order #1042</p>
          </div>
        </div>

        {/* Engine stage */}
        <div data-live={live} className="eg-stage relative overflow-hidden bg-[#071324]">
          <div className="relative aspect-square">
            {/* Depth and grid */}
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_65%_at_50%_46%,rgba(16,185,129,0.18),transparent_72%)]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(42%_42%_at_10%_90%,rgba(56,189,248,0.14),transparent_70%)]" />
            <div aria-hidden="true" className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:22px_22px]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/[0.03] via-transparent to-black/25" />
            <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_0_110px_rgba(0,0,0,0.55)]" />

            {/* Orbits */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <span className="block size-[250px] rounded-full border border-white/[0.05] sm:size-[310px]" />
            </div>
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <span className="eg-spin-rev relative block size-[200px] rounded-full border border-dashed border-emerald-300/10 sm:size-[250px]">
                <span className="absolute -top-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-emerald-300/80 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
            </div>
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <span className="eg-spin relative block size-[170px] rounded-full border border-white/[0.06] sm:size-[210px]">
                <span className="absolute right-0 top-1/2 size-1 -translate-y-1/2 rounded-full bg-teal-300/70 shadow-[0_0_6px_rgba(45,212,191,0.8)]" />
              </span>
            </div>

            {/* Directional flow arrows */}
            <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="eg-arc-top" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34D399" stopOpacity="0" />
                  <stop offset="55%" stopColor="#34D399" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="eg-arc-bottom" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
                  <stop offset="55%" stopColor="#34D399" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#34D399" stopOpacity="0.3" />
                </linearGradient>
                <marker id="eg-tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="11" markerHeight="11" orient="auto" markerUnits="userSpaceOnUse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#34D399" fillOpacity="0.9" />
                </marker>
              </defs>
              <path d="M 61 150 A 148 148 0 0 1 339 150" fill="none" stroke="#34D399" strokeOpacity="0.09" strokeWidth="18" strokeLinecap="round" />
              <path d="M 339 250 A 148 148 0 0 1 61 250" fill="none" stroke="#2DD4BF" strokeOpacity="0.08" strokeWidth="18" strokeLinecap="round" />
              <path d="M 61 150 A 148 148 0 0 1 339 150" fill="none" stroke="url(#eg-arc-top)" strokeWidth="5.5" strokeLinecap="round" markerEnd="url(#eg-tip)" />
              <path d="M 339 250 A 148 148 0 0 1 61 250" fill="none" stroke="url(#eg-arc-bottom)" strokeWidth="5.5" strokeLinecap="round" markerEnd="url(#eg-tip)" />
              <path d="M 61 150 A 148 148 0 0 1 339 150" fill="none" className="eg-dash" stroke="#6EE7B7" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 13" />
              <path d="M 339 250 A 148 148 0 0 1 61 250" fill="none" className="eg-dash" stroke="#6EE7B7" strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 13" />
            </svg>

            {/* GUMA OS is the engine at the centre */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <div className="relative flex items-center justify-center">
                <span className="absolute inset-0 m-auto size-[220px] rounded-full bg-emerald-500/12 blur-3xl sm:size-[260px]" />
                <Cog className="eg-spin size-[190px] text-emerald-300/30 sm:size-[240px]" strokeWidth={0.8} />
                <span className="eg-pulse absolute inset-0 m-auto size-[150px] rounded-full border border-emerald-300/25 sm:size-[180px]" />
                <div className="absolute inset-0 m-auto flex size-[132px] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_28%,#0F5E48,#052E24_72%)] shadow-[0_0_0_10px_rgba(7,19,36,0.6),0_0_55px_rgba(16,185,129,0.45)] ring-1 ring-emerald-200/25 sm:size-[156px]">
                  <img src="/logos/guma-os-mark.svg" alt="" className="size-8 sm:size-9" />
                  <img src="/logos/guma-os-wordmark-dark.svg" alt="GUMA OS" className="mt-1.5 h-3.5 w-auto sm:h-4" />
                  <span className="mt-1 text-[6px] font-semibold uppercase tracking-[0.22em] text-emerald-200/60 sm:text-[7px]">The engine</span>
                </div>
              </div>
            </div>

            {/* The tools around the engine */}
            {STAGES.map((item, index) => {
              const active = index === stageIndex;
              return (
                <div key={item.key} className={`absolute z-30 ${item.position}`}>
                  <div className="eg-float" style={{ animationDelay: item.delay }}>
                    <button
                      type="button"
                      onClick={() => seek(index)}
                      aria-label={`${item.app}: ${item.title}`}
                      className={`block w-[76px] rounded-2xl border p-2 text-left backdrop-blur-md transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 sm:w-[92px] ${
                        active
                          ? "scale-[1.04] border-emerald-300/50 bg-white/[0.12] shadow-[0_0_34px_rgba(52,211,153,0.22)]"
                          : item.key === "store"
                            ? "border-lime-300/25 bg-white/[0.06] ring-1 ring-lime-300/20 hover:border-lime-300/40 hover:opacity-100"
                            : "border-white/10 bg-white/[0.045] opacity-80 hover:border-white/25 hover:opacity-100"
                      }`}
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/10 ring-1 ring-inset ring-white/10 sm:size-8">
                        <img src={item.logo} alt="" className="size-5 object-contain sm:size-6" />
                      </span>
                      <span className="mt-1.5 block truncate text-[8.5px] font-semibold leading-tight text-white sm:text-[9px]">{item.app}</span>
                      <span className={`mt-0.5 block text-[7px] sm:text-[8px] ${active ? "text-emerald-300" : "text-white/40"}`}>{item.status}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Console footer */}
        <div className="border-t border-white/10 bg-[#0A1B2E] px-3.5 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause the automation engine" : "Play the automation engine"}
              className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-400 text-[#052E24] transition-colors duration-200 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1B2E] motion-reduce:transition-none"
            >
              {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} className="translate-x-px" aria-hidden="true" />}
            </button>

            <div className="min-w-0 flex-1">
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.12em] text-white/35">Order #1042 · ₱280.00</p>
              <p key={stage.key} className="eg-caption truncate text-[11.5px] font-semibold text-white">
                {stage.title} <span className="text-white/40">·</span> <span className="text-emerald-300">{stage.app}</span>
              </p>
            </div>

            <span className="shrink-0 text-[8.5px] font-medium text-white/30">Loop</span>
          </div>

          <div className="mt-2 h-0.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <span
              className="block h-full rounded-full bg-emerald-400 transition-all duration-150 ease-linear motion-reduce:transition-none"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          <div className="mt-2 grid grid-cols-4 gap-1">
            {STAGES.map((item, index) => (
              <button
                key={item.key}
                type="button"
                onClick={() => seek(index)}
                aria-current={index === stageIndex ? "step" : undefined}
                aria-label={`${item.label}: show ${item.app}`}
                className={`rounded-md px-1 py-1 text-left text-[8px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 ${
                  index === stageIndex
                    ? "bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-300/20"
                    : "text-white/35 hover:text-white/70"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GumaEngine;
