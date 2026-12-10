import React from "react";
import { ArrowRight, ArrowDown, RotateCcw } from "lucide-react";
import { productByKey } from "@/lib/company";
import { StageBadge } from "./Kit";

/*
  How a merchant moves through GUMA OS with the nine intelligent tools: get found, sell, get paid,
  deliver, restock, sell again. GumaAds, GumaChat and GumaPulse run under every step; Kuya Eddie,
  the household app, brings household demand in.
  Every connection between tools is PLANNED, and labelled so.
*/
const STEPS = [
  { step: "Get found", keys: ["gumaweb"], note: "A free business website brings the owner in." },
  { step: "Sell", keys: ["gumakart", "veyron"], note: "Chats become orders; counter sales come off one stock count." },
  { step: "Get paid", keys: ["gumapay"], note: "Every payment checked and recorded." },
  { step: "Deliver", keys: ["bayango"], note: "The order reaches the buyer." },
  { step: "Restock", keys: ["printair"], note: "Printed cups, labels and packaging in bulk." },
];

function ProductChip({ k, showStage }) {
  const p = productByKey[k];
  return (
    <div className="flex items-center gap-3">
      <img src={p.icon} alt="" className="w-10 h-10 rounded-xl shrink-0" loading="lazy" decoding="async" />
      <div className="min-w-0">
        <p className="font-semibold text-night leading-tight">{p.name}</p>
        {showStage && <StageBadge stage={p.stage} className="mt-1 !text-[13px] !px-2 !py-0.5" />}
      </div>
    </div>
  );
}

export default function EcosystemFlow({ showStage = true }) {
  return (
    <div className="mt-12">
      <div className="rounded-[24px] bg-tone p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-tone-3">
          <ProductChip k="kuyaeddie" showStage={showStage} />
          <p className="t-small text-slate2 sm:ml-2">A household app built on GUMA OS: it brings household demand to local merchants.</p>
        </div>
        <div className="flex justify-center py-2 text-slate2" aria-hidden="true"><ArrowDown size={18} /></div>

        <ol className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.step}>
              <li className="rounded-2xl bg-white p-4 ring-1 ring-tone-3">
                <p className="font-spartan font-bold text-sunink">{s.step}</p>
                <div className="mt-3 space-y-3">
                  {s.keys.map((k) => <ProductChip key={k} k={k} showStage={showStage} />)}
                </div>
                <p className="mt-3 t-small text-slate2">{s.note}</p>
              </li>
              {i < STEPS.length - 1 && (
                <li aria-hidden="true" className="flex items-center justify-center text-slate2">
                  <ArrowRight size={18} className="hidden lg:block" />
                  <ArrowDown size={18} className="lg:hidden" />
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>

        <div className="mt-3 flex items-center justify-center gap-2 t-small font-semibold text-night" aria-hidden="true">
          <RotateCcw size={16} className="text-sunink" /> The customer buys again, and the merchant adds the next tool when ready.
        </div>

        <div className="mt-4 rounded-2xl bg-tone-2 px-4 py-4 grid sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <ProductChip k="aistudio" showStage={showStage} />
            <p className="t-small text-slate2">Turns one prompt into video ads and posts from the merchant's own products. A person approves before anything goes out.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ProductChip k="gumachat" showStage={showStage} />
            <p className="t-small text-slate2">One inbox for customers, riders and suppliers. Its AI agent drafts reminders and promos; the owner approves before they go.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ProductChip k="gumapulse" showStage={showStage} />
            <p className="t-small text-slate2">Reads every step and shows the owner what needs attention today.</p>
          </div>
        </div>
      </div>
      <p className="mt-4 t-small text-slate2 max-w-[70ch]">
        <span className="font-semibold text-night">Status of the connections:</span> each tool is being built to stand on its own first. The links between them (one account, one customer record, orders passing from one tool to the next) are planned and are what the seed round funds. They do not exist yet.
      </p>
    </div>
  );
}
