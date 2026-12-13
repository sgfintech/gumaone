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
          <p className="font-spartan font-bold text-sunink">Presyo</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Simulan nang libre. Magdagdag ng tools kapag kumikita na.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            Magsimula sa GumaKart nang walang bayad. Ang mga paid tool ay pinopresyuhan kasama ang
            mga pilot merchant, at ipapakita ng plano ang presyo nito bago ma-activate — kaya walang
            sorpresang numero sa bill mo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="https://kart.guma.one">Simulan sa GumaKart, libre</SellerButton>
            <a href="mailto:info@sggwebs.com?subject=Pricing%20question" className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night">
              Magtanong tungkol sa presyo
            </a>
          </div>
        </div>
      </section>

      <Section id="plans" title="Ang binabayaran mo ngayon." lead="Isang libreng simula, at malinaw na stages para sa lahat ng susunod.">
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card
            label="Dito magsimula"
            title="GumaKart"
            price="Libre sa simula"
            body="Magbenta online sa mga chat app na ginagamit na ng customers mo."
            points={FREE_POINTS}
            action={<SellerButton href="https://kart.guma.one">Simulan nang libre</SellerButton>}
          />
          <Card
            label="Coming next"
            title="Mga paid tool"
            price="Presyong kasama ang pilot"
            body="Sasama ang payments, print, delivery at mga add-on kapag nakatakda na ang presyo base sa totoong resulta ng pilot."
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
            ["Libre ba talaga ang GumaKart sa simula?", "Oo. Simulan ang GumaKart nang walang binabayarang plano. Hiwalay ang mga paid tool, optional, at may presyo bago i-activate."],
            ["Kailan ilalabas ang mga presyo?", "Kapag may resulta na ang pilot. Ilalabas ang numero bago magsimula ang paid plan, hindi pagkatapos nang mag-commit ang merchant."],
            ["Awtomatik ba akong sisingilin?", "Ipapakita ng paid plan ang presyo bago ito i-activate. Kung wala kang ginagamit na paid tool, wala ring sisingilin."],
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
