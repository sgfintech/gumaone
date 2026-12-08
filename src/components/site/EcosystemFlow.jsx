import React from "react";
import { ArrowRight, ArrowDown, RotateCcw } from "lucide-react";
import { productByKey } from "@/lib/company";
import { StageBadge } from "./Kit";

/*
  How a merchant moves through GUMA OS: get found, sell, produce, deliver, sell again.
  Guma AI Studio and GumaPulse run under every step; Kuya Eddie brings household demand in.
  Every connection between products is PLANNED: drawn dashed, and labelled so.
*/
const STEPS = [
  { step: "Get found", keys: ["gumaweb"], note: "A free business website brings the owner in." },
  { step: "Sell", keys: ["gumakart"], note: "Chats become orders." },
  { step: "Get paid", keys: ["gumapay"], note: "Every payment checked and recorded." },
  { step: "Produce", keys: ["printair"], note: "Packaging, labels and print on demand." },
  { step: "Deliver", keys: ["bayango"], note: "The order reaches the buyer." },
];

function ProductChip({ k, showStage }) {
  const p = productByKey[k];
  return (
    <div className="flex items-center gap-3">
      <img src={p.icon} alt="" className="w-10 h-10 rounded-xl shrink-0" loading="lazy" decoding="async" />
      <div className="min-w-0">
        <p className="font-semibold text-night leading-tight">{p.name}</p>
        {showStage && <StageBadge stage={p.stage} className="mt-1 !text-[12px] !px-2 !py-0.5" />}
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
          <p className="t-small text-slate2 sm:ml-2">Brings household demand to local merchants.</p>
        </div>
        <div className="flex justify-center py-2 text-slate2" aria-hidden="true"><ArrowDown size={18} /></div>

        <ol className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.step}>
              <li className="rounded-2xl bg-white p-4 ring-1 ring-tone-3">
                <p className="t-small font-bold uppercase tracking-[0.08em] text-sunink">{String(i + 1).padStart(2, "0")} · {s.step}</p>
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

        <div className="mt-4 rounded-2xl border-2 border-dashed border-sunink/40 bg-white px-4 py-4 grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <ProductChip k="aistudio" showStage={showStage} />
            <p className="t-small text-slate2">Writes posts, answers customers and drafts reorders. A person approves anything important.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ProductChip k="gumapulse" showStage={showStage} />
            <p className="t-small text-slate2">Reads every step and shows the owner what needs attention today.</p>
          </div>
        </div>
      </div>
      <p className="mt-4 t-small text-slate2 max-w-[70ch]">
        <span className="font-semibold text-night">Status of the connections:</span> each product is being built to stand on its own first. The links between them (one account, one customer record, orders passing from one app to the next) are planned and are what the seed round funds. They do not exist yet.
      </p>
    </div>
  );
}
