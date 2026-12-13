import React from "react";
import { ArrowRight, Bike, Check, Footprints, Megaphone, Printer } from "lucide-react";
import { PageShell, Section } from "@/tl/components/site/Kit";
import { SellerButton } from "@/tl/components/site/SellerKit";
import { COMPANY } from "@/tl/lib/company";

/*
  The supply-side front door: riders, Kuya Eddie runners, print partners and affiliates.
  Applications are by email for now, so every message lands in a human inbox instead of a
  queue nobody reads.
*/

const mailto = (role) => {
  const subject = `Partner application: ${role}`;
  const body = `Role: ${role}\nName:\nCity or barangay:\nMobile number:\nWhat I can do:\n`;
  return `mailto:${COMPANY.generalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const ROLES = [
  {
    id: "riders",
    eyebrow: "BayanGo riders",
    title: "Panatilihing gumagalaw ang lungsod.",
    body: "I-deliver ang same-day orders sa Pampanga, Bulacan, Nueva Ecija at Tarlac.",
    points: ["Motor at valid na lisensya", "Smartphone at ilang oras kada araw", "Lokal na address sa Central Luzon"],
    cta: "Mag-apply bilang rider",
    mail: "BayanGo rider",
    Icon: Bike,
  },
  {
    id: "kuya-eddie",
    eyebrow: "Kuya Eddie runners",
    title: "Mag-errand sa barangay mo.",
    body: "Asikasuhin ang pabili, pasuyo at lokal na bilihin para sa mga household malapit sa iyo.",
    points: ["Kilala mo ang barangay at ang mga tindahan doon", "Smartphone para sa updates", "Available para sa lokal na errands"],
    cta: "Maging Kuya Eddie",
    mail: "Kuya Eddie runner",
    Icon: Footprints,
  },
  {
    id: "print",
    eyebrow: "PrintAir partners",
    title: "Punuin ang print jobs sa lugar mo.",
    body: "Patakbuhin ang presses sa stickers, labels, packaging at maliliit na print run.",
    points: ["Kaya ang stickers, labels o packaging", "Maasahang quality at turnaround", "Print shop sa Central Luzon"],
    cta: "Sumali bilang print partner",
    mail: "PrintAir partner",
    Icon: Printer,
  },
  {
    id: "affiliate",
    eyebrow: "Mga affiliate",
    title: "Mag-refer ng sellers. Lumaki kasama nila.",
    body: "Para sa community pages, creators at shops na tumutulong na sa maliliit na negosyo.",
    points: ["Community, page o shop", "I-share ang mga tool na ginagamit mo talaga", "Malapit nang magbukas ang program"],
    cta: "Magpatala ng interes",
    mail: "Affiliate program",
    Icon: Megaphone,
  },
];

export default function Partners() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-8">
          <p className="font-spartan font-bold text-sunink">Maging partner ng Guma One</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Kumita kasama ang ecosystem.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            Ang mga BayanGo rider, Kuya Eddie runner, PrintAir partner shop at affiliate ang tumutulong
            para tuloy-tuloy ang lokal na commerce. Kung nasa Central Luzon ka, may puwang para sa iyo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="#apply">Mag-apply bilang partner</SellerButton>
            <SellerButton href="#roles" quiet>Tingnan ang mga role</SellerButton>
          </div>
        </div>
      </section>

      <Section id="roles" title="Ang hinahanap namin." lead="Apat na paraan para makasama sa network, bawat isa may sariling requirements.">
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {ROLES.map((role) => (
            <article key={role.id} id={role.id} className="scroll-mt-28 rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sunink">{role.eyebrow}</p>
                  <h2 className="mt-2 t-lead font-semibold">{role.title}</h2>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tone text-sunink">
                  <role.Icon size={20} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-slate2">{role.body}</p>
              <ul className="mt-5 space-y-2.5">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-[14px] leading-snug text-slate2">
                    <Check size={16} className="mt-0.5 shrink-0 text-sunink" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <a href={mailto(role.mail)} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sunink hover:text-night">
                {role.cta} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section id="apply" tone="tone" title="Isang email lang ang aplikasyon." lead="Sabihin kung sino ka at ano ang kaya mong gawin. Binabasa namin ang bawat aplikasyon.">
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <ol className="space-y-4">
            {[
              ["Pumili ng role", "Rider, runner, print partner o affiliate."],
              ["Ipadala ang detalye", "Name, city o barangay, mobile number at isang linya tungkol sa setup mo."],
              ["Sasagot kami", "Kung bagay tayo, aayusin namin ang susunod na hakbang at ang requirements sa lugar mo."],
            ].map(([title, body], index) => (
              <li key={title} className="flex gap-4 rounded-[20px] bg-white p-5 ring-1 ring-tone-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sunink text-[12px] font-bold text-white">{index + 1}</span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-slate2">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="rounded-[24px] bg-white p-6 ring-1 ring-tone-3 sm:p-8">
            <h3 className="t-lead font-semibold">Handa ka nang mag-apply?</h3>
            <p className="mt-2 text-slate2">
              I-email kami at ilagay ang role sa subject. Sasagot kami mula sa parehong inbox.
            </p>
            <a
              href={mailto("General partner application")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunink px-6 py-3.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-night active:scale-[0.97]"
            >
              Mag-apply sa email
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className="mt-4 t-small text-slate2">
              O sumulat mismo sa <a href={`mailto:${COMPANY.generalEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.generalEmail}</a>.
            </p>
          </div>
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="rounded-[28px] bg-night px-6 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="t-head max-w-[20ch]">Simulan sa network. Lumaki kasama ang shop.</h2>
              <p className="mt-3 text-haze">May tanong tungkol sa requirements o coverage? Sumulat sa amin.</p>
            </div>
            <a href={`mailto:${COMPANY.generalEmail}?subject=Partner%20question`} className="inline-flex w-fit items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white">
              Magtanong
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
