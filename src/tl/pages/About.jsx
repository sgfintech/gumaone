import React from "react";
import { Stagger, Item } from "@/tl/components/home/Payong";
import GumaArt from "@/tl/components/site/GumaArt";
import { PageShell, Section, Placeholder, InvestorCta } from "@/tl/components/site/Kit";
import { COMPANY, FOUNDER, productByKey } from "@/tl/lib/company";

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
  ["Magbenta kahit saan, isang stock count", "Magbenta sa chat, online at sa counter — isang inventory lang ang binabawasan ng bawat sale.", ["gumakart", "veyron"]],
  ["Mabayaran nang walang mano-manong tsek", "Ang QR Ph at e-wallet payments, naitatapat sa kani-kanilang order, at naka-reconcile ang cash on delivery, sa pamamagitan ng mga licensed payment partner.", ["gumapay"]],
  ["Mag-print at mag-restock sa oras", "Ang custom boxes, stickers at labels, ginagawang print-ready jobs, at sabay ang supply sa demand.", ["printair", "gumapulse"]],
  ["Mag-deliver, mag-market at mag-follow up", "Lokal na riders na binobook mula sa order, ads na gawa sa menu, at customers na sinasagot at binabalikan — ikaw ang nag-a-approve.", ["bayango", "aistudio", "gumachat"]],
];

const VALUES = [
  ["Para sa totoong workflow", "Dinisenyo namin base sa totoong takbo ng lokal na commerce: down payments, chat-first buyers, rider handoffs at maliit na margin."],
  ["Automation kaysa abala", "Dapat inaalis ng technology ang paulit-ulit na hakbang, hindi nagdadagdag ng isa pang dashboard na babantayan."],
  ["Human-led, AI-powered", "AI ang gumagawa ng paulit-ulit na trabaho. Tao pa rin ang responsable sa kahit anong mahalaga sa customer o merchant."],
  ["Tapat sa kung ano ang meron", "Naka-label ang bawat tool ayon sa totoong stage nito, at hindi namin ipinapakita na gumagana na ang isang plano."],
  ["Lokal ang ugat, rehiyonal ang ambisyon", "Ginawa sa Central Luzon para sa Filipino entrepreneurs muna, at dinisenyong gumana sa buong Southeast Asia kapag may ebidensyang sumusuporta."],
  ["Bawat hakbang, pinaghihirapan", "Bagong tool o market lang ang sinisimulan kapag totoong may gumagamit na ng nauna."],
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
            <Item as="p" className="font-spartan font-bold text-sunink">Tungkol sa Guma One</Item>
            <Item as="h1" className="mt-3 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[18ch]">Ginawa sa Pampanga ng mga taong nagpatakbo muna ng negosyo.</Item>
            <Item as="p" className="mt-6 t-lead text-slate2 max-w-[50ch]">
              Ang pagpapalaki ng negosyo ay hindi dapat maging pagkalunod sa magkakahiwalay na apps, kalat-kalat na chat at spreadsheets. Ginagawa ng Guma One ang GUMA OS, isang all-in-one business operating system na nag-uugnay sa bawat hakbang ng commerce, mula sa unang chat hanggang sa huling delivery. Naka-base ito sa {COMPANY.base}.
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
            <h2 className="t-head">Ano ang ibig sabihin ng GUMA.</h2>
            <p className="mt-5 t-lead text-haze max-w-[44ch]">
              Ipinangalan ang GUMA sa founder nitong si {FOUNDER.name.value}, at ito rin ang trabaho nito: isang Gateway to Unified Marketplace Automation.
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

      <Section tone="tone" eyebrow="Bakit may GUMA" title="Bakit namin ginawa ang GUMA OS.">
        <div className="mt-10 grid lg:grid-cols-2 gap-6 max-w-5xl">
          <p className="t-lead">
            Nagsimula kami sa Pampanga sa isang simpleng tanong: paano kung isang system na lang ang humawak sa buong daloy, automatically?
          </p>
          <div className="space-y-4 text-slate2">
            <p>
              Araw-araw, ang 1.1 million micro, small and medium business ng Pilipinas ay umaandar sa ilang platform nang sabay-sabay: orders na kinukuha sa chat, payment screenshots na mano-manong tinitignan, suppliers na hinahabol para sa packaging, at riders na isa-isang binobook.
            </p>
            <p>
              Hango sa totoong karanasan sa printing, delivery at pagbebenta online, dinisenyo ang GUMA OS para palitan ang araw-araw na gulo ng malinis at konektadong automation — at ang may-ari ang may kontrol sa bawat desisyon.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Misyon at bisyon" title="Saan papunta ang GUMA.">
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <p className="font-spartan font-bold text-sunink">Ang misyon namin</p>
            <h3 className="mt-3 t-lead font-semibold">Bigyan ang mga merchant ng isang operating system na nag-a-automate ng commerce, mula sa unang tanong hanggang sa huling delivery.</h3>
            <p className="mt-3 text-slate2">Pinag-uugnay namin ang pagbebenta, pagbabayad, paggawa ng custom orders at pagpapadala — ginagawang simpleng automated workflow ang kumplikadong araw-araw na operasyon, para makapag-focus ang may-ari sa growth kaysa sa admin.</p>
          </div>
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <p className="font-spartan font-bold text-sunink">Ang bisyon namin</p>
            <h3 className="mt-3 t-lead font-semibold">Maging foundation ng automated local commerce sa Southeast Asia, kung saan ang may-ari ang laging nasusunod.</h3>
            <p className="mt-3 text-slate2">Kahit sinong entrepreneur — mula sa home-based social seller hanggang sa multi-branch na shop — dapat kayang magbenta, mag-print, mabayaran at makapag-deliver nang malaki sa pamamagitan ng isang intelligent gateway. Pilipinas muna; susunod ang iba pang Southeast Asia kapag may ebidensya na.</p>
          </div>
        </div>
      </Section>

      <Section tone="tone" eyebrow="Paano gumagana ang gateway" title="Apat na pillar, isang system."
        lead="Sa halip na pagsasamahin ang mga foreign tool na hindi ginawa para sa lokal na workflow, pinagsasama-sama ng GUMA OS ang buong daloy sa isang bubong.">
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
        <p className="mt-6 t-small text-slate2 max-w-[70ch]">Binubuo muna ang bawat tool para tumayo nang mag-isa; ang mga koneksyon sa pagitan nila ay naka-plano at iyon ang pinopondohan ng seed round.</p>
      </Section>

      <Section eyebrow="Founder" title="Kilalanin ang founder.">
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

      <Section tone="tone" eyebrow="Paano kami nagtatrabaho" title="Ang values namin.">
        <ul className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VALUES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-slate2">{b}</p></li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Detalye ng kumpanya" title="Ang kumpanya.">
        <dl className="mt-10 grid sm:grid-cols-2 gap-4 max-w-4xl">
          {[
            ["Rehistradong pangalan", COMPANY.legalName],
            ["Rehistro", COMPANY.registration],
            ["Trading as", COMPANY.brand],
            ["Address", COMPANY.address],
            ["Pangkalahatang tanong", COMPANY.generalEmail],
            ["Tanong ng investor", COMPANY.investorEmail],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-tone p-5"><dt className="t-small text-slate2">{k}</dt><dd className="mt-1 font-semibold break-words">{v}</dd></div>
          ))}
        </dl>
      </Section>

      <InvestorCta title="Gusto mo bang malaman kung saan papunta ang GUMA?" />
    </PageShell>
  );
}
