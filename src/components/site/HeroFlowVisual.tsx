import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { Check, Coffee, Heart, House, MessageCircle, Package, Pause, Play, Shirt, ShoppingBag, Wallet } from "lucide-react";
import GumaArt from "@/components/site/GumaArt";

/*
  The hero picture: one order travelling a loop of four stations, told in pictures first.

  Chat (GumaChat) → Order (GumaKart) → Paid (GumaPay) → Delivered (BayanGo), and the road
  closes back to the chat because the delivered buyer orders again. The stations reuse the
  site's own GumaArt scenes, so the picture speaks the same visual language as the rest of
  guma.one. Words are one big word per step, one short line and the module name.

  Motion: a token rides the road between stations and is absorbed by the next one, so the
  eye follows a single order. It pauses on hover or focus, off screen and in a hidden tab;
  with reduced motion there is no travel, only the highlight moving station to station.

  All words come in through `copy`, so the English and Taglish trees share one component.
*/

type BizKey = "apparel" | "cafe" | "reseller";

export interface HeroFlowCopy {
  title: string;
  summary: string;
  play: string;
  pause: string;
  businessGroup: string;
  example: string;
  businesses: Record<BizKey, { label: string; ask: string }>;
  steps: [StepCopy, StepCopy, StepCopy, StepCopy];
}

interface StepCopy {
  word: string;
  line: string;
}

export const HERO_FLOW_EN: HeroFlowCopy = {
  title: "One order, chat to doorstep",
  summary:
    "An example order: a buyer chats, the chat becomes a GumaKart order, the buyer pays by GCash or Maya, and a local BayanGo rider delivers it. Then the buyer comes back for the next one.",
  play: "Play",
  pause: "Pause",
  businessGroup: "Show the example for",
  example: "Example",
  businesses: {
    apparel: { label: "Apparel", ask: "HM po?" },
    cafe: { label: "Café", ask: "Pa-order po!" },
    reseller: { label: "Reseller", ask: "Pa-lock po!" },
  },
  steps: [
    { word: "Chat", line: "A buyer messages you." },
    { word: "Order", line: "The chat becomes a GumaKart order." },
    { word: "Paid", line: "The buyer pays by GCash or Maya." },
    { word: "Delivered", line: "A local rider brings it to the door." },
  ],
};

const BUSINESSES: Record<BizKey, { Icon: typeof Shirt; price: string }> = {
  apparel: { Icon: Shirt, price: "₱680" },
  cafe: { Icon: Coffee, price: "₱540" },
  reseller: { Icon: Package, price: "₱1,450" },
};

const BIZ_ORDER: BizKey[] = ["apparel", "cafe", "reseller"];

const STATIONS = [
  { scene: "chat", module: "GumaChat", StampIcon: MessageCircle, x: 23, y: 22 },
  { scene: "shop", module: "GumaKart", StampIcon: ShoppingBag, x: 77, y: 22 },
  { scene: "payment", module: "GumaPay", StampIcon: Wallet, x: 77, y: 63 },
  { scene: "rider", module: "BayanGo", StampIcon: House, x: 23, y: 63 },
] as const;

/* Stage coordinates: 100 wide by 90 tall, the same aspect as the stage box. */
const VIEW_W = 100;
const VIEW_H = 90;
const ROAD = "M 33 22 H 67 Q 77 22 77 32 V 53 Q 77 63 67 63 H 33 Q 23 63 23 53 V 32 Q 23 22 33 22 Z";

const DWELL_MS = 2400;
const DWELL_REDUCED_MS = 4200;
const LEG_S = 1.1;
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const INK = "#0D243D";
const EMERALD = "#0F5E48";

/* What rides the road on each leg: the chat, then the order, then the rider, then a returning heart. */
function LegToken({ leg }: { leg: number }) {
  if (leg === 2) {
    return (
      <>
        <circle r="5.2" fill="#FFFFFF" stroke={INK} strokeOpacity="0.12" strokeWidth="0.4" />
        <image href="/logos/icon-bayango.png" x="-3.6" y="-3.6" width="7.2" height="7.2" />
      </>
    );
  }
  const tone = [
    { fill: "#D7EDA9", Icon: MessageCircle, color: EMERALD },
    { fill: "#FBE4B9", Icon: Package, color: INK },
    null,
    { fill: "#F8D3C4", Icon: Heart, color: "#C4553A" },
  ][leg]!;
  const { Icon } = tone;
  return (
    <>
      <circle r="5.2" fill={tone.fill} stroke={INK} strokeOpacity="0.12" strokeWidth="0.4" />
      <Icon x={-3} y={-3} width={6} height={6} color={tone.color} strokeWidth={2.4} />
    </>
  );
}

export default function HeroFlowVisual({ copy = HERO_FLOW_EN }: { copy?: HeroFlowCopy }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [biz, setBiz] = useState<BizKey>("apparel");
  const [step, setStep] = useState(0);
  const [leg, setLeg] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const rootRef = useRef<HTMLElement>(null);
  const roadRef = useRef<SVGPathElement>(null);
  const tokenRef = useRef<SVGGElement>(null);
  const fractions = useRef<number[]>([0, 0.25, 0.5, 0.75]);
  const flight = useRef<{ stop: () => void } | null>(null);

  const running = !paused && !hovering && inView && tabVisible;

  // Where each station sits along the road, measured once from the real path.
  useLayoutEffect(() => {
    const road = roadRef.current;
    if (!road) return;
    const length = road.getTotalLength();
    fractions.current = STATIONS.map((s) => {
      let best = 0;
      let bestDistance = Infinity;
      for (let i = 0; i <= 400; i++) {
        const point = road.getPointAtLength((i / 400) * length);
        const distance = (point.x - s.x) ** 2 + (point.y - s.y) ** 2;
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i / 400;
        }
      }
      return best;
    });
  }, []);

  // Nonessential loops stop off screen and in background tabs.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(root);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const placeToken = useCallback((progress: number, scale: number, opacity: number) => {
    const road = roadRef.current;
    const token = tokenRef.current;
    if (!road || !token) return;
    const point = road.getPointAtLength(((progress % 1) + 1) % 1 * road.getTotalLength());
    token.setAttribute("transform", `translate(${point.x} ${point.y}) scale(${scale})`);
    token.setAttribute("opacity", String(opacity));
  }, []);

  const stopFlight = useCallback(() => {
    flight.current?.stop();
    flight.current = null;
    setLeg(null);
  }, []);

  // The loop: rest at a station, then (with motion) ride to the next one and hand over.
  useEffect(() => {
    if (!running) return undefined;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      const next = (step + 1) % STATIONS.length;
      if (reduceMotion) {
        setStep(next);
        return;
      }
      const from = fractions.current[step]!;
      const toRaw = fractions.current[next]!;
      const to = toRaw <= from ? toRaw + 1 : toRaw;
      setLeg(step);
      flight.current = animate(0, 1, {
        duration: LEG_S,
        ease: EASE_OUT,
        onUpdate: (t) => {
          const grow = Math.min(1, t / 0.15);
          const shrink = t > 0.85 ? (1 - t) / 0.15 : 1;
          placeToken(from + (to - from) * t, 0.55 + 0.45 * Math.min(grow, shrink), Math.min(grow, shrink));
        },
        onComplete: () => {
          if (cancelled) return;
          flight.current = null;
          setLeg(null);
          setStep(next);
        },
      });
    }, reduceMotion ? DWELL_REDUCED_MS : DWELL_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      flight.current?.stop();
      flight.current = null;
    };
  }, [running, step, reduceMotion, placeToken]);

  // Interrupting the loop (pause, a station click) never leaves a token stranded mid-road.
  useEffect(() => {
    if (!running) setLeg(null);
  }, [running]);

  const goTo = (index: number) => {
    stopFlight();
    setStep(index);
  };

  const { Icon: ProductIcon, price } = BUSINESSES[biz];
  const current = copy.steps[step]!;
  const station = STATIONS[step]!;
  const fade = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 8, filter: "blur(4px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, exit: { opacity: 0, y: -6, filter: "blur(4px)" } };

  return (
    <figure
      ref={rootRef}
      aria-label={copy.title}
      className="relative mx-auto w-full max-w-[540px] select-none lg:ml-auto lg:mr-0"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovering(false);
      }}
    >
      <div className="relative overflow-hidden rounded-[24px] bg-[#F7F4EC] p-4 shadow-[0_28px_56px_-28px_rgba(13,36,61,0.45)] sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{ backgroundImage: "radial-gradient(rgba(13,36,61,0.09) 1.2px, transparent 1.2px)", backgroundSize: "18px 18px" }}
        />

        <div className="relative flex items-center justify-between gap-3">
          <p className="font-spartan text-[15px] font-bold text-[#0D243D]">{copy.title}</p>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0D243D] shadow-[0_2px_6px_-2px_rgba(13,36,61,0.25)] transition-[background-color,transform] duration-150 hover:bg-[#E4F1E8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EC]"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            {paused ? copy.play : copy.pause}
          </button>
        </div>

        {/* The stage: the road, four stations, the order ticket in the middle and the travelling token. */}
        <div className="relative mt-3 w-full" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d={ROAD} fill="none" stroke="#EAD6B9" strokeWidth="5.5" strokeLinejoin="round" />
            <path ref={roadRef} d={ROAD} fill="none" stroke="#FBF8F1" strokeWidth="0.7" strokeDasharray="2.2 2.4" strokeLinecap="round" />
          </svg>

          {/* The order ticket: one record that collects a stamp at every station. */}
          <div
            className="absolute left-1/2 top-[50%] flex w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl bg-white px-2 py-2.5 shadow-[0_10px_22px_-12px_rgba(13,36,61,0.5)]"
            aria-hidden="true"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#43556B]">{copy.example}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={biz} {...fade} transition={{ duration: 0.25 }} className="mt-1.5 grid size-10 place-items-center rounded-xl bg-[#FBE4B9] text-[#0D243D]">
                <ProductIcon className="size-5" strokeWidth={2.2} />
              </motion.span>
            </AnimatePresence>
            <span className="mt-1.5 font-spartan text-[17px] font-bold tabular-nums leading-none text-[#0D243D]">{price}</span>
            <span className="mt-2 flex gap-1">
              {STATIONS.map(({ module, StampIcon }, index) => {
                const done = index <= step;
                return (
                  <motion.span
                    key={module}
                    animate={{ backgroundColor: done ? EMERALD : "#E6EFF5", color: done ? "#FFFFFF" : "#8FA3B6", scale: done && index === step && !reduceMotion ? [1, 1.25, 1] : 1 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="grid size-[18px] place-items-center rounded-full"
                  >
                    <StampIcon className="size-2.5" strokeWidth={2.6} />
                  </motion.span>
                );
              })}
            </span>
          </div>

          {STATIONS.map(({ scene, module, x, y }, index) => {
            const active = index === step;
            const done = index < step;
            const word = copy.steps[index]!.word;
            return (
              <div key={module} className="absolute w-[28%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${(y / VIEW_H) * 100}%` }}>
                <motion.button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`${module}: ${word}`}
                  aria-current={active ? "step" : undefined}
                  animate={{
                    scale: active ? (reduceMotion ? 1.04 : [1, 1.1, 1.04]) : 0.94,
                    filter: active || done ? "saturate(1)" : "saturate(0.35)",
                    opacity: active || done ? 1 : 0.7,
                  }}
                  transition={{ duration: active ? 0.55 : 0.3, ease: EASE_OUT }}
                  className={`relative block aspect-square w-full overflow-hidden rounded-full bg-white outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#0D243D] ${
                    active
                      ? "shadow-[0_0_0_4px_#0F5E48,0_14px_28px_-12px_rgba(15,94,72,0.6)]"
                      : done
                        ? "shadow-[0_0_0_3px_#A9D95F]"
                        : "shadow-[0_0_0_2px_rgba(13,36,61,0.12)]"
                  }`}
                >
                  <GumaArt scene={scene} className="absolute inset-0 h-full w-full" />
                </motion.button>
                {index === 0 && (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={biz}
                      {...fade}
                      transition={{ duration: 0.25 }}
                      className="pointer-events-none absolute -right-[16%] -top-[4%] z-10 whitespace-nowrap rounded-2xl rounded-bl-sm bg-[#0F5E48] px-2.5 py-1 font-spartan text-[13px] font-bold text-white shadow-[0_4px_10px_-4px_rgba(13,36,61,0.6)]"
                    >
                      {copy.businesses[biz].ask}
                    </motion.span>
                  </AnimatePresence>
                )}
                {done && (
                  <span className="absolute right-[6%] top-[6%] grid size-6 place-items-center rounded-full bg-[#A9D95F] text-[#0D243D] shadow-[0_2px_6px_-2px_rgba(13,36,61,0.45)]" aria-hidden="true">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                )}
                <span
                  className={`mt-2 block text-center text-[12px] font-bold transition-colors duration-200 ${active ? "text-[#0F5E48]" : "text-[#43556B]"}`}
                  aria-hidden="true"
                >
                  {module}
                </span>
              </div>
            );
          })}

          <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <g ref={tokenRef} opacity="0">
              {leg !== null && <LegToken leg={leg} />}
            </g>
          </svg>
        </div>

        {/* The words: one big word, one short line, the module that does it. */}
        <div className="relative mt-1 min-h-[86px] text-center" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} {...fade} transition={{ duration: 0.32, ease: EASE_OUT }}>
              <p className="font-spartan text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] font-bold leading-none tracking-[-0.02em] text-[#0D243D]">{current.word}</p>
              <p className="mt-2 text-[15px] leading-snug text-[#43556B]">
                {current.line} <span className="font-semibold text-[#0F5E48]">{station.module}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div role="group" aria-label={copy.businessGroup} className="relative mt-3 flex justify-center gap-1.5">
          {BIZ_ORDER.map((key) => {
            const { Icon } = BUSINESSES[key];
            const selected = key === biz;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setBiz(key);
                  goTo(0);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EC] ${
                  selected ? "bg-[#0D243D] text-white" : "bg-white/70 text-[#43556B] hover:bg-white hover:text-[#0D243D]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.businesses[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <figcaption className="sr-only">
        {copy.summary}
        <ol>
          {copy.steps.map((s, index) => (
            <li key={s.word}>
              {s.word}: {s.line} ({STATIONS[index]!.module})
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
