import React from "react";
import { ArrowRight, Bike, Check, Footprints, Megaphone, Printer } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { SellerButton } from "@/components/site/SellerKit";
import { COMPANY } from "@/lib/company";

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
    title: "Keep the city moving.",
    body: "Deliver same-day orders around Pampanga, Bulacan, Nueva Ecija and Tarlac.",
    points: ["A motorcycle and a valid license", "A smartphone and a few hours a day", "A local address in Central Luzon"],
    cta: "Apply as a rider",
    mail: "BayanGo rider",
    Icon: Bike,
  },
  {
    id: "kuya-eddie",
    eyebrow: "Kuya Eddie runners",
    title: "Run errands in your barangay.",
    body: "Handle pabili, pasuyo and local purchases for households near you.",
    points: ["Know your barangay and its stores", "A smartphone for updates", "Available for local errands"],
    cta: "Become a Kuya Eddie",
    mail: "Kuya Eddie runner",
    Icon: Footprints,
  },
  {
    id: "print",
    eyebrow: "PrintAir partners",
    title: "Fill print jobs in your area.",
    body: "Put your presses to work on stickers, labels, packaging and small print runs.",
    points: ["Stickers, labels or packaging capability", "Reliable quality and turnaround", "A print shop in Central Luzon"],
    cta: "Join as a print partner",
    mail: "PrintAir partner",
    Icon: Printer,
  },
  {
    id: "affiliate",
    eyebrow: "Affiliates",
    title: "Refer sellers. Grow with them.",
    body: "For community pages, creators and shops that already help small businesses.",
    points: ["A community, page or shop", "Share the tools you actually use", "The program is opening soon"],
    cta: "Register interest",
    mail: "Affiliate program",
    Icon: Megaphone,
  },
];

export default function Partners() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-8">
          <p className="font-spartan font-bold text-sunink">Partner with Guma One</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Earn with the ecosystem.</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">
            BayanGo riders, Kuya Eddie runners, PrintAir partner shops and affiliates help
            keep local commerce moving. If you are in Central Luzon, there is a place for you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <SellerButton href="#apply">Apply to partner</SellerButton>
            <SellerButton href="#roles" quiet>See the roles</SellerButton>
          </div>
        </div>
      </section>

      <Section id="roles" title="Who we are looking for." lead="Four ways to work with the network, each with its own requirements.">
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

      <Section id="apply" tone="tone" title="Apply in one email." lead="Tell us who you are and what you can do. We read every application.">
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <ol className="space-y-4">
            {[
              ["Choose the role", "Rider, runner, print partner or affiliate."],
              ["Send the details", "Your name, city or barangay, mobile number and a line about your setup."],
              ["We reply", "If it is a fit, we will arrange the next step and the requirements for your area."],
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
            <h3 className="t-lead font-semibold">Ready to apply?</h3>
            <p className="mt-2 text-slate2">
              Email us with the role in the subject line. We will reply from the same inbox.
            </p>
            <a
              href={mailto("General partner application")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunink px-6 py-3.5 font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-night active:scale-[0.97]"
            >
              Apply by email
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className="mt-4 t-small text-slate2">
              Or write directly to <a href={`mailto:${COMPANY.generalEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.generalEmail}</a>.
            </p>
          </div>
        </div>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="rounded-[28px] bg-night px-6 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="t-head max-w-[20ch]">Start with the network. Grow with the shop.</h2>
              <p className="mt-3 text-haze">Questions about requirements or coverage? Write to us.</p>
            </div>
            <a href={`mailto:${COMPANY.generalEmail}?subject=Partner%20question`} className="inline-flex w-fit items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white">
              Ask a question
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
