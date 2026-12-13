import React from "react";
import {
  BadgeCheck,
  Bike,
  Languages,
  MessageSquareText,
  PackageSearch,
  PenLine,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { PageShell, PrimaryLink, SecondaryLink, Section } from "@/tl/components/site/Kit";
import { Stagger, Item } from "@/tl/components/home/Payong";
import GumaArt from "@/tl/components/site/GumaArt";
import HeroFlowVisual from "@/tl/components/site/HeroFlowVisual";
import { productByKey } from "@/tl/lib/company";

/* The full How GUMA OS works page: the core loop, what the system handles, the conditions it is built for, and how to start. */

const CORE_STEPS = [
  {
    title: "Nagiging order ang chat",
    art: "chat",
    body: [
      "May customer na nagme-message sa Messenger o ibang chat.",
      "Iniintindi ng GumaChat ang mensahe, gumagawa ng order, at nagda-draft ng sagot sa Taglish (o English).",
      "Ire-review mo at ia-approve.",
    ],
  },
  {
    title: "Naitatapat ang bayad",
    art: "payment",
    body: [
      "Nagbabayad ang customer via GCash, Maya, o QR Ph.",
      "Awtomatikong itinatapat ng GumaPay ang bayad sa order. Wala nang hanap-hanap ng screenshot.",
    ],
  },
  {
    title: "Naka-book ang rider",
    art: "rider",
    body: [
      "Kapag kumpirmado na ang bayad, nagbo-book ang BayanGo ng rider at sinusubaybayan ang delivery.",
      "Nakikita mo (at ng customer) ang status in real time.",
    ],
  },
  {
    title: "Naka-save ang customer",
    art: "closing",
    body: [
      "Nakarerecord ang order, bayad, at detalye ng delivery.",
      "Naidadagdag ang customer sa list mo — hindi sa list ng Facebook.",
      "Puwede mo na silang balikan anytime.",
    ],
  },
];

const SYSTEM_HANDLES = [
  { title: "Binabasa ang chat at ginagawang maayos na order", Icon: MessageSquareText },
  { title: "Sinusuri at itinatapat ang bayad", Icon: BadgeCheck },
  { title: "Nagda-draft ng follow-up sa sarili mong tono", Icon: PenLine },
  { title: "Binabalaan ka kapag paubos na ang stock, bago pa maging problema", Icon: PackageSearch },
  { title: "Isang lugar lang ang lahat ng customer record — at ikaw ang may kontrol", Icon: Users },
];

const SELLING_CONDITIONS = [
  {
    title: "Phone-first",
    body: "Lahat ng kailangan mo, kaya mong gawin sa phone mo.",
    Icon: Phone,
  },
  {
    title: "Taglish-ready",
    body: "Tunog lokal ang replies at ads.",
    Icon: Languages,
  },
  {
    title: "GCash & Maya native",
    body: "Naka-build ang payment matching para sa wallets na ginagamit mo na.",
    Icon: Wallet,
  },
  {
    title: "Local delivery",
    body: "Naka-integrate sa mga rider na ginagamit mo.",
    Icon: Bike,
  },
  {
    title: "Sa iyo ang customers",
    body: "Sa iyo pa rin ang list mo, kahit ma-suspend ang page.",
    Icon: ShieldCheck,
  },
];

const CORE_PRODUCTS = [
  ["gumakart", "Gateway ng order", "Libre sa simula"],
  ["gumachat", "Gawing order ang usapan"],
  ["gumapay", "Payment matching"],
  ["bayango", "Pagkoordina ng delivery"],
];

const LATER_PRODUCTS = ["GumaAds", "PrintAir", "GumaPulse", "Veyron POS"];

export default function Ecosystem() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Stagger className="max-w-3xl">
            <Item as="p" className="font-spartan font-bold text-sunink">Paano gumagana ang GUMA OS</Item>
            <Item as="h1" className="mt-4 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[18ch]">
              Dinisenyo para sa totoong paraan ng pagtitinda ng mga social seller sa Pilipinas.
            </Item>
            <Item as="p" className="mt-6 t-lead text-slate2 max-w-[56ch]">
              Araw-araw, pareho lang ang trabaho ng maliit na negosyo: magbenta, mabayaran, mag-deliver, mag-restock, mag-follow up, at alagaan ang customers.
              Pinag-uugnay ng GUMA OS ang lahat sa isang automated system — at ikaw pa rin ang nasusunod.
            </Item>
            <Item className="mt-8">
              <PrimaryLink href="https://kart.guma.one">Simulan nang libre sa GumaKart</PrimaryLink>
            </Item>
          </Stagger>
          <div className="w-full max-w-[520px] mx-auto">
            <HeroFlowVisual />
          </div>
        </div>
      </section>

      <Section
        id="core-loop"
        eyebrow="Ang Core Loop"
        title="Mula chat hanggang doorstep — isang tuloy-tuloy na daloy"
        lead="Ito ang puso ng GUMA OS. Isang magkakaugnay na landas ang dinadaanan ng bawat order."
      >
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {CORE_STEPS.map((step, index) => (
            <li key={step.title} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
              <GumaArt scene={step.art} className="aspect-[16/9]" />
              <div className="p-6">
                <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Step {index + 1}</p>
                <h3 className="mt-2 t-lead font-semibold">{step.title}</h3>
                <div className="mt-3 space-y-2 text-slate2">
                  {step.body.map((line) => <p key={line}>{line}</p>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[65ch] rounded-2xl bg-tone px-5 py-4 font-semibold text-night">
          Ikaw pa rin ang decision-maker. Ang system ang nag-aalis ng friction.
        </p>
      </Section>

      <Section
        tone="tone"
        eyebrow="Ang inaasikaso ng system para sa iyo"
        title="Tapos na ang paulit-ulit na trabaho bago mo pa buksan ang app"
      >
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <ul className="grid gap-3">
            {SYSTEM_HANDLES.map(({ title, Icon }) => (
              <li key={title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-tone-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tone text-sunink">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <p className="font-semibold text-night">{title}</p>
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <GumaArt scene="stock" className="aspect-[16/10]" />
            <div className="p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Ang intelligence layer</p>
              <p className="mt-3 t-lead font-semibold">AI ang nagtatrabaho sa loop. Ikaw ang nag-a-approve.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Para sa totoong kondisyon ng pagtitinda"
        title="Ginawa para sa totoong paraan ng pagtatrabaho ng Filipino sellers"
      >
        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SELLING_CONDITIONS.map(({ title, body, Icon }) => (
            <li key={title} className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
              <span className="grid size-10 place-items-center rounded-xl bg-tone text-sunink">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-4 t-lead font-semibold">{title}</h3>
              <p className="mt-2 text-slate2">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="tone"
        eyebrow="Magsimula nang simple, lumaki hanggang sa buong OS"
        title="Simulan sa core. Magdagdag ng tools kapag sulit na sila."
      >
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">Simulan sa</p>
            <ul className="mt-5 space-y-4">
              {CORE_PRODUCTS.map(([key, role, note]) => {
                const p = productByKey[key];
                return (
                  <li key={key} className="flex items-start gap-3">
                    <img src={p.icon} alt="" className="size-10 shrink-0 rounded-xl object-contain" />
                    <div>
                      <p className="font-semibold text-night">{p.name}</p>
                      <p className="text-slate2">
                        {role}
                        {note ? ` (${note})` : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-[24px] bg-night p-6 text-white sm:p-8">
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.16em] text-[#9BE3C0]">Mamaya</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {LATER_PRODUCTS.map((name) => (
                <li key={name} className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 font-semibold">
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-haze">Hindi mo kailangan ng lahat sa unang araw.</p>
            <p className="mt-2 font-semibold text-white">Idadagdag mo lang kapag malinaw ang value.</p>
          </div>
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="font-spartan font-bold text-[#9BE3C0]">Ang buong OS</p>
              <h2 className="mt-4 t-head max-w-[18ch]">Handa ka na bang patakbuhin ang negosyo mo bilang isang system?</h2>
              <div className="mt-6 space-y-2 text-haze">
                <p>Tigilan na ang paglipat-lipat ng apps.</p>
                <p>Tigilan na ang pagkawala ng customers kapag nag-down ang page.</p>
                <p>Simulan sa libreng gateway at maramdaman ang kaibahan.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
              <PrimaryLink href="https://kart.guma.one" onDark>Simulan sa GumaKart — Libre</PrimaryLink>
              <SecondaryLink href="mailto:info@sggwebs.com?subject=Talk%20to%20us%20about%20the%20full%20OS" onDark>
                Kausapin kami tungkol sa buong OS
              </SecondaryLink>
            </div>
          </div>
          <p className="mt-12 flex items-center gap-2 t-small text-haze/80">
            <Sparkles size={14} aria-hidden="true" />
            Isang konektadong system. Ikaw pa rin ang nasusunod.
          </p>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
