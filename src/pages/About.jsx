import React from "react";
import { Stagger, Item } from "@/components/home/Payong";
import Photo from "@/components/home/Photo";
import { PageShell, Section, Placeholder, InvestorCta } from "@/components/site/Kit";
import { COMPANY, FOUNDER } from "@/lib/company";
import { PHOTOS } from "@/lib/photos";

/*
  Company and founder profile. Only facts already published on guma.one are stated.
  Everything else is a visible "To be confirmed" placeholder until the founders supply it.
*/
/* A confirmed founder field shows as plain text; an unconfirmed one as a visible "To be confirmed" chip. */
const field = (f) => (f.placeholder ? <Placeholder>{f.value}</Placeholder> : f.value);

const PRINCIPLES = [
  ["Human-led, AI-powered", "AI does the repetitive work. A person stays responsible for anything important to a customer or a merchant."],
  ["Honest about what exists", "We label every product by its real stage and never present a plan as a working feature."],
  ["Provincial first", "We start where national platforms are thinnest: provincial merchants, riders and suppliers."],
  ["Earn each step", "A new product or market starts only when the one before it shows real use."],
];

export default function About() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 grid lg:grid-cols-12 gap-12 items-center">
          <Stagger className="lg:col-span-7">
            <Item as="h1" className="t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[18ch]">Built in Pampanga, by people who ran the business first.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2 max-w-[48ch]">
              Guma One is the company behind GUMA OS, an SMB Digital Operating Ecosystem for Philippine small businesses. It operates from {COMPANY.base}.
            </Item>
          </Stagger>
          <div className="lg:col-span-5">
            <Photo src={PHOTOS.cart.src} alt={PHOTOS.cart.alt} shape="payong" className="aspect-[5/4] w-full" />
          </div>
        </div>
      </section>

      <Section tone="tone" eyebrow="Why GUMA exists" title="The problems came first.">
        <div className="mt-10 grid lg:grid-cols-2 gap-6 max-w-5xl">
          <p className="t-lead">{FOUNDER.experience.value}</p>
          <p className="text-slate2">
            In that time the team saw the same problems every day: customers lost in Messenger threads, payments chased by text, stock kept in notebooks and riders who never reached the barangay. Each tool that promised to help solved one piece and added another login. GUMA was conceived to connect those pieces into one system that a small business can afford and actually use.
          </p>
        </div>
      </Section>

      <Section eyebrow="Founder" title="Meet the founder.">
        <div className="mt-10 grid md:grid-cols-[220px_1fr] gap-8 items-start rounded-[24px] ring-1 ring-tone-3 p-6 sm:p-8">
          {FOUNDER.photo.placeholder ? (
            // no photo yet: his initials, not a "to be supplied" box
            <div aria-hidden="true" className="aspect-square w-full max-w-[220px] rounded-2xl bg-sunink flex items-center justify-center">
              <span className="font-spartan font-bold text-[4.5rem] leading-none text-white">{FOUNDER.initials}</span>
            </div>
          ) : (
            <img src={FOUNDER.photo.value} alt={`${FOUNDER.name.value}, ${FOUNDER.role.value}`} width={220} height={275} loading="lazy" decoding="async"
              className="aspect-[4/5] w-full max-w-[220px] rounded-2xl bg-tone object-cover object-[center_30%]" />
          )}
          <div>
            <h3 className="t-lead font-semibold">{field(FOUNDER.name)}</h3>
            <p className="mt-2 text-slate2">{field(FOUNDER.role)}</p>
            <div className="mt-6 space-y-4 max-w-[64ch]">
              {FOUNDER.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <dl className="mt-6 space-y-3">
              <div className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-3"><dt className="text-slate2">Background</dt><dd>{field(FOUNDER.credentials)}</dd></div>
              {!FOUNDER.linkedin.placeholder && (
                <div className="grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-3"><dt className="text-slate2">Profile</dt><dd><a href={FOUNDER.linkedin.value} target="_blank" rel="noopener" className="font-semibold underline decoration-sun underline-offset-4">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
              )}
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="tone" eyebrow="The long-term vision" title="One connected ecosystem. Every business operation working together."
        lead="We want any Filipino small business to be able to get found, sell, get paid, print, deliver and grow from one connected system, starting free and adding tools as it grows. The Philippines comes first; markets across Southeast Asia work the same way and come later, if the evidence supports it." />

      <Section eyebrow="How we operate" title="Our operating principles.">
        <ul className="mt-10 grid md:grid-cols-2 gap-4">
          {PRINCIPLES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-tone p-6"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-slate2">{b}</p></li>
          ))}
        </ul>
      </Section>

      <Section tone="tone" eyebrow="Company details" title="The company.">
        <dl className="mt-10 grid sm:grid-cols-2 gap-4 max-w-4xl">
          {[
            ["Registered name", COMPANY.legalName],
            ["Registration", COMPANY.registration],
            ["Trading as", COMPANY.brand],
            ["Address", COMPANY.address],
            ["General inquiries", COMPANY.generalEmail],
            ["Investor inquiries", COMPANY.investorEmail],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white p-5"><dt className="t-small text-slate2">{k}</dt><dd className="mt-1 font-semibold break-words">{v}</dd></div>
          ))}
        </dl>
      </Section>

      <InvestorCta title="Want to know where GUMA is going next?" />
    </PageShell>
  );
}
