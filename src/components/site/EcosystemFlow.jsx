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

/* A tool: icon and name on one line, its stage on the line below, so a long stage ("Live · payments pending") never widens the card. */
function ProductChip({ k, showStage }) {
  const p = productByKey[k];
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2.5">
        <img src={p.icon} alt="" className="w-9 h-9 rounded-xl shrink-0 object-contain" loading="lazy" decoding="async" />
        <p className="min-w-0 font-semibold text-night leading-tight">{p.name}</p>
      </div>
      {showStage && <StageBadge stage={p.stage} className="mt-2 !whitespace-normal !text-[12px] !leading-snug !px-2 !py-0.5" />}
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

        {/*
          Phones: one column with down arrows. Tablets and small laptops: numbered cards in two or three
          columns, no arrows. Wide screens: the five steps in a row with arrows. minmax(0,1fr) lets every
          card shrink to its share of the row instead of pushing the last one off the edge.
        */}
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-2 items-stretch">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.step}>
              <li className="flex min-w-0 flex-col rounded-2xl bg-white p-4 ring-1 ring-tone-3">
                <p className="flex items-center gap-2 font-spartan font-bold text-sunink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sunink text-[13px] text-white">{i + 1}</span>
                  {s.step}
                </p>
                <div className="mt-3 space-y-3">
                  {s.keys.map((k) => <ProductChip key={k} k={k} showStage={showStage} />)}
                </div>
                <p className="mt-auto pt-3 t-small text-slate2">{s.note}</p>
              </li>
              {i < STEPS.length - 1 && (
                <li aria-hidden="true" className="flex items-center justify-center text-slate2 md:hidden xl:flex">
                  <ArrowRight size={18} className="hidden xl:block" />
                  <ArrowDown size={18} className="xl:hidden" />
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
