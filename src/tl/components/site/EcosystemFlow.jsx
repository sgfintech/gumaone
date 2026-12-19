import React from "react";
import { ArrowRight, ArrowDown, RotateCcw } from "lucide-react";
import GumaArt from "@/tl/components/site/GumaArt";
import { productByKey } from "@/tl/lib/company";
import { StageBadge } from "./Kit";

/*
  How a merchant moves through GUMA OS: sell, get paid, deliver, restock, sell again.
  GumaAds, GumaChat and GumaPulse run under every step.
  Every connection between tools is PLANNED, and labelled so.
*/
const STEPS = [
  { step: "Magbenta", keys: ["gumakart", "veyron"], note: "Nagiging order ang chats; isang stock count lang ang binabawasan ng counter sales." },
  { step: "Mabayaran", keys: ["gumapay"], note: "Bawat bayad, nasusuri at naka-record." },
  { step: "I-deliver", keys: ["bayango"], note: "Dumarating ang order sa buyer." },
  { step: "Mag-restock", keys: ["printair"], note: "Mga printed cup, label at packaging kapag bultuhan." },
];

/* One illustration per step, so the loop reads as a real shop rather than a diagram. */
const STEP_ART = {
  Magbenta: "shop",
  Mabayaran: "payment",
  "I-deliver": "rider",
  "Mag-restock": "print",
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

export default function EcosystemFlow({ showStage = true, showArt = false }) {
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
            return (
              <React.Fragment key={s.step}>
                <li className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-tone-3">
                  {showArt && <GumaArt scene={STEP_ART[s.step]} className="aspect-[16/9]" />}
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
          <RotateCcw size={16} className="text-sunink" /> Bumibili ulit ang customer, at nagdadagdag ang merchant ng susunod na tool kapag ready na.
        </div>

        <div className="mt-4 rounded-2xl bg-tone-2 px-4 py-4 grid sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <ProductChip k="aistudio" showStage={showStage} />
            <p className="t-small text-slate2">Isang prompt lang, nagiging video ads at posts mula sa sariling products ng merchant. May taong nag-a-approve bago may lumabas.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ProductChip k="gumachat" showStage={showStage} />
            <p className="t-small text-slate2">Isang inbox para sa customers, riders at suppliers. Ang AI agent nito ang nagda-draft ng reminders at promos; ikaw ang nag-a-approve bago ipadala.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ProductChip k="gumapulse" showStage={showStage} />
            <p className="t-small text-slate2">Itinatapat ang supply sa demand: nakikita kung ano ang mauubos at inihahanda ang reorder sa supplier para i-approve ng may-ari.</p>
          </div>
        </div>
      </div>
      <p className="mt-4 t-small text-slate2 max-w-[70ch]">
        <span className="font-semibold text-night">Status ng mga koneksyon:</span> binubuo muna ang bawat tool para tumayo nang mag-isa. Ang mga link sa pagitan nila (isang account, isang customer record, orders na dumadaan mula sa isang tool papunta sa susunod) ay naka-plano at iyon ang pinopondohan ng pre-seed round. Wala pa ang mga ito sa ngayon.
      </p>
    </div>
  );
}
