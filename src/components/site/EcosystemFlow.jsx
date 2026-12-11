import React from "react";
import { ArrowRight, ArrowDown, RotateCcw } from "lucide-react";
import Photo from "@/components/home/Photo";
import { productByKey } from "@/lib/company";
import { SELLER_PHOTOS } from "@/lib/photos";
import { StageBadge } from "./Kit";

/*
  How a merchant moves through GUMA OS: sell, get paid, deliver, restock, sell again.
  GumaAds, GumaChat and GumaPulse run under every step.
  Every connection between tools is PLANNED, and labelled so.
*/
const STEPS = [
  { step: "Sell", keys: ["gumakart", "veyron"], note: "Chats become orders; counter sales come off one stock count." },
  { step: "Get paid", keys: ["gumapay"], note: "Every payment checked and recorded." },
  { step: "Deliver", keys: ["bayango"], note: "The order reaches the buyer." },
  { step: "Restock", keys: ["printair"], note: "Printed cups, labels and packaging in bulk." },
];

/* One photo per step, so the loop reads as a real shop rather than a diagram. */
const STEP_PHOTOS = {
  Sell: SELLER_PHOTOS.phoneFirst,
  "Get paid": SELLER_PHOTOS.payment,
  Deliver: SELLER_PHOTOS.rider,
  Restock: SELLER_PHOTOS.print,
};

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

export default function EcosystemFlow({ showStage = true, showPhotos = false }) {
  return (
    <div className="mt-12">
      <div className="rounded-[24px] bg-tone p-4 sm:p-6">
        {/*
          Phones: one column with down arrows. Tablets and small laptops: numbered cards in two or three
          columns, no arrows. Wide screens: the five steps in a row with arrows. minmax(0,1fr) lets every
          card shrink to its share of the row instead of pushing the last one off the edge.
        */}
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-2 items-stretch">
          {STEPS.map((s, i) => {
            const photo = showPhotos ? STEP_PHOTOS[s.step] : null;
            return (
              <React.Fragment key={s.step}>
                <li className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-tone-3">
                  {photo && (
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[16/9]"
                      imgClassName="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex items-center gap-2 font-spartan font-bold text-sunink">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sunink text-[13px] text-white">{i + 1}</span>
                      {s.step}
                    </p>
                    <div className="mt-3 space-y-3">
                      {s.keys.map((k) => <ProductChip key={k} k={k} showStage={showStage} />)}
                    </div>
                    <p className="mt-auto pt-3 t-small text-slate2">{s.note}</p>
                  </div>
                </li>
                {i < STEPS.length - 1 && (
                  <li aria-hidden="true" className="flex items-center justify-center text-slate2 md:hidden xl:flex">
                    <ArrowRight size={18} className="hidden xl:block" />
                    <ArrowDown size={18} className="xl:hidden" />
                  </li>
                )}
              </React.Fragment>
            );
          })}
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
            <p className="t-small text-slate2">Matches supply with demand: sees what will run out and lines up the supplier reorder for the owner to approve.</p>
          </div>
        </div>
      </div>
      <p className="mt-4 t-small text-slate2 max-w-[70ch]">
        <span className="font-semibold text-night">Status of the connections:</span> each tool is being built to stand on its own first. The links between them (one account, one customer record, orders passing from one tool to the next) are planned and are what the seed round funds. They do not exist yet.
      </p>
    </div>
  );
}
