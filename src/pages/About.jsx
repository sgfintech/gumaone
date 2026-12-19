import React from "react";
import { Stagger, Item } from "@/components/home/Payong";
import GumaArt from "@/components/site/GumaArt";
import { PageShell, Section, Placeholder, InvestorCta } from "@/components/site/Kit";
import { COMPANY, FOUNDER, productByKey } from "@/lib/company";

/*
  Company and founder profile. Only facts published on guma.one or confirmed by the founder are stated.
  Brand rule: Guma One is the company; GUMA OS is the platform it builds.
  GUMA is named after the founder, Sam G. Gumata, and stands for its job: Gateway to Unified Marketplace Automation.
*/
/* A confirmed founder field shows as plain text; an unconfirmed one as a visible "To be confirmed" chip. */
const field = (f) => (f.placeholder ? <Placeholder>{f.value}</Placeholder> : f.value);

const ACRONYM = [["G", "Gateway"], ["U", "to Unified"], ["M", "Marketplace"], ["A", "Automation"]];

/* How the gateway works: four pillars, each carried by the tools in the register. */
const PILLARS = [
  ["Sell everywhere, one stock count", "Sell in chat, online and at the counter, with every sale coming off one inventory.", ["gumakart", "veyron"]],
  ["Get paid without the checking", "QR Ph and e-wallet payments matched to their orders, and cash on delivery reconciled, through licensed payment partners.", ["gumapay"]],
  ["Print and restock on time", "Custom boxes, stickers and labels turned into print-ready jobs, with supply kept in step with demand.", ["printair", "gumapulse"]],
  ["Deliver, market and follow up", "Local riders booked from the order, ads made from the menu, and customers answered and brought back, with the owner approving.", ["bayango", "aistudio", "gumachat"]],
];

const VALUES = [
  ["Built for real workflows", "We design for how local commerce actually runs: down payments, chat-first buyers, rider handoffs and tight margins."],
  ["Automation over busywork", "Technology should remove repetitive steps, not add another dashboard to babysit."],
  ["Human-led, AI-powered", "AI does the repetitive work. A person stays responsible for anything important to a customer or a merchant."],
  ["Honest about what exists", "We label every tool by its real stage and never present a plan as a working feature."],
  ["Local roots, regional ambition", "Built in Central Luzon for Filipino entrepreneurs first, and designed to work across Southeast Asia when the evidence supports it."],
  ["Earn each step", "A new tool or market starts only when the one before it shows real use."],
];

/*
  Search title and description for /about (SEO Option 1, adjusted to the brand rules: "Guma One", and
  Guma One builds GUMA OS). Google reads these after the page runs; social share previews still use the
  site-wide tags in index.html, because Facebook, LinkedIn and X do not run JavaScript.
*/
const ABOUT_TITLE = "About Guma One | Gateway to Unified Marketplace Automation";
const ABOUT_DESCRIPTION = "Guma One builds GUMA OS, a Gateway to Unified Marketplace Automation for selling, payments, print and delivery. Built in Pampanga for Philippine MSMEs.";

function useAboutMeta() {
  React.useEffect(() => {
    const beforeTitle = document.title;
    document.title = ABOUT_TITLE;
    const tag = document.querySelector("meta[name=\"description\"]");
    const beforeDescription = tag?.getAttribute("content");
    tag?.setAttribute("content", ABOUT_DESCRIPTION);
    return () => {
      document.title = beforeTitle;
      if (tag && beforeDescription != null) tag.setAttribute("content", beforeDescription);
    };
  }, []);
}

export default function About() {
  useAboutMeta();
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 grid lg:grid-cols-12 gap-12 items-center">
          <Stagger className="lg:col-span-7">
            <Item as="p" className="font-spartan font-bold text-sunink">About Guma One</Item>
            <Item as="h1" className="mt-3 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[18ch]">Built in Pampanga, by people who ran the business first.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2 max-w-[50ch]">
              Growing a business shouldn't mean drowning in disconnected apps, scattered chat threads and spreadsheets. Guma One builds GUMA OS, an all-in-one business operating system that connects every step of commerce, from the first chat to final delivery. It operates from {COMPANY.base}.
            </Item>
          </Stagger>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[28px] bg-tone-2 ring-1 ring-tone-3">
              <GumaArt scene="shop" className="aspect-[5/4] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* What GUMA means: the founder's name, and the job it does */}
      <section className="bg-night text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <h2 className="t-head">What GUMA means.</h2>
            <p className="mt-5 t-lead text-haze max-w-[44ch]">
              GUMA is named after its founder, {FOUNDER.name.value}, and stands for its job: a Gateway to Unified Marketplace Automation.
            </p>
          </div>
          <ol className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="GUMA: Gateway to Unified Marketplace Automation">
            {ACRONYM.map(([letter, word]) => (
              <li key={letter} className="rounded-[24px] bg-night-2 p-5 ring-1 ring-white/10">
                <span className="block font-spartan font-bold text-[3.25rem] leading-none text-sun-2">{letter}</span>
                <span className="mt-3 block font-semibold">{word}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section tone="tone" eyebrow="Why GUMA exists" title="Why we built GUMA OS.">
        <div className="mt-10 grid lg:grid-cols-2 gap-6 max-w-5xl">
          <p className="t-lead">
            We started in Pampanga with a simple question: what if one system handled the whole flow, automatically?
          </p>
          <div className="space-y-4 text-slate2">
            <p>
              Every day, the Philippines' 1.1 million micro, small and medium businesses run on several platforms at once: orders taken in chat, payment screenshots checked by hand, suppliers chased for packaging and riders booked one by one.
            </p>
            <p>
              Born from real experience in printing, delivery and selling online, GUMA OS is designed to replace that daily chaos with clean, connected automation, with the owner in charge of every decision.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Mission and vision" title="Where GUMA is going.">
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <p className="font-spartan font-bold text-sunink">Our mission</p>
            <h3 className="mt-3 t-lead font-semibold">To give merchants one operating system that automates commerce, from first inquiry to final delivery.</h3>
            <p className="mt-3 text-slate2">We bridge selling, getting paid, fulfilling custom orders and shipping, turning complex daily operations into simple automated workflows, so owners can focus on growth instead of admin.</p>
          </div>
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <p className="font-spartan font-bold text-sunink">Our vision</p>
            <h3 className="mt-3 t-lead font-semibold">To become Southeast Asia's foundation for automated local commerce, with the owner always in charge.</h3>
            <p className="mt-3 text-slate2">Any entrepreneur, from a home-based social seller to a multi-branch shop, should be able to sell, print, get paid and deliver at scale through one intelligent gateway. The Philippines comes first; the rest of Southeast Asia follows the evidence.</p>
          </div>
        </div>
      </Section>

      <Section tone="tone" eyebrow="How the gateway works" title="Four pillars, one system."
        lead="Instead of stitching together foreign tools that weren't built for local workflows, GUMA OS brings the whole flow under one roof.">
        <ul className="mt-10 grid md:grid-cols-2 gap-4">
          {PILLARS.map(([t, b, keys]) => (
            <li key={t} className="flex flex-col rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
              <p className="mt-auto pt-4 flex flex-wrap gap-2">
                {keys.map((k) => productByKey[k] && (
                  <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-tone px-2.5 py-1 t-small font-semibold text-night">
                    <img src={productByKey[k].icon} alt="" className="size-5 object-contain" />{productByKey[k].name}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 t-small text-slate2 max-w-[70ch]">Each tool is being built to stand on its own first; the connections between them are planned and are what the pre-seed round funds.</p>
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

      <Section tone="tone" eyebrow="How we operate" title="Our values.">
        <ul className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VALUES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-slate2">{b}</p></li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Company details" title="The company.">
        <dl className="mt-10 grid sm:grid-cols-2 gap-4 max-w-4xl">
          {[
            ["Registered name", COMPANY.legalName],
            ["Registration", COMPANY.registration],
            ["Trading as", COMPANY.brand],
            ["Address", COMPANY.address],
            ["General inquiries", COMPANY.generalEmail],
            ["Investor inquiries", COMPANY.investorEmail],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-tone p-5"><dt className="t-small text-slate2">{k}</dt><dd className="mt-1 font-semibold break-words">{v}</dd></div>
          ))}
        </dl>
      </Section>

      <InvestorCta title="Want to know where GUMA is going next?" />
    </PageShell>
  );
}
