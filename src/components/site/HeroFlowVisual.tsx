import { useEffect, useState, type ComponentType } from "react";
import {
  Coffee,
  MapPin,
  MessageCircle,
  Package,
  Pause,
  Play,
  Receipt,
  Shirt,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";

type StepKey = "chat" | "order" | "pay" | "deliver";

interface StepConfig {
  id: StepKey;
  label: string;
  module: string;
  caption: string;
}

interface ProductConfig {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  avatar: string;
  name: string;
  platform: string;
  message: string;
  item: string;
  variant: string;
  qty: string;
  price: string;
  reference: string;
  rider: string;
  pickup: string;
  store: string;
  accent: string;
}

const STEPS: StepConfig[] = [
  { id: "chat", label: "CHAT", module: "GumaChat", caption: "Buyer messages on Messenger — intent detected automatically" },
  { id: "order", label: "ORDER", module: "GumaKart", caption: "Cart & invoice generated in 1 click without leaving chat" },
  { id: "pay", label: "PAY", module: "GumaPay", caption: "GCash payment verified & matched — zero fake screenshots" },
  { id: "deliver", label: "DELIVER", module: "BayanGo", caption: "Waybill created & local rider dispatched to doorstep" },
];

const PRODUCTS: ProductConfig[] = [
  {
    id: "apparel",
    label: "Apparel",
    icon: Shirt,
    avatar: "MC",
    name: "Mica Cruz",
    platform: "Messenger",
    message: '"Sis, mine 2 pcs Oversized Tee (Sand, M)! Send GCash 💕"',
    item: "Oversized Heavy Tee",
    variant: "Sand / M",
    qty: "2×",
    price: "₱680.00",
    reference: "GC-9041",
    rider: "Kuya Mark",
    pickup: "6 mins",
    store: "Angeles City",
    accent: "from-amber-200 via-orange-100 to-emerald-100",
  },
  {
    id: "cafe",
    label: "Café",
    icon: Coffee,
    avatar: "JR",
    name: "Jasmine R.",
    platform: "Messenger",
    message: '"2 large Wintermelon Milk Tea, deliver to Balibago please 🧋"',
    item: "Wintermelon Milk Tea",
    variant: "Large · Less ice",
    qty: "2×",
    price: "₱280.00",
    reference: "GC-2814",
    rider: "Kuya Jay",
    pickup: "5 mins",
    store: "Angeles City",
    accent: "from-amber-100 via-yellow-50 to-emerald-100",
  },
  {
    id: "reseller",
    label: "Reseller",
    icon: Package,
    avatar: "AL",
    name: "Ana L.",
    platform: "TikTok",
    message: '"Sis, I’ll take 1 mystery bundle — send GCash!"',
    item: "Mystery Beauty Bundle",
    variant: "Assorted · 5 pcs",
    qty: "1×",
    price: "₱1,250.00",
    reference: "GC-4410",
    rider: "Kuya Ron",
    pickup: "8 mins",
    store: "San Fernando",
    accent: "from-emerald-200 via-teal-100 to-amber-100",
  },
];

export default function HeroFlowVisual() {
  const [activeStep, setActiveStep] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isSimulating, setIsSimulating] = useState(false);

  const product = PRODUCTS[productIndex];
  const current = STEPS[activeStep];
  const progress = ((activeStep + 1) / STEPS.length) * 100;
  const paid = activeStep >= 2;

  useEffect(() => {
    if (isPaused || isSimulating) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((previous) => (previous + 1) % STEPS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, isSimulating]);

  useEffect(() => {
    if (!isSimulating) return undefined;
    if (activeStep >= STEPS.length - 1) {
      const stop = window.setTimeout(() => setIsSimulating(false), 900);
      return () => window.clearTimeout(stop);
    }
    const timer = window.setTimeout(() => setActiveStep((previous) => Math.min(previous + 1, STEPS.length - 1)), 850);
    return () => window.clearTimeout(timer);
  }, [activeStep, isSimulating]);

  const selectStep = (index: number) => {
    setActiveStep(index);
    setIsPaused(true);
    setIsSimulating(false);
  };

  const switchProduct = (index: number) => {
    setProductIndex(index);
    setActiveStep(0);
    setIsPaused(true);
    setIsSimulating(false);
  };

  const simulateOrder = () => {
    setActiveStep(0);
    setIsPaused(false);
    setIsSimulating(true);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[560px] select-none"
      onMouseEnter={() => { if (!isSimulating) setIsPaused(true); }}
      onMouseLeave={() => { if (!isSimulating) setIsPaused(false); }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,11,0.35),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.32),transparent_50%)] blur-2xl"
      />

      <div className="relative overflow-visible rounded-[28px] border border-emerald-900/40 bg-[#064E3B] p-3 text-white shadow-[0_30px_70px_-25px_rgba(6,78,59,0.7)] sm:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl"
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-emerald-50">LIVE ORDER STREAM</span>
              <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[11px] text-emerald-100">
                #1042
              </span>
            </div>

            <button
              type="button"
              onClick={() => { setIsSimulating(false); setIsPaused((value) => !value); }}
              aria-label={isPaused ? "Resume animation" : "Pause animation"}
              className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-emerald-100 transition-colors hover:bg-white/10 hover:text-white"
            >
              {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {isPaused ? "Play" : "Auto"}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {PRODUCTS.map((entry, index) => {
                const Icon = entry.icon;
                const active = index === productIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => switchProduct(index)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all ${
                      active
                        ? "border-white bg-white text-[#064E3B] shadow-sm"
                        : "border-white/20 bg-white/5 text-emerald-50 hover:border-white/40 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {entry.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={simulateOrder}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1.5 text-[11px] font-bold text-[#064E3B] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-amber-200 active:scale-[0.97]"
            >
              <Zap className="h-3.5 w-3.5" />
              Test live order
            </button>
          </div>

          <div className="relative mt-4 space-y-3 lg:min-h-[550px] lg:space-y-0">
            {/* Central order canvas */}
            <button
              type="button"
              onClick={() => selectStep(1)}
              className="relative z-10 mx-auto block w-full max-w-[330px] rounded-2xl border border-white/70 bg-white p-4 text-left text-slate-900 shadow-[0_18px_40px_-15px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.01] lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[62%] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 lg:-rotate-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800">
                  <ShoppingBag className="h-3 w-3" /> GumaKart
                </span>
                <span className="text-[10px] text-slate-400">Order #1042</span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${product.accent} ring-1 ring-slate-900/5`}>
                  <product.icon className="h-8 w-8 text-[#064E3B]" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{product.item}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{product.variant}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                    <Sparkles className="h-3 w-3" /> Auto-built from chat
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-400">Quantity</p>
                  <p className="font-mono text-sm font-bold">{product.qty}</p>
                </div>
                <p className="text-xl font-extrabold tracking-tight">{product.price}</p>
              </div>

              <div className="mt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-[10px] font-semibold text-slate-500">
                  {activeStep === 3 ? "Delivered to customer" : `Step ${activeStep + 1} of 4 · ${current.module}`}
                </p>
              </div>
            </button>

            {/* Messenger pop-out */}
            <button
              type="button"
              onClick={() => selectStep(0)}
              className="relative z-20 mx-auto block w-full max-w-[290px] rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 p-[1.5px] text-left shadow-[0_16px_35px_-15px_rgba(37,99,235,0.8)] transition-transform duration-300 hover:-translate-y-1 lg:absolute lg:-left-4 lg:top-2 lg:mx-0 lg:w-[56%] lg:max-w-none lg:-rotate-2"
            >
              <div className="rounded-2xl bg-white p-3 text-slate-900">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">{product.avatar}</span>
                    <div>
                      <p className="text-xs font-bold">{product.name}</p>
                      <p className="inline-flex items-center gap-1 text-[9px] font-medium text-blue-600">
                        <MessageCircle className="h-2.5 w-2.5" /> {product.platform}
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-400">Just now</span>
                </div>
                <p className="mt-2 rounded-lg rounded-tl-none bg-slate-100 px-2.5 py-2 text-[11px] leading-snug">{product.message}</p>
                <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-slate-400">
                  <span className="flex gap-0.5" aria-hidden="true">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" style={{ animationDelay: "120ms" }} />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" style={{ animationDelay: "240ms" }} />
                  </span>
                  typing
                </div>
              </div>
            </button>

            {/* GCash stamp */}
            <button
              type="button"
              onClick={() => selectStep(2)}
              className={`relative z-30 mx-auto block w-full max-w-[250px] rounded-2xl border bg-white p-3 text-left text-slate-900 shadow-[0_14px_30px_-15px_rgba(0,125,254,0.65)] transition-all duration-500 lg:absolute lg:-right-3 lg:top-[6%] lg:mx-0 lg:w-[45%] lg:max-w-none lg:rotate-3 ${
                paid ? "scale-100 border-blue-300" : "scale-95 border-slate-200 opacity-70"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#007DFE] px-2 py-0.5 text-[10px] font-bold text-white">
                  <Receipt className="h-3 w-3" /> GCash
                </span>
                <span className={`text-[10px] font-bold ${paid ? "text-emerald-600" : "text-slate-400"}`}>
                  {paid ? "Verified" : "Awaiting"}
                </span>
              </div>
              <p className="mt-2 font-mono text-[10px] text-slate-500">Ref #{product.reference}</p>
              <p className={`mt-1 text-sm font-extrabold ${paid ? "text-[#064E3B]" : "text-slate-400"}`}>
                {paid ? "PAID" : "PENDING"}
              </p>
              {paid && <span className="absolute -right-2 -top-2 h-4 w-4 rounded-full bg-amber-300 ring-4 ring-amber-200/50" aria-hidden="true" />}
            </button>

            {/* BayanGo mini map */}
            <button
              type="button"
              onClick={() => selectStep(3)}
              className="relative z-20 mx-auto block w-full max-w-[310px] rounded-2xl bg-[#0B1F2A] p-3 text-left text-white shadow-[0_18px_40px_-15px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1 lg:absolute lg:-bottom-6 lg:-right-3 lg:mx-0 lg:w-[64%] lg:max-w-none lg:rotate-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-emerald-200">
                  <img src="/logos/icon-bayango.png" alt="" className="h-4 w-4 rounded object-contain" />
                  BayanGo route
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-slate-300">{activeStep === 3 ? "En route" : "Queued"}</span>
              </div>

              <div className="relative mt-3 h-24 overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.2),transparent_55%)]">
                <svg viewBox="0 0 240 90" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <path d="M 22 68 C 58 60 75 38 105 44 S 155 64 218 24" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="3 5" />
                  <circle cx="22" cy="68" r="4" fill="#F59E0B" />
                  <circle cx="218" cy="24" r="4" fill="#34D399" />
                </svg>
                <span className="absolute bottom-2 left-3 text-[8px] font-medium text-slate-400">Store · {product.store}</span>
                <span className="absolute right-3 top-2 text-[8px] font-medium text-slate-400">Doorstep</span>
                <span
                  className="absolute top-[38%] grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border border-emerald-300/40 bg-white shadow-lg transition-all duration-700"
                  style={{ left: `${12 + activeStep * 24}%` }}
                >
                  <img src="/logos/icon-bayango.png" alt="" className="h-4 w-4 object-contain" />
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin className="h-3 w-3 text-emerald-300" /> {product.rider} · pickup {product.pickup}
                </span>
                <span className="font-semibold text-emerald-200">{activeStep === 3 ? "Rider on the way" : "Ready"}</span>
              </div>
            </button>
          </div>

          <div className="relative z-40 mt-4 rounded-xl border border-white/10 bg-black/15 p-3 backdrop-blur">
            <p className="text-[11px] leading-snug text-emerald-50/90">
              <span className="font-semibold text-white">{current.module}</span> — {current.caption}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {STEPS.map((step, index) => {
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                return (
                  <button key={step.id} type="button" onClick={() => selectStep(index)} className="group text-left focus:outline-none">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div className={`h-full transition-all duration-300 ${isActive ? "w-full bg-amber-300" : isCompleted ? "w-full bg-emerald-300/80" : "w-0"}`} />
                    </div>
                    <span className={`mt-1.5 block text-[9px] font-bold tracking-wider transition-colors ${isActive ? "text-amber-300" : isCompleted ? "text-emerald-200" : "text-emerald-100/50 group-hover:text-emerald-100"}`}>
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
