import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  Check,
  Clock,
  History,
  MapPin,
  MessageCircle,
  Repeat,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Store,
  Wallet,
} from "lucide-react";

/*
  The seller hero visual: one sample Philippine social-commerce order moves from chat to delivery
  through the four GUMA OS stages. It plays by itself (one stage every 1.2s), fills the rail as it
  goes, and any card can be hovered, focused or tapped to pause and inspect that stage.

  Pure React state + Tailwind transitions, no animation library. Self-contained on purpose: the
  colours are fixed to the seller-page palette so the component can be dropped anywhere.
*/

const STEP_MS = 1200;

const STAGES: ReadonlyArray<{ app: string; title: string; Icon: typeof MessageCircle }> = [
  { app: "GumaChat", title: "Chat trigger", Icon: MessageCircle },
  { app: "GumaPay", title: "Payment matched", Icon: Wallet },
  { app: "BayanGo", title: "Rider booked", Icon: Bike },
  { app: "Guma Kart", title: "Customer saved", Icon: ShoppingBag },
];

export interface HeroFlowVisualProps {
  className?: string;
}

/* Respect the OS motion setting: the flow arrives complete instead of playing by itself. */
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

function MicroTag({ icon: Icon, children }: { icon: typeof MessageCircle; children: string }) {
  return (
    <span className="mt-2 flex items-start gap-1.5 text-[10.5px] font-semibold leading-snug text-[#0F5E48]">
      <Icon size={12} className="mt-px shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </span>
  );
}

function StatusPill({ icon: Icon, children }: { icon: typeof MessageCircle; children: string }) {
  return (
    <span className="mt-2 flex w-fit max-w-full items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold leading-snug text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/10">
      <Icon size={12} className="shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </span>
  );
}

function ChatTrigger() {
  return (
    <>
      <span className="mt-3 block rounded-xl border border-slate-200/70 bg-slate-50/80 p-2.5">
        <span className="flex items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0D243D] text-[9px] font-bold text-white">AR</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[11px] font-semibold text-[#0D243D]">Angela R.</span>
            <span className="block text-[9.5px] text-slate-500">Messenger</span>
          </span>
        </span>
        <span className="mt-2 block rounded-lg rounded-tl-[3px] bg-white px-2.5 py-1.5 text-[11.5px] leading-snug text-[#0D243D] ring-1 ring-slate-200/70">
          2x Wintermelon Milk Tea (Large), deliver to Balibago, Angeles
        </span>
      </span>
      <MicroTag icon={Sparkles}>Intent detected • Order #1042 created</MicroTag>
    </>
  );
}

function PaymentMatched() {
  return (
    <>
      <span className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 p-2.5">
        <span className="min-w-0">
          <span className="block text-[9px] font-semibold uppercase tracking-[0.08em] text-slate-500">Order total</span>
          <span className="mt-0.5 block text-[17px] font-bold leading-none tabular-nums text-[#0D243D]">₱280.00</span>
        </span>
        <span className="shrink-0 text-right">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0070E0]/10 px-1.5 py-0.5 text-[9.5px] font-bold text-[#0070E0]">
            <Wallet size={10} aria-hidden="true" />
            GCash
          </span>
          <span className="mt-1 block text-[9.5px] tabular-nums text-slate-500">Ref: •••• 8921</span>
        </span>
      </span>
      <StatusPill icon={BadgeCheck}>Payment Verified Automatically</StatusPill>
    </>
  );
}

function RiderBooked() {
  return (
    <>
      <span className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 px-2.5 py-2">
        <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-semibold text-[#0D243D]">
          <Store size={12} className="shrink-0 text-slate-500" aria-hidden="true" />
          <span className="truncate">Liza's Milk Tea</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-slate-400" aria-hidden="true">
          <span className="block h-px w-3 border-t border-dashed border-slate-300" />
          <Bike size={13} className="text-[#0F5E48]" />
          <ArrowRight size={10} />
        </span>
        <span className="flex min-w-0 items-center gap-1 text-[11px] font-semibold text-[#0D243D]">
          <span className="truncate">Balibago</span>
          <MapPin size={11} className="shrink-0 text-[#0F5E48]" aria-hidden="true" />
        </span>
      </span>
      <StatusPill icon={Clock}>Rider Assigned • 6 mins away</StatusPill>
    </>
  );
}

function CustomerSaved() {
  return (
    <>
      <span className="mt-3 flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50/80 py-1.5 pl-1.5 pr-2.5">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-[9px] font-bold text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/15">AR</span>
        <span className="min-w-0 truncate text-[11px] font-semibold text-[#0D243D]">Angela R.</span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/10">
          <Repeat size={9} aria-hidden="true" />
          3rd Repeat Order
        </span>
      </span>
      <MicroTag icon={History}>Owned customer list • Auto-promo queued</MicroTag>
    </>
  );
}

const VISUALS = [ChatTrigger, PaymentMatched, RiderBooked, CustomerSaved];

function cardClass(state: "active" | "complete" | "pending"): string {
  const base =
    "group flex w-full flex-col rounded-2xl border bg-white p-3 text-left transition-all duration-500 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48]/40 focus-visible:ring-offset-2";
  if (state === "active") {
    return `${base} -translate-y-0.5 border-[#0F5E48]/25 shadow-lg shadow-[#0F5E48]/10 ring-2 ring-[#0F5E48]/20`;
  }
  if (state === "complete") {
    return `${base} border-[#0F5E48]/15 shadow-sm hover:border-[#0F5E48]/30`;
  }
  return `${base} border-slate-200/80 shadow-sm hover:border-[#0F5E48]/25 hover:shadow-md`;
}

function nodeClass(state: "active" | "complete" | "pending"): string {
  const base =
    "relative z-10 grid size-7 shrink-0 place-items-center rounded-full transition-all duration-500 motion-reduce:transition-none";
  if (state === "active") return `${base} bg-[#0F5E48] text-[10px] font-bold tabular-nums text-white ring-4 ring-[#0F5E48]/10`;
  if (state === "complete") return `${base} bg-emerald-50 text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/25`;
  return `${base} bg-white text-[10px] font-semibold tabular-nums text-slate-400 ring-1 ring-inset ring-slate-200`;
}

export function HeroFlowVisual({ className = "" }: HeroFlowVisualProps) {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(() => (reduce ? STAGES.length - 1 : 0));
  const [progress, setProgress] = useState(() => (reduce ? STAGES.length : 1));
  const [playing, setPlaying] = useState(!reduce);
  const [done, setDone] = useState(reduce);
  const [inspect, setInspect] = useState<number | null>(null);

  /* The card in focus: a hovered/focused card wins for the moment, then autoplay continues. */
  const focused = inspect ?? active;
  /* Steps lit (1-4). Hovering ahead fills the rail to that card; it never falls behind progress. */
  const lit = done ? STAGES.length : Math.max(progress, focused + 1);

  /* Autoplay: one stage every STEP_MS, pausing while a card is inspected. */
  useEffect(() => {
    if (!playing || done || inspect !== null) return undefined;

    const timer = window.setTimeout(() => {
      if (active >= STAGES.length - 1) {
        setDone(true);
        setPlaying(false);
        return;
      }
      const next = active + 1;
      setActive(next);
      setProgress((count) => Math.max(count, next + 1));
    }, STEP_MS);

    return () => window.clearTimeout(timer);
  }, [active, playing, done, inspect]);

  /* If reduced motion is turned on mid-visit, settle on the complete flow. */
  useEffect(() => {
    if (!reduce) return;
    setInspect(null);
    setPlaying(false);
    setDone(true);
    setProgress(STAGES.length);
    setActive(STAGES.length - 1);
  }, [reduce]);

  const replay = useCallback(() => {
    setInspect(null);
    setActive(0);
    setProgress(1);
    setDone(false);
    setPlaying(true);
  }, []);

  const toggleAutoplay = () => {
    if (done) {
      replay();
      return;
    }
    setInspect(null);
    setPlaying((value) => !value);
  };

  const selectStage = (index: number) => {
    setActive(index);
    setProgress((count) => Math.max(count, index + 1));
    setPlaying(false);
  };

  return (
    <section aria-label="GUMA OS live order flow, from chat to delivery" className={`relative isolate ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(15,94,72,0.12),transparent)]"
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-[#0D243D]/10">
        {/* Status strip */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#0F5E48]" />
            </span>
            <p className="truncate text-[12px] font-semibold tracking-tight text-[#0D243D]">GUMA OS Live Flow</p>
          </div>

          <button
            type="button"
            onClick={toggleAutoplay}
            aria-label={done ? "Replay the order flow" : playing ? "Pause autoplay" : "Resume autoplay"}
            title={done ? "Replay the flow" : playing ? "Pause autoplay" : "Resume autoplay"}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-semibold text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/15 transition-all duration-300 hover:bg-[#0F5E48]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48]/40 motion-reduce:transition-none"
          >
            {done ? (
              <>
                <RotateCcw size={11} aria-hidden="true" />
                Replay
              </>
            ) : (
              <>
                Auto-play
                <span
                  aria-hidden="true"
                  className={`relative block h-3 w-5 rounded-full transition-colors duration-300 motion-reduce:transition-none ${playing ? "bg-[#0F5E48]" : "bg-slate-300"}`}
                >
                  <span
                    className={`absolute left-0.5 top-0.5 block size-2 rounded-full bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none ${playing ? "translate-x-2" : "translate-x-0"}`}
                  />
                </span>
              </>
            )}
          </button>
        </div>

        {/* The four connected stages */}
        <ol className="grid gap-y-3 px-3 py-3">
          {STAGES.map((stage, index) => {
            const state = index === focused ? "active" : index < lit ? "complete" : "pending";
            const Visual = VISUALS[index];
            const isLast = index === STAGES.length - 1;

            return (
              <li key={stage.app} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2.5">
                <span className="relative flex justify-center">
                  {/* The rail starts under this node and reaches the next one across the gap-y-3. */}
                  {!isLast && (
                    <span aria-hidden="true" className="absolute -bottom-3 top-7 w-0.5 overflow-hidden rounded-full bg-slate-200">
                      <span
                        className={`block h-full w-full origin-top rounded-full bg-[#0F5E48] transition-all duration-500 motion-reduce:transition-none ${index < lit - 1 ? "scale-y-100" : "scale-y-0"}`}
                      />
                    </span>
                  )}
                  <span className={nodeClass(state)} aria-hidden="true">
                    {state === "complete" ? <Check size={13} strokeWidth={3} /> : index + 1}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => selectStage(index)}
                  onMouseEnter={() => setInspect(index)}
                  onMouseLeave={() => setInspect((value) => (value === index ? null : value))}
                  onFocus={() => setInspect(index)}
                  onBlur={() => setInspect((value) => (value === index ? null : value))}
                  aria-current={state === "active" ? "step" : undefined}
                  aria-label={`Stage ${index + 1}: ${stage.title} (${stage.app})`}
                  className={cardClass(state)}
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9.5px] font-bold text-[#0F5E48] ring-1 ring-inset ring-[#0F5E48]/10">
                      <stage.Icon size={11} aria-hidden="true" />
                      {stage.app}
                    </span>
                    <span className="truncate text-[11.5px] font-semibold text-[#0D243D]">{stage.title}</span>
                  </span>

                  <Visual />
                </button>
              </li>
            );
          })}
        </ol>

        {/* Progress + replay */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 px-3.5 py-2.5">
          <div className="flex items-center gap-1" aria-hidden="true">
            {STAGES.map((stage, index) => (
              <span
                key={stage.app}
                className={`block h-1.5 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                  index < lit ? "w-4 bg-[#0F5E48]" : "w-1.5 bg-slate-200"
                } ${index === focused ? "w-5" : ""}`}
              />
            ))}
          </div>

          <p className="whitespace-nowrap text-[10px] font-medium tabular-nums text-slate-500">
            Step {focused + 1} of {STAGES.length}
          </p>

          <div className="flex w-[92px] justify-end">
            <button
              type="button"
              onClick={replay}
              aria-hidden={!done}
              tabIndex={done ? 0 : -1}
              className={`inline-flex items-center gap-1 rounded-full bg-[#0F5E48] px-2.5 py-1 text-[10px] font-semibold text-white transition-all duration-500 hover:bg-[#0D243D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E48]/40 motion-reduce:transition-none ${
                done ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0"
              }`}
            >
              <RotateCcw size={10} aria-hidden="true" />
              Replay Flow
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroFlowVisual;
