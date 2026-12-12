import React, { useState, type ComponentType } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PackageCheck,
  Receipt,
  Sparkles,
  Wallet,
} from "lucide-react";

type Mode = "chaos" | "calm";

interface Pain {
  title: string;
  module: string;
  chaos: string;
  fix: string;
  Icon: ComponentType<{ className?: string }>;
  logo?: string;
}

const PAINS: Pain[] = [
  {
    title: "Scattered Chats & Lost Orders",
    module: "GumaChat + GumaKart",
    chaos:
      "Buyers comment “Mine” on Facebook, DM on Messenger, and ask for prices on TikTok—and orders slip through the cracks.",
    fix:
      "Every inquiry turns into a tracked cart with auto-computed totals and stock deduction in one click.",
    Icon: MessagesSquare,
  },
  {
    title: "Fake Screenshots & Manual Math",
    module: "GumaPay",
    chaos:
      "Scrolling through blurry GCash/Maya screenshots at midnight trying to match reference numbers to names.",
    fix:
      "Instant payment links with automatic verification—orders mark themselves Paid the second money lands.",
    Icon: Wallet,
  },
  {
    title: "Copy-Pasting Addresses for Riders",
    module: "BayanGo",
    chaos:
      "Manually typing barangay names, phone numbers, and COD amounts into delivery apps one by one.",
    fix:
      "Verified customer addresses auto-fill your waybill and dispatch local riders straight from the order card.",
    Icon: MapPin,
    logo: "/logos/icon-bayango.png",
  },
];

const CHAOS_CHIPS = [
  { label: "3 unread DMs", Icon: MessageCircle },
  { label: "2 unverified payments", Icon: Receipt },
  { label: "1 rider address to retype", Icon: MapPin },
];

function ChaosPanel() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-amber-200/80 bg-[#FFF7ED] p-4 sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#F59E0B 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700">
          <AlertCircle className="h-3.5 w-3.5" /> Before GUMA OS
        </span>
        <span className="text-[10px] font-semibold text-amber-800/70">6 apps open · 1 exhausted seller</span>
      </div>

      <div className="relative mt-4 grid gap-3 sm:grid-cols-2">
        <div className="-rotate-1 rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-700">
              <MessageCircle className="h-3 w-3" /> Messenger
            </span>
            <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] font-bold text-white">3</span>
          </div>
          <p className="mt-2 rounded-lg rounded-tl-none bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-700">
            “Mine po! HM?” <span className="text-slate-400">· 2h ago</span>
          </p>
          <p className="mt-1 text-[9px] text-slate-400">Which order is this for?</p>
        </div>

        <div className="rotate-1 rounded-2xl border border-amber-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-amber-700">
              <Receipt className="h-3 w-3" /> GCash screenshot
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-700">Match?</span>
          </div>
          <div className="mt-2 h-14 rounded-lg border border-dashed border-amber-200 bg-amber-50 p-2">
            <div className="h-1.5 w-16 rounded bg-amber-200" />
            <div className="mt-1 h-1.5 w-24 rounded bg-amber-100" />
            <div className="mt-2 text-[9px] font-medium text-amber-700">₱680.00 · Ref 9041</div>
          </div>
        </div>

        <div className="rotate-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
              <MessageCircle className="h-3 w-3" /> TikTok comment
            </span>
            <span className="text-[9px] text-slate-400">new</span>
          </div>
          <p className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-700">
            “HM po? May medium pa?”
          </p>
        </div>

        <div className="-rotate-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
              <MapPin className="h-3 w-3" /> Rider chat
            </span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500">Waiting</span>
          </div>
          <p className="mt-2 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-700">
            “Ano pong barangay at landmark?”
          </p>
          <p className="mt-1 text-[9px] text-slate-400">Address still in another app.</p>
        </div>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {CHAOS_CHIPS.map(({ label, Icon }) => (
          <span key={label} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 ring-1 ring-amber-200/80">
            <Icon className="h-3 w-3 text-amber-600" /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function CalmPanel() {
  const steps = [
    ["Chat", "GumaChat"],
    ["Order", "GumaKart"],
    ["Paid", "GumaPay"],
    ["Rider", "BayanGo"],
  ];

  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-emerald-700/60 bg-gradient-to-br from-[#064E3B] via-[#053F30] to-[#042F24] p-4 text-white sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#A7F3D0 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/15 px-3 py-1 text-[11px] font-bold text-emerald-100 ring-1 ring-inset ring-emerald-300/30">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> With GUMA OS
        </span>
        <span className="text-[10px] font-semibold text-emerald-100/70">One calm workspace</span>
      </div>

      <div className="relative mt-4 rounded-2xl bg-white p-4 text-slate-900 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">GumaKart order #1042</p>
            <p className="mt-1 text-sm font-bold">2× Oversized Heavy Tee</p>
            <p className="mt-0.5 text-[10px] text-slate-500">Sand / M · Angeles City</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400">Total</p>
            <p className="text-lg font-extrabold">₱680.00</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
              <Check className="h-2.5 w-2.5" /> Paid
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-1">
          {steps.map(([label, module], index) => (
            <div key={label} className="relative">
              <div className={`h-1.5 rounded-full ${index < 3 ? "bg-emerald-600" : "bg-amber-400"}`} />
              <p className="mt-2 text-[10px] font-bold text-slate-800">{label}</p>
              <p className="text-[9px] text-slate-400">{module}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-slate-700">
            <PackageCheck className="h-3.5 w-3.5 text-emerald-600" /> Customer saved · Waybill generated
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
            <Sparkles className="h-3 w-3" /> No screenshots
          </span>
        </div>
      </div>

      <p className="relative mt-3 flex items-center gap-1.5 text-[10px] font-medium text-emerald-100/80">
        <ArrowRight className="h-3 w-3 text-amber-300" />
        One order. One record. One rider. One place.
      </p>
    </div>
  );
}

export default function ChaosToCalmSection() {
  const [mode, setMode] = useState<Mode>("calm");

  return (
    <section className="bg-tone">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-spartan text-xs font-bold uppercase tracking-[0.16em] text-sunink">WHY GUMA OS</p>
            <h2 className="mt-4 t-head max-w-[18ch]">Running a small business shouldn&apos;t feel like chaos.</h2>
            <p className="mt-5 max-w-[60ch] t-lead text-slate2">
              Most Filipino sellers spend half their day digging through unread DMs, double-checking GCash
              screenshots, and re-typing addresses for riders. GUMA OS puts everything in one calm workspace.
            </p>
          </div>

          <div className="lg:justify-self-end">
            <div role="group" aria-label="Compare before and with GUMA OS" className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setMode("chaos")}
                aria-pressed={mode === "chaos"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  mode === "chaos" ? "bg-rose-100 text-rose-700" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Chaotic DMs
              </button>
              <button
                type="button"
                onClick={() => setMode("calm")}
                aria-pressed={mode === "calm"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  mode === "calm" ? "bg-emerald-100 text-emerald-800" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Organized in GUMA OS
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10">{mode === "chaos" ? <ChaosPanel /> : <CalmPanel />}</div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PAINS.map(({ title, module, chaos, fix, Icon, logo }) => (
            <article key={title} className="rounded-[24px] border border-tone-3 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-tone text-sunink">
                  {logo ? <img src={logo} alt="" className="h-5 w-5 object-contain" /> : <Icon className="h-5 w-5" />}
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sunink">{module}</p>
              </div>

              <h3 className="mt-4 t-lead font-semibold">{title}</h3>

              <div className="mt-4 rounded-xl bg-rose-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-rose-600">The Chaos</p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{chaos}</p>
              </div>

              <div className="mt-3 rounded-xl bg-emerald-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">The Fix</p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-600">{fix}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
