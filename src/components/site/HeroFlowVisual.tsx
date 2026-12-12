import { useEffect, useState } from "react";
import {
  MessageCircle,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
  MapPin,
  Receipt,
  Pause,
  Play,
} from "lucide-react";

type StepKey = "chat" | "order" | "pay" | "deliver";

interface StepConfig {
  id: StepKey;
  label: string;
  module: string;
  caption: string;
}

const STEPS: StepConfig[] = [
  {
    id: "chat",
    label: "CHAT",
    module: "GumaChat",
    caption: "Buyer messages on Messenger — intent detected automatically",
  },
  {
    id: "order",
    label: "ORDER",
    module: "GumaKart",
    caption: "Cart & invoice generated in 1 click without leaving chat",
  },
  {
    id: "pay",
    label: "PAY",
    module: "GumaPay",
    caption: "GCash payment verified & matched — zero fake screenshots",
  },
  {
    id: "deliver",
    label: "DELIVER",
    module: "BayanGo",
    caption: "Waybill created & local rider dispatched to doorstep",
  },
];

export default function HeroFlowVisual() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((previous) => (previous + 1) % STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = STEPS[activeStep];

  return (
    <div
      className="relative w-full max-w-[520px] mx-auto select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-200/40 via-teal-100/30 to-amber-100/30 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_20px_50px_-15px_rgba(15,81,50,0.12)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-800">LIVE ORDER STREAM</span>
            <span className="text-xs text-slate-400">•</span>
            <span className="rounded-md border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-medium text-emerald-700">
              Order #1042
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((value) => !value)}
            aria-label={isPaused ? "Resume animation" : "Pause animation"}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 transition-colors hover:bg-slate-200/50 hover:text-slate-800"
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {isPaused ? "Play" : "Auto"}
          </button>
        </div>

        <div className="space-y-3.5 bg-gradient-to-b from-white to-slate-50/60 p-5">
          <button
            type="button"
            onClick={() => setActiveStep(0)}
            className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all duration-300 ${
              activeStep === 0
                ? "scale-[1.01] border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/15"
                : activeStep > 0
                  ? "border-slate-200/80 bg-white/80 opacity-85 hover:opacity-100"
                  : "border-slate-200/60 bg-slate-50 opacity-60"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-blue-100 bg-blue-50 text-xs font-bold text-blue-600">
                  MC
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-900">Mica Cruz</span>
                    <span className="inline-flex items-center gap-1 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      <MessageCircle className="h-2.5 w-2.5" /> Messenger
                    </span>
                  </div>
                  <p className="mt-1 inline-block rounded-lg rounded-tl-none bg-slate-100 px-3 py-1.5 text-xs text-slate-700">
                    "Sis, mine 2 pcs Oversized Tee (Sand, M)! Send GCash 💕"
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[10px] font-medium text-slate-400">Just now</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStep(activeStep === 2 ? 2 : 1)}
            className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all duration-300 ${
              activeStep === 1 || activeStep === 2
                ? "scale-[1.01] border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/15"
                : activeStep > 2
                  ? "border-slate-200/80 bg-white/80 opacity-85 hover:opacity-100"
                  : "border-slate-200/60 bg-slate-50/70 opacity-55"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-emerald-200/70 bg-emerald-50 text-emerald-700">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-900">2× Oversized Heavy Tee (Sand / M)</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Sparkles className="h-3 w-3 text-emerald-600" />
                    <span>Auto-built by GumaKart</span>
                    <span>•</span>
                    <span className="text-slate-600">Angeles City</span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <div className="text-sm font-bold text-slate-900">₱680.00</div>
                {activeStep >= 2 ? (
                  <span className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-emerald-300/70 bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    GCash Paid
                  </span>
                ) : (
                  <span className="mt-0.5 inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    <Receipt className="h-2.5 w-2.5" />
                    Link Sent
                  </span>
                )}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStep(3)}
            className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all duration-300 ${
              activeStep === 3
                ? "scale-[1.01] border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/15"
                : "border-slate-200/60 bg-slate-50/70 opacity-55 hover:opacity-85"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-teal-200/70 bg-teal-50 text-teal-700">
                  <img src="/logos/icon-bayango.png" alt="" className="h-4 w-4 object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-900">BayanGo Rider Booked</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">#BG-8841</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                    <MapPin className="h-3 w-3 shrink-0 text-teal-600" />
                    <span>Kuya Mark • Pickup in 6 mins</span>
                  </div>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  activeStep === 3 ? "bg-emerald-700 text-white" : "bg-slate-200/70 text-slate-500"
                }`}
              >
                {activeStep === 3 ? "En Route" : "Queued"}
              </span>
            </div>

            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-700 ${
                  activeStep === 3 ? "w-3/4" : "w-1/5"
                }`}
              />
            </div>
          </button>

          <div className="border-t border-slate-100 pt-3.5">
            <p className="text-[11px] leading-snug text-slate-500">
              <span className="font-semibold text-slate-800">{current.module}</span> — {current.caption}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {STEPS.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isActive
                            ? "w-full bg-emerald-400"
                            : isCompleted
                              ? "w-full bg-emerald-600/70"
                              : "w-0"
                        }`}
                      />
                    </div>
                    <span
                      className={`mt-1.5 block text-[10px] font-bold tracking-wider transition-colors ${
                        isActive
                          ? "text-emerald-600"
                          : isCompleted
                            ? "text-slate-500"
                            : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
