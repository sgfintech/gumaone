import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { PageShell, Section } from "@/tl/components/site/Kit";
import { SellerButton } from "@/tl/components/site/SellerKit";

/*
  A pricing page that does not invent prices.

  GumaKart is free to start. Paid tools are priced with pilot merchants and will show their
  price before a plan is activated. This page explains what is free, what is being priced,
  and how to talk to the team in the meantime.
*/

const FREE_POINTS = [
  "Magbenta sa chat gamit ang checkout link na puwedeng i-share",
  "Isang order list lang, hindi kalat-kalat na screenshots",
  "Magsimula sa phone mo, walang website na kailangang buuin",
];

const PAID_POINTS = [
  "Payment matching ng GumaPay",
  "Packaging at print ng PrintAir",
  "Lokal na delivery ng BayanGo",
  "Mga add-on habang lumalaki ang shop",
];

function Card({ label, title, price, body, points, action }) {
  return (
    <div className="flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">{label}</p>
      <h2 className="mt-2 t-lead font-semibold">{title}</h2>
      <p className="mt-4 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-none tracking-tight">{price}</p>
      <p className="mt-3 text-slate2">{body}</p>
      <ul className="mt-5 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[14px] leading-snug text-slate2">
            <Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">{action}</div>
    </div>
  );
}

export default function Pricing() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-8">
          <p className="font-spartan font-bold text-sunink">Simple at modular na presyo</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Magsimula nang libre sa GumaKart. Magbayad lang sa modules na i-on mo.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            Simulan ang GumaKart storefront at order dashboard mo nang walang bayad. Ang built-in
            modules ay pinopresyuhan kasama ang mga pilot merchant, at ipinapakita ng bawat isa ang
            presyo bago mo i-on, kaya walang sorpresang numero sa bill mo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="https://kart.guma.one">Simulan sa GumaKart, libre</SellerButton>
            <a href="mailto:info@sggwebs.com?subject=Pricing%20question" className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night">
              Magtanong tungkol sa presyo
            </a>
          </div>
        </div>
      </section>

      <Section id="plans" title="Ang binabayaran mo ngayon." lead="Isang libreng tahanan sa GumaKart, at modules na i-o-on mo kapag sulit na.">
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card
            label="Dito magsimula"
            title="GumaKart"
            price="Libre sa simula"
            body="Ang GumaKart storefront, order list at customer list mo, nasa iisang lugar."
            points={FREE_POINTS}
            action={<SellerButton href="https://kart.guma.one">Simulan nang libre</SellerButton>}
          />
          <Card
            label="Coming next"
            title="Mga paid tool"
            price="Presyong kasama ang pilot"
            body="Mga built-in module sa loob ng GumaKart, mula GumaPay payment matching hanggang PrintAir at BayanGo, sasama kapag nakatakda na ang presyo base sa totoong resulta ng pilot."
            points={PAID_POINTS}
            action={
              <Link to="/apps" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                Tingnan ang mga tool <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <Card
            label="Mga partner"
            title="Riders, printers at mas malalaking shop"
            price="Pag-usapan natin"
            body="Kung may print shop ka, nagri-rider para mabuhay, o kailangan mo ng higit pa sa panimulang setup, sabihin sa amin ang kailangan mo."
            points={["Aplikasyon bilang partner", "Mga job sa PrintAir", "Rider network ng BayanGo"]}
            action={
              <Link to="/partners" className="inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                Maging partner <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
        </div>
      </Section>

      <Section tone="tone" title="Bakit wala pang monthly na presyo dito.">
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rounded-[24px] bg-white p-6 sm:p-8 ring-1 ring-tone-3">
            <p className="text-slate2">
              Binubuo at sinusubok pa ang mga tool kasama ang mga merchant sa Central Luzon. Ang presyong
              itatakda bago ang trabahong iyon ay hula lang, at ayaw naming magsimula ng relasyon sa isang
              shop owner sa hula. Kapag may paid plan nang bubukas, ipapakita nito ang presyo bago mo
              i-activate.
            </p>
            <p className="mt-4 text-slate2">
              Sa ngayon, libreng simulan ang GumaKart, at malinaw na sinasabi sa bawat product page kung
              ano ang live ngayon, ano ang nasa MVP stage, at ano ang ginagawa pa lang.
            </p>
            <Link to="/ecosystem" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
              Paano nagkakaugnay-ugnay ang system <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-[24px] bg-white p-6 sm:p-8 ring-1 ring-tone-3">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sunink">
              <Clock3 size={14} aria-hidden="true" /> Ano ang libre ngayon
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate2">
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Gumawa ng GumaKart account</li>
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Mag-share ng checkout link sa chat</li>
              <li className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />Gamitin ang product pages at guides</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Mga tanong.">
        <div className="mt-8 max-w-3xl divide-y divide-tone-3 rounded-[24px] bg-white ring-1 ring-tone-3">
          {[
            ["Libre ba talaga ang GumaKart sa simula?", "Oo. Ilunsad ang GumaKart storefront mo, tumanggap ng orders mula Messenger, Facebook o TikTok gamit ang checkout link mo, at itago ang customer list mo nang walang binabayarang plano. Optional ang paid modules at may presyo bago mo i-on."],
            ["Kailangan ko bang mag-log in sa walong magkakaibang app?", "Hindi. Ang GumaKart ang iisang home screen mo, at ginagawa ang GumaChat, GumaPay, BayanGo at iba pang modules para bumukas sa loob nito gamit ang iisang GUMA OS account. Habang tinatapos pa ang iisang account na iyon, may ilang module na may sariling sign-in pa."],
            ["Paano nagtutulungan ang GumaChat, GumaPay at BayanGo?", "Nakatayo silang lahat sa iisang GumaKart order. Ginagawang order sa GumaKart ng GumaChat ang chat, mina-match ng GumaPay ang bayad at minamarkahan itong Paid, at nagbu-book ang BayanGo ng rider at ina-update ang delivery sa parehong order. Nasa MVP stage ang GumaChat at GumaPay, at susunod na ang pag-book ng rider direkta mula sa order."],
            ["Pwede ko ba itong gamitin kung may pisikal na tindahan o bazaar din ako?", "Oo. Ang Veyron POS ang module para sa walk-in sales, at ginagawa ito para iisa ang stock count at reports ng counter sales mo at ng GumaKart orders mo. Dine-develop pa ito, kaya sa ngayon, online at chat orders mo ang hawak ng GumaKart, at susunod ang counter kapag bukas na ang Veyron POS."],
          ].map(([question, answer]) => (
            <details key={question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night">
                {question}
                <span className="text-sunink transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-slate2">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="rounded-[28px] bg-night px-6 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="t-head max-w-[18ch]">Simulan sa libreng tool. Idagdag ang iba kapag kumikita na.</h2>
              <p className="mt-3 text-haze">Walang hula sa presyo. Ang susunod na order, asikaso na.</p>
            </div>
            <SellerButton href="https://kart.guma.one" onDark>Simulan nang libre</SellerButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
