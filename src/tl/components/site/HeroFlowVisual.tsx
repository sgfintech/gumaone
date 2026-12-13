import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Coffee,
  MapPin,
  MessageCircle,
  Package,
  Pause,
  Play,
  Shirt,
  Sparkles,
  Zap,
} from "lucide-react";

type CategoryKey = "apparel" | "cafe" | "reseller";

interface Scenario {
  id: CategoryKey;
  tabLabel: string;
  icon: React.ReactNode;
  buyerName: string;
  buyerInitials: string;
  message: string;
  itemTitle: string;
  variant: string;
  stockLabel: string;
  qty: string;
  price: string;
  swatchBg: string;
  swatchIconColor: string;
  gcashRef: string;
  riderName: string;
  pickupOrigin: string;
}

const SCENARIOS: Record<CategoryKey, Scenario> = {
  apparel: {
    id: "apparel",
    tabLabel: "Apparel",
    icon: <Shirt className="h-3.5 w-3.5" />,
    buyerName: "Mica Cruz",
    buyerInitials: "MC",
    message: "Sis, mine 2 pcs Oversized Tee (Sand, M)! Send GCash 💕",
    itemTitle: "Oversized Heavy Tee",
    variant: "Sand / Medium",
    stockLabel: "14 na lang ang stock",
    qty: "2×",
    price: "₱680.00",
    swatchBg: "bg-gradient-to-br from-[#F5EFE6] to-[#E6D7C3] border-[#D8C5AC]",
    swatchIconColor: "text-amber-900",
    gcashRef: "Ref #GC-9041",
    riderName: "Kuya Mark",
    pickupOrigin: "Store • Angeles City",
  },
  cafe: {
    id: "cafe",
    tabLabel: "Café",
    icon: <Coffee className="h-3.5 w-3.5" />,
    buyerName: "Jolo Reyes",
    buyerInitials: "JR",
    message: "Boss, 3 Spanish Latte & 1 Matcha Oat — pa-deliver po!",
    itemTitle: "Iced Coffee Bundle (4 Cups)",
    variant: "Less Ice • Oat Milk",
    stockLabel: "Bagong brew, ready na",
    qty: "4×",
    price: "₱540.00",
    swatchBg: "bg-gradient-to-br from-amber-100 to-orange-100 border-amber-200",
    swatchIconColor: "text-amber-800",
    gcashRef: "Ref #GC-9042",
    riderName: "Kuya Carlo",
    pickupOrigin: "Café • San Fernando",
  },
  reseller: {
    id: "reseller",
    tabLabel: "Reseller",
    icon: <Package className="h-3.5 w-3.5" />,
    buyerName: "Ate Rhea",
    buyerInitials: "AR",
    message: "Pa-lock 1 box Kojic Soap reseller pack, bayad agad GCash",
    itemTitle: "Skincare Reseller Box",
    variant: "20 Bars • Wholesale",
    stockLabel: "8 box na lang",
    qty: "1×",
    price: "₱1,450.00",
    swatchBg: "bg-gradient-to-br from-sky-100 to-indigo-100 border-sky-200",
    swatchIconColor: "text-sky-800",
    gcashRef: "Ref #GC-9043",
    riderName: "Kuya Bong",
    pickupOrigin: "Hub • Clark Freeport",
  },
};

const STEPS = [
  { id: "chat", label: "CHAT", module: "GumaChat", caption: "Nagme-message ang buyer sa Messenger — automatic na na-de-detect ang intent" },
  { id: "order", label: "ORDER", module: "GumaKart", caption: "Cart at invoice na generate sa 1 click nang hindi lumalabas sa chat" },
  { id: "pay", label: "PAY", module: "GumaPay", caption: "Na-verify at naka-match ang GCash payment — zero fake screenshots" },
  { id: "deliver", label: "DELIVER", module: "BayanGo", caption: "Nagawa ang waybill at na-dispatch ang local rider papunta sa doorstep" },
];

export default function HeroFlowVisual() {
  const [category, setCategory] = useState<CategoryKey>("apparel");
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const item = SCENARIOS[category];
  const currentStep = STEPS[activeStep];
  const paid = activeStep >= 2;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((previous) => (previous + 1) % STEPS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const triggerLiveSimulation = () => {
    setIsPaused(false);
    setActiveStep(0);
  };

  return (
    <div
      data-testid="hero-flow"
      className="relative mx-auto w-full max-w-[540px] select-none lg:ml-auto lg:pl-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-amber-300/25 blur-2xl"
      />

      <div className="relative rounded-3xl border border-emerald-700/60 bg-gradient-to-b from-[#064E3B] via-[#053F30] to-[#042F24] p-4 shadow-[0_25px_60px_-15px_rgba(4,47,36,0.45)] sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-15"
          style={{
            backgroundImage: "radial-gradient(#A7F3D0 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        <div className="relative mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">Live na Order Stream</span>
            <span className="rounded-md border border-emerald-700/60 bg-emerald-950/70 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
              #1042
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((previous) => !previous)}
            aria-label={isPaused ? "Play animation" : "Auto-play animation"}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-800/60 bg-emerald-950/50 px-2.5 py-1 text-[11px] font-medium text-emerald-200/80 transition-colors hover:bg-emerald-900/70 hover:text-white"
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {isPaused ? "Play" : "Auto"}
          </button>
        </div>

        <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-xl border border-emerald-800/70 bg-emerald-950/70 p-1">
            {(Object.keys(SCENARIOS) as CategoryKey[]).map((key) => {
              const scenario = SCENARIOS[key];
              const isSelected = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setCategory(key);
                    setActiveStep(0);
                  }}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    isSelected ? "bg-white text-emerald-950 shadow-sm" : "text-emerald-200/80 hover:text-white"
                  }`}
                >
                  {scenario.icon}
                  {scenario.tabLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={triggerLiveSimulation}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3 py-1.5 text-xs font-bold text-emerald-950 shadow-sm transition-transform hover:bg-amber-200 active:scale-95"
          >
            <Zap className="h-3.5 w-3.5 fill-emerald-950" />
            I-test ang live order
          </button>
        </div>

        <div className="relative space-y-3">
          <div className="grid grid-cols-12 items-stretch gap-2.5">
            <button
              type="button"
              onClick={() => setActiveStep(0)}
              className={`col-span-7 cursor-pointer rounded-2xl bg-white p-3 text-left transition-all duration-300 ${
                activeStep === 0 ? "-translate-y-0.5 shadow-lg ring-2 ring-amber-300" : "opacity-95 shadow-md hover:opacity-100"
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-700">
                    {item.buyerInitials}
                  </div>
                  <div>
                    <div className="text-[11px] font-bold leading-tight text-slate-900">{item.buyerName}</div>
                    <div className="inline-flex items-center gap-1 text-[9px] font-semibold text-blue-600">
                      <MessageCircle className="h-2.5 w-2.5" /> Messenger
                    </div>
                  </div>
                </div>
                <span className="text-[9px] font-medium text-slate-600">Ngayon lang</span>
              </div>
              <p className="rounded-xl rounded-tl-none bg-slate-100 px-2.5 py-1.5 text-[11px] leading-snug text-slate-700">
                "{item.message}"
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-slate-600">
                <span className="flex gap-0.5" aria-hidden="true">
                  <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" style={{ animationDelay: "120ms" }} />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" style={{ animationDelay: "240ms" }} />
                </span>
                nagta-type
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className={`col-span-5 flex cursor-pointer flex-col justify-between rounded-2xl p-3 text-left transition-all duration-300 ${
                paid
                  ? "-translate-y-0.5 bg-[#007DFE] text-white shadow-lg ring-2 ring-sky-200"
                  : "border border-white/80 bg-white/95 text-slate-800 shadow-md hover:bg-white"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-extrabold ${
                    paid ? "bg-white text-[#007DFE]" : "bg-[#007DFE]/10 text-[#007DFE]"
                  }`}
                >
                  GCash
                </span>
                {paid && <CheckCircle2 className="h-4 w-4 text-white" />}
              </div>
              <div>
                <div className={`mt-3 font-mono text-[10px] ${paid ? "text-sky-100" : "text-slate-600"}`}>{item.gcashRef}</div>
                <div className={`mt-1 text-[11px] font-extrabold ${paid ? "text-white" : "text-slate-800"}`}>
                  {paid ? "BAYAD NA • VERIFIED" : "Naghihintay ng Bayad"}
                </div>
                <div className={`mt-1 flex items-center gap-1 text-[9px] font-medium ${paid ? "text-sky-100" : "text-slate-500"}`}>
                  {paid ? "Auto-matched" : "Ready ang link"}
                </div>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveStep(1)}
            className={`w-full cursor-pointer rounded-2xl bg-white p-3.5 text-left transition-all duration-300 ${
              activeStep === 1 ? "-translate-y-0.5 shadow-lg ring-2 ring-amber-300" : "opacity-95 shadow-md hover:opacity-100"
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-800">
                <Sparkles className="h-3 w-3" /> GumaKart Smart Deal
              </span>
              <span className="text-[9px] font-medium text-slate-600">{item.stockLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border shadow-inner ${item.swatchBg} ${item.swatchIconColor}`}>
                {React.cloneElement(item.icon as React.ReactElement, { className: "h-6 w-6" })}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900">{item.itemTitle}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">
                  {item.variant} • Qty {item.qty}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[9px] uppercase tracking-wide text-slate-600">Total</p>
                <p className="text-sm font-extrabold text-slate-900">{item.price}</p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveStep(3)}
            className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-300 ${
              activeStep === 3
                ? "-translate-y-0.5 border-amber-300 bg-[#0B221C] shadow-lg ring-2 ring-amber-300/40"
                : "border-emerald-800/80 bg-[#0B221C] shadow-md"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-200">
                <img src="/logos/icon-bayango.png" alt="" className="h-4 w-4 rounded object-contain" />
                Ruta ng BayanGo
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  activeStep === 3 ? "bg-emerald-400 text-emerald-950" : "bg-emerald-900/90 text-emerald-300"
                }`}
              >
                {activeStep === 3 ? "Papunta na ang rider • 6m" : "Ready ang waybill"}
              </span>
            </div>

            <div className="relative mt-3">
              <div className="flex items-center justify-between text-[9px] font-medium text-emerald-200/70">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5" /> {item.pickupOrigin}
                </span>
                <span>Doorstep</span>
              </div>
              <div className="relative mt-2 h-8">
                <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-emerald-700/70" />
                <span
                  className="absolute top-1/2 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-emerald-300/40 bg-white shadow-md transition-all duration-700"
                  style={{ left: `${12 + activeStep * 24}%` }}
                >
                  <img src="/logos/icon-bayango.png" alt="" className="h-3.5 w-3.5 object-contain" />
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all duration-700 ${
                    activeStep === 3 ? "w-4/5" : "w-1/4"
                  }`}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[9px] font-semibold">
                <span className="text-emerald-100/80">{item.riderName} • Waybill #BG-8841</span>
                <span className={activeStep === 3 ? "text-emerald-300" : "text-emerald-100/50"}>
                  {activeStep === 3 ? "Live GPS" : "Auto-book"}
                </span>
              </div>
            </div>
          </button>

          <div className="relative rounded-xl border border-emerald-800/60 bg-emerald-950/60 p-3">
            <p className="text-[11px] leading-snug text-emerald-50/90">
              <span className="font-semibold text-white">{currentStep.module}</span> — {currentStep.caption}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {STEPS.map((step, index) => {
                const isActive = index === activeStep;
                const isDone = index < activeStep;
                return (
                  <button key={step.id} type="button" onClick={() => setActiveStep(index)} className="group text-left focus:outline-none">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-emerald-900/80">
                      <div className={`h-full transition-all duration-300 ${isActive ? "w-full bg-amber-300" : isDone ? "w-full bg-emerald-400" : "w-0"}`} />
                    </div>
                    <span className={`mt-1.5 block text-[10px] font-bold tracking-wider transition-colors ${isActive ? "text-amber-300" : isDone ? "text-emerald-200" : "text-emerald-400/60 group-hover:text-emerald-200"}`}>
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
