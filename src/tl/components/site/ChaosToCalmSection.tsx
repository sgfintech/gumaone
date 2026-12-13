import React, { useState } from "react";
import {
  MessageSquareWarning,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Clock,
} from "lucide-react";

const PAIN_CARDS = [
  {
    badge: "01 • ORDERS",
    title: "Wala nang nalulubog na DM o napapalampas na 'Mine' comment",
    chaosText:
      "Pag-juggle ng 40+ Messenger thread, nakakalimutang variations, at aksidenteng overselling habang live.",
    calmText:
      "Gawing itemized GumaKart order ang kahit anong chat sa ilang segundo, kasama ang live stock updates.",
    module: "GumaChat + GumaKart",
    icon: <MessageSquareWarning className="h-5 w-5 text-amber-600" />,
  },
  {
    badge: "02 • PAYMENTS",
    title: "Zero midnight GCash screenshot hunting",
    chaosText:
      "Pag-zoom sa malabong resibo, mano-manong pag-check ng reference numbers, at pag-aalala sa edited screenshots.",
    calmText:
      "Magpadala ng GumaPay checkout link na automatic na nagbe-verify ng GCash at Maya payments.",
    module: "GumaPay",
    icon: <FileSpreadsheet className="h-5 w-5 text-emerald-700" />,
  },
  {
    badge: "03 • DELIVERY",
    title: "Tigilan na ang copy-paste ng address sa rider apps",
    chaosText:
      "Pag-retype ng kulang na barangay details, pagtawag sa buyer para sa landmarks, at mano-manong pagsulat ng waybill.",
    calmText:
      "Ang validated PH addresses ay deretsong nagsi-sync sa BayanGo para mag-book ng rider at i-track ang doorstep delivery.",
    module: "BayanGo",
    icon: <img src="/logos/icon-bayango.png" alt="" className="h-5 w-5 object-contain" />,
  },
];

export default function ChaosToCalmSection() {
  const [viewMode, setViewMode] = useState<"chaos" | "calm">("calm");
  const isChaos = viewMode === "chaos";

  return (
    <section id="why-guma" className="relative border-t border-slate-200/70 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
              Bakit GUMA OS
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              Ang pagpapatakbo ng maliit na negosyo ay hindi dapat parang chaos.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Karamihan ng social seller, limang magkakahiwalay na app ang ginagamit para sa store nila. I-switch sa baba para makita kung paano
              pinapalitan ng GUMA OS ang araw-araw na firefighting ng isang kalmadong workflow.
            </p>
          </div>

          <div className="inline-flex shrink-0 self-start rounded-2xl border border-slate-300/70 bg-slate-200/80 p-1.5 lg:self-end">
            <button
              type="button"
              onClick={() => setViewMode("chaos")}
              aria-pressed={viewMode === "chaos"}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                viewMode === "chaos" ? "bg-rose-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              Walang GUMA (5 Apps)
            </button>
            <button
              type="button"
              onClick={() => setViewMode("calm")}
              aria-pressed={viewMode === "calm"}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                viewMode === "calm" ? "bg-[#064E3B] text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Kasama ang GUMA OS
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors ${
            isChaos ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50/70 text-emerald-900"
          }`}
        >
          <div className="flex items-center gap-2">
            {isChaos ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
            <p className="text-xs font-semibold sm:text-sm">
              {isChaos
                ? "Limang app. Tatlong unread thread. Isang pagod na seller."
                : "Isang order. Isang record. Isang kalmadong workflow."}
            </p>
          </div>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${isChaos ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-800"}`}>
            {isChaos ? "Bago ang GUMA OS" : "Kasama ang GUMA OS"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAIN_CARDS.map((card) => {
            return (
              <div
                key={card.badge}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 sm:p-7 ${
                  isChaos
                    ? "border-rose-200/90 bg-rose-50/40 shadow-sm"
                    : "border-slate-200/90 bg-white shadow-[0_12px_35px_-12px_rgba(6,78,59,0.08)] hover:border-emerald-300"
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold tracking-wider ${
                        isChaos
                          ? "bg-rose-100 text-rose-800"
                          : "border border-emerald-200/70 bg-emerald-50 text-emerald-800"
                      }`}
                    >
                      {card.badge}
                    </span>

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isChaos ? "border-rose-200 bg-white" : "border-slate-200/80 bg-slate-50"
                      }`}
                    >
                      {card.icon}
                    </div>
                  </div>

                  <h3 className="mb-3 text-lg font-bold leading-snug text-slate-900 sm:text-xl">{card.title}</h3>

                  <div
                    className={`rounded-2xl border p-4 text-sm leading-relaxed transition-all duration-300 ${
                      isChaos
                        ? "border-rose-200/80 bg-white text-slate-700"
                        : "border-emerald-200/80 bg-emerald-50/50 text-slate-800"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
                      {isChaos ? (
                        <span className="inline-flex items-center gap-1 text-rose-600">
                          <Clock className="h-3.5 w-3.5" /> Ang Araw-araw na Friction
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Automated na Flow
                        </span>
                      )}
                    </div>
                    <p>{isChaos ? card.chaosText : card.calmText}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-slate-500">
                    Pinapatakbo ng <strong className="text-slate-800">{card.module}</strong>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      isChaos ? "text-rose-600" : "text-emerald-700"
                    }`}
                  >
                    {isChaos ? "Mano-manong trabaho" : "1-click"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

