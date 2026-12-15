import React from "react";
import HeroFlowVisual, { type HeroFlowCopy } from "@/components/site/HeroFlowVisual";

/* Taglish words for the shared hero picture; the picture and motion live in the English component. */
const HERO_FLOW_TL: HeroFlowCopy = {
  title: "Isang order, mula chat hanggang pinto",
  summary:
    "Isang halimbawang order: nagme-message ang buyer, nagiging GumaKart order ang chat, nagbabayad ang buyer sa GCash o Maya, at dinadala ito ng local BayanGo rider. Pagkatapos, bumabalik ang buyer para sa susunod na order.",
  play: "I-play",
  pause: "I-pause",
  businessGroup: "Ipakita ang halimbawa para sa",
  example: "Halimbawa",
  businesses: {
    apparel: { label: "Damit", ask: "HM po?" },
    cafe: { label: "Café", ask: "Pa-order po!" },
    reseller: { label: "Reseller", ask: "Pa-lock po!" },
  },
  steps: [
    { word: "Chat", line: "Nagme-message sa iyo ang buyer." },
    { word: "Order", line: "Nagiging GumaKart order ang chat." },
    { word: "Bayad na", line: "Nagbayad ang buyer sa GCash o Maya." },
    { word: "Na-deliver", line: "Dinala ng local rider hanggang pinto." },
  ],
};

export default function HeroFlowVisualTl() {
  return <HeroFlowVisual copy={HERO_FLOW_TL} />;
}
