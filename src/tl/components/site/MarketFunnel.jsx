import React from "react";
import { Globe, MapPin, Store } from "lucide-react";
import { Stagger, Item } from "@/tl/components/home/Payong";
import { DTI_URL } from "@/tl/lib/company";

/*
  TAM / SAM / SOM, the same figures as docs/investor/tam-sam-som.png.
  Revenue potential = businesses × ₱18,000 a year (an illustrative ₱1,500 a month,
  strategy §9.6); gross profit at an illustrative 65% margin. Not a forecast.
*/
const TIERS = [
  {
    key: "tam", tag: "TAM · Southeast Asia", amount: "₱1.26T", Icon: Globe,
    basis: <><b className="text-night">Humigit-kumulang 70 milyong MSME</b> sa sampung bansa ng ASEAN × ₱18,000.</>,
    profit: "≈ ₱819B gross profit sa 65% margin.",
    ring: "ring-night", dot: "bg-night", tagInk: "text-night", indent: "",
  },
  {
    key: "sam", tag: "SAM · Philippines", amount: "₱19.8B", Icon: MapPin,
    basis: <><b className="text-night">1.1 milyong MSME</b> sa buong bansa × ₱18,000.</>,
    profit: "≈ ₱12.9B gross profit.",
    ring: "ring-brand", dot: "bg-brand", tagInk: "text-brand", indent: "lg:ml-10",
  },
  {
    key: "som", tag: "SOM · unang bahagi", amount: "₱18M", Icon: Store,
    basis: <><b className="text-night">1,000+ active merchants</b>, isang illustrative na unang bahagi ng Central Luzon (139,912 MSME).</>,
    profit: "≈ ₱11.7M gross profit.",
    ring: "ring-sun-2", dot: "bg-sun-2", tagInk: "text-leaf", indent: "lg:ml-20",
  },
];

function Funnel() {
  return (
    <svg viewBox="0 0 600 560" className="w-full max-w-[460px] mx-auto" role="img" aria-label="Funnel na pumapayat mula TAM papuntang SAM papuntang SOM">
      <path d="M300 205 L470 205 L405 300 L255 300 Z" fill="#E6EFF5" />
      <path d="M300 395 L410 395 L360 470 L262 470 Z" fill="#E6EFF5" />
      <path d="M10 10 Q300 120 590 10 L500 210 Q300 250 100 210 Z" fill="#0F2F51" />
      <path d="M115 268 Q300 300 485 268 L410 402 Q300 420 190 402 Z" fill="#016F65" />
      <path d="M205 452 Q300 468 395 452 L300 552 Z" fill="#8DC63F" />
      <g fontFamily="'Space Grotesk', sans-serif" fontWeight="700" textAnchor="middle">
        <text x="300" y="170" fontSize="34" fill="#fff">TAM</text>
        <text x="300" y="365" fontSize="32" fill="#fff">SAM</text>
        <text x="300" y="497" fontSize="26" fill="#0F2F51">SOM</text>
      </g>
    </svg>
  );
}

export default function MarketFunnel() {
  return (
    <div className="mt-16">
      <h3 className="t-lead font-spartan font-bold text-night">Ang oportunidad sa kita</h3>
      <p className="mt-2 text-slate2 max-w-[60ch]">Taunang potensyal na kita sa illustrative na ₱1,500 kada merchant kada buwan (₱18,000 kada taon).</p>

      <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <Stagger className="lg:col-span-7 space-y-5">
          {TIERS.map((t) => (
            <Item key={t.key} className={`flex items-center gap-5 sm:gap-6 rounded-[28px] sm:rounded-full bg-white ring-2 ${t.ring} p-4 sm:py-5 sm:pl-5 sm:pr-10 ${t.indent}`}>
              <span className={`grid place-items-center shrink-0 size-16 sm:size-20 rounded-full ${t.dot}`}>
                <t.Icon className="size-7 sm:size-9 text-white" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className={`font-spartan font-bold ${t.tagInk}`}>{t.tag}</p>
                <p className="mt-0.5 font-spartan font-bold text-[clamp(1.8rem,1.3rem+1.6vw,2.4rem)] leading-tight text-night">
                  {t.amount} <span className="text-[1rem] font-medium text-slate2">kada taon</span>
                </p>
                <p className="mt-1 text-slate2">{t.basis}<br />{t.profit}</p>
              </div>
            </Item>
          ))}
        </Stagger>
        <div className="lg:col-span-5 hidden sm:block">
          <Funnel />
        </div>
      </div>

      <p className="mt-8 t-small text-slate2 max-w-[70ch]">
        Illustrative ito, hindi forecast. Ang kita kada merchant, ang 65% gross margin at ang 1,000 merchant na unang bahagi ay planning assumptions, hindi resulta.
        Naka-presyo sa rate ng Pilipinas ang bawat market; magkakaiba ang totoong presyo kada bansa, at marami sa mga negosyo sa Indonesia ay ultra-micro.
        Sources: <a href="https://asean.org/our-communities/economic-community/resilient-and-inclusive-asean/development-of-micro-small-and-medium-enterprises-in-asean-msme/" target="_blank" rel="noopener" className="underline underline-offset-4">ASEAN Secretariat</a> (humigit-kumulang 70 milyon);{" "}
        <a href={DTI_URL} target="_blank" rel="noopener" className="underline underline-offset-4">DTI 2022 MSME Statistics</a> (Pilipinas, Central Luzon).
      </p>
    </div>
  );
}
