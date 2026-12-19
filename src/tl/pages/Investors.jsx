import React from "react";
import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import { Stagger, Item } from "@/tl/components/home/Payong";
import { PageShell, Section, StageBadge, Placeholder, PrimaryLink, SecondaryLink } from "@/tl/components/site/Kit";
import EcosystemFlow from "@/tl/components/site/EcosystemFlow";
import InquiryForm from "@/tl/components/site/InquiryForm";
import MarketFunnel from "@/tl/components/site/MarketFunnel";
import { COMPANY, FOUNDER, PRODUCTS, CORE_TOOLS, ADDON_TOOLS, STATUS_TODAY, DTI_URL, productByKey } from "@/tl/lib/company";

/*
  The investor landing page, in the order an investor asks the questions: proposition, problem, solution,
  go-to-market, tools, model, why now, expansion, status, team, pre-seed round, risks, contact.
  GumaKart leads; the rest of GUMA OS is the expansion. Every number is cited public data, except the
  TAM/SAM/SOM revenue potential (labelled illustrative) and the pre-seed targets, which match the
  investor deck (1,000 merchants in 12 to 14 months; ₱1.8B a year in order value by year 3, base case).
  No traction, revenue, valuation, raise amount, instrument or terms are published: a public page must
  not read as an offer of securities. Those go to investors one to one.
*/

/* Latest published MSME counts per market. Definitions and years differ by country. */
const MARKETS = [
  { country: "Philippines", count: "1.1M", role: "Unang market. Beachhead sa Central Luzon.", source: "DTI / PSA, 2022", url: DTI_URL },
  { country: "Indonesia", count: "64M", role: "Pinakamalaking base ng micro seller sa rehiyon.", source: "Ministry of Cooperatives & SMEs, 2023", url: "https://databoks.katadata.co.id/en/energy/statistics/96a92a1d36ee7fe/data-check-gibran-claims-indonesia-has-64-million-msmes-is-it-true" },
  { country: "Thailand", count: "3.2M", role: "Makapal ang SME base, social selling at motorbike delivery.", source: "OSMEP, 2022", url: "https://statista.com/statistics/1337417/thailand-number-of-msmes" },
  { country: "Vietnam", count: "1M+", role: "Mabilis lumaking base ng mga bagong negosyo; formal firms lang, hindi binibilang ang household business.", source: "National Statistics Office via VietNamNet", url: "https://vietnamnet.vn/en/more-than-1-million-businesses-nationwide-in-operation-2482615.html" },
  { country: "Malaysia", count: "1.1M", role: "Pareho ang pattern ng retail at delivery.", source: "DOSM, 2023", url: "https://dosm.gov.my/portal-main/release-content/micro-small--medium-enterprises-msmes-performance-2023" },
  { country: "Singapore", count: "340K", role: "Regional hub para sa partners at capital.", source: "SingStat, 2023", url: "https://www.singstat.gov.sg/modules/infographics/singapore-enterprise-landscape" },
];

const NAV = [
  ["proposition", "Proposisyon"], ["market", "Problema"], ["why-now", "Bakit ngayon"], ["building", "Solusyon"], ["gtm", "Go-to-market"],
  ["products", "Mga tool"], ["connect", "Paano konektado"], ["different", "Pagkakaiba"], ["model", "Revenue model"],
  ["expansion", "Paglawak"], ["status", "Status"], ["team", "Team"], ["milestones", "Pre-seed round"], ["risks", "Mga risk"], ["contact", "Contact"],
];

/* The problem: the five tools a growing merchant stitches together every day. */
const PROBLEM_STEPS = [
  ["Chat", "Sinasagot nang manu-mano ang daan-daang tanong sa Messenger at Viber."],
  ["Payments", "Tinitignan isa-isa ang screenshot ng GCash, Maya at bank transfer."],
  ["Packaging", "Humahabol sa lokal na printer at supplier para sa box, sticker at label."],
  ["Delivery", "Pina-pin ang address at nagbo-book ng rider, isang delivery kada beses."],
  ["Bookkeeping", "Naglalagay sa spreadsheet nang gabing-gabi, walang real-time na tingin sa cash."],
];

/* The solution: one connected gateway, carried by the tools in the register. */
const PILLARS = [
  ["Magbenta kahit saan, isang stock count", "Social-selling checkout links at counter POS sa isang live na inventory.", ["gumakart", "veyron"]],
  ["Bayad na, walang tse-tsek", "QR Ph, e-wallet at down-payment matching, pati cash on delivery na naitutugma, sa licensed partners.", ["gumapay"]],
  ["Print at restock sa tamang oras", "Packaging, sticker at label na ini-order bilang print job, at supply na kasabay ng demand.", ["printair", "gumapulse"]],
  ["I-deliver, i-market at sundan", "Lokal riders na ini-book mula sa order, ads na gawa sa menu, at customers na sinasagot at pinababalik, may approval ng owner.", ["bayango", "aistudio", "gumachat"]],
];

/* Go-to-market: disciplined sequencing, land and expand. */
const PHASES = [
  ["1 · Land", "GumaKart", "Nagiging checkout link at order ang chat inquiry.", "Libreng entry, tapos paid plans", "live"],
  ["2 · Monetize", "GumaPay", "Wala nang tse-tsek ng screenshot: bawat bayad, naitutugma sa order nito.", "Paid plans: ang payment checks ang dahilan para mag-upgrade", "mvp"],
  ["3 · Fulfil", "BayanGo, tapos PrintAir", "Rider na ini-book mula sa order; packaging na nire-reorder bago maubos.", "Delivery at print margins", "live"],
  ["4 · Grow", "Veyron POS, GumaPulse, GumaAds, GumaChat", "Ang counter, supply, marketing at follow-ups sa isang system.", "Add-on plans at AI usage", "development"],
];

/* Use of funds, by share of the round. Same split as the investor deck (December 2026). */
const FUNDS = [
  [45, "Product at engineering", "Ang AI closer sa Messenger at Instagram, payment checks at courier booking, at ang core team."],
  [25, "Merchant acquisition at community", "Pilot sellers na ino-onboard nang personal, seller communities at ang referral programme sa Central Luzon."],
  [12, "Infrastructure at AI", "Hosting, AI usage at ang mga system na nagpapanatiling traceable ang bawat order."],
  [8, "Compliance at legal", "Payments compliance, data privacy at legal set-up ng kumpanya."],
  [10, "Reserve", "Pang-buffer sa hindi inaasahan."],
];

/* Pre-seed targets. Same as the investor deck (December 2026). Targets, not results. */
const TARGETS = [
  ["10", "pilot sellers na nagpapatakbo ng buong loop, chat hanggang delivered na order, sa unang tatlong buwan"],
  ["1,000", "active merchants sa loob ng 12 hanggang 14 na buwan, Central Luzon muna"],
  ["₱1.8B", "order value kada taon sa GumaKart pagdating ng year 3, base case"],
];

const WHY_NOW = [
  ["Nasa chat na ang pagbebenta", "Nag-o-order na sa Messenger ang maliliit na negosyo sa Pilipinas at tumatanggap ng e-wallet payments. Nandiyan na ang ugali; wala pa ang konektadong system."],
  ["Abot na ng QR Ph at AI ang presyo ng micro-business", "Ang nationwide QR Ph payments at abot-kayang AI, ginagawang posible ang end-to-end automation para sa sari-sari store o print shop, sa unang pagkakataon."],
  ["Kulang ang serbisyo sa Central Luzon", "Ang Pampanga, Bulacan, Nueva Ecija at Tarlac, malaking commercial corridor na pinakakaunti ang serbisyo ng national platforms. Dito nagsisimula ang GUMA."],
  ["Lean na base", "Ang pagtatayo mula Pampanga, mababa ang cost, kaya napupunta sa product at merchants ang seed capital, hindi sa overhead."],
];

const COMPARE = [
  { alt: "Marketplace (halimbawa Shopee, Lazada)", gives: "Traffic at payments", gap: "Platform ang may-ari ng customer relationship at siya ang nagtatakda ng fees. Walang tool para sa counter, print o lokal na delivery." },
  { alt: "Global SaaS (halimbawa Shopify, Square)", gives: "Malalakas na single tools", gap: "Naka-presyo at ginawa para sa mas malalaking negosyo, isang function kada isa, at kulang ang fit sa probinsya o sa Filipino." },
  { alt: "Philippine chat-order tools (halimbawa Page365, Take App)", gives: "Order capture at payment links sa loob ng chat", gap: "Tinitignan pa rin ang bayad sa screenshot o receipt upload, isa-isa." },
  { alt: "Single-purpose local apps (POS, delivery, print)", gives: "Isang trabaho, nagagawa nang maayos", gap: "Bawat isa, may sariling sign-up at data entry. Walang kumokonekta sa kanila." },
  { alt: "Sariling diskarte (chat, personal e-wallet, notebook)", gives: "Libre at pamilyar", gap: "Lahat, kailangang i-type ulit, walang na-track, at humihinto ang growth sa kung ano lang ang natatandaan ng owner." },
];

const EDGES = [
  ["Isang ecosystem, hindi isang tool", "Puwedeng magsimula kahit saan ang merchant at lumaki sa iba pa nang hindi nagsisimula ulit. Isang function lang ang binebenta ng mga kalaban."],
  ["Libreng pasukan", "Ginawa ang libreng GumaKart store para manatiling mababa ang cost ng pagkuha ng merchant. Susukatin ng pilot kung magkano talaga ito."],
  ["Gawa para sa negosyong probinsyano sa Pilipinas", "Filipino at Taglish na workflow, lokal na payment habits at delivery sa labas ng malalaking siyudad."],
  ["Founder na galing sa mundo ng customer", "Labindalawang taon sa pagpapatakbo ng print shop at pagbebenta online. Galing sa totoong problema ang mga produkto."],
];

const REVENUE = [
  ["Libreng pasukan", "Basic store, quotes.", "Acquisition. Dinadala ang merchant nang walang bayad.", "Planned"],
  ["Paid plans", "Automatic payment checks at courier booking muna; helper accounts at mas mataas na volume para sa mas busy na shop.", "Recurring revenue, naka-presyo ayon sa oras na natitipid at bayad na hindi nakakaligtaan.", "Proposed"],
  ["Online-payment fee", "Maliit na fee sa online-paid orders sa free plan lang; walang fee ang paid plans. Hindi kailanman sinisingil ang cash on delivery at direktang e-wallet payments.", "Kita na lumalaki kasabay ng sales, nang walang hiwa sa bawat order.", "Proposed"],
  ["Delivery at print margins", "Margin sa BayanGo deliveries at PrintAir print jobs na ini-book mula sa order.", "Ang upside case: kita sa bawat parcel, hindi lang sa bawat seller.", "Proposed"],
  ["Usage-based AI", "Credits para sa AI video ads, posts at automation na lampas sa allowance ng plan.", "High-margin na usage revenue.", "Proposed"],
  ["Services at partners", "Setup at onboarding; payment at remittance revenue sa licensed partners lang.", "Mas hands-on at partner revenue.", "Proposed"],
];

const EXPANSION = [
  ["Ngayon", "Central Luzon", "Patunayan ang isang kumpletong business loop kasama ang pilot merchants malapit sa base namin sa Porac, Pampanga."],
  ["Susunod", "Ang Pilipinas", "Ulitin ang loop sa ibang probinsya kapag malusog na ang unit economics."],
  ["Mamaya", "Ang iba pang bahagi ng Southeast Asia", "Software na hindi nangangailangan ng lokal na supply ang unang naglalakbay, at ang mga bagong tool ay sumasaksak sa parehong core. Ang expansion, sumusunod sa ebidensya, hindi sa ambisyon."],
];

const MILESTONES = [
  ["Buwan 1 hanggang 3: patunayan ang loop", "Sampung pilot seller sa Central Luzon na tumatanggap ng totoong order mula chat hanggang delivered, at iuulat namin ang orders na na-close, ang oras bago ang unang bayad na order at ang bahaging walang kinailangang manual fix."],
  ["Buwan 4 hanggang 9: buksan ang kita", "Magbubukas ang paid plan, magla-live ang AI closer sa Messenger at Instagram, at dadalhin ng referral programme ang GumaKart mula 150 hanggang 500 merchants."],
  ["Buwan 10 hanggang 12: 1,000 merchants", "Isang libong active merchants, may iniulat na paid-plan conversion, retention at kita kada merchant mula sa totoong cohorts."],
];

const RISKS = [
  ["Focus", "Marami ang walong tool para sa isang early team.", "Isang loop sa GumaKart ang pinopondohan ng round na ito: chat hanggang bayad at delivered na order. Susunod sa ebidensya ang ibang tool."],
  ["Revenue model", "Karamihan ng social sellers, cash on delivery o direktang e-wallet ang tinatanggap, na walang fee.", "Galing sa paid plans ang kita, hindi sa hiwa sa bawat order. Sinusubukan muna ang presyo sa pilot sellers bago buksan ang billing, at ibinebenta ang paid plan sa natitipid nito: payment checks at courier booking."],
  ["Regulation", "Regulated ang payments, stored value at remittance.", "Ia-offer lang ng GUMA ang mga ito sa licensed partners at hindi nagsasabi ng regulatory approval na wala naman siyang hawak."],
  ["Trust sa payments", "Nasa MVP stage ang GumaPay; puwedeng mag-atubili ang merchant na baguhin ang paraan ng pagtanggap ng bayad.", "Direkta pa ring nagbabayad ang merchant sa GCash at Maya; ang GumaPay, itinutugma lang ang bayad sa order, kaya walang bagong pinagkakatiwalaan ang pera."],
  ["Support load", "Kailangan ng hands-on onboarding ang provincial micro-businesses.", "Guided onboarding sa GumaKart, ang mga agent ng GumaChat para sa routine na tanong, at lokal na onboarding partners."],
  ["Data at consent", "Personal data ang customer messages at purchase history.", "Follow-ups lang sa customers na nag-opt in, may approval ng owner bago ipadala, at export at deletion bilang product features."],
  ["Kompetisyon", "Puwedeng gayahin ng malalaking platform ang isang feature.", "Kalabanin sa konektadong ecosystem at provincial reach, hindi sa isang feature."],
  ["Key person", "Malaki ang nakasalalay sa founder ngayon.", "Ang pre-seed funding, kumukuha ng unang dalawang tao at nagdodokumento ng processes."],
];

function Proposition() {
  return (
    <section id="proposition" className="bg-night text-white scroll-mt-40">
      <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-20 grid lg:grid-cols-12 gap-12 items-end">
        <Stagger className="lg:col-span-7">
          <Item as="p" className="font-spartan font-bold text-sun-2">GUMA ONE · PRE-SEED THESIS</Item>
          <Item as="h1" className="mt-4 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[20ch]">
            Gawing bayad at delivered na order ang bawat chat.
          </Item>
          <Item as="p" className="mt-6 t-lead text-haze max-w-[52ch]">
            Binibigyan ng GumaKart ang social sellers ng Pilipinas ng isang shop link na sumasagot sa buyer, tumitingin kung talagang dumating ang bayad at nagbo-book ng rider. Ito ang pintuan ng GUMA OS, ang platform ng Guma One para sa maliliit na negosyo, at ang loop na unang papatunayan ng round na ito, simula sa Central Luzon.
          </Item>
          <Item className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryLink href="#contact" onDark>Humingi ng investor brief</PrimaryLink>
            <SecondaryLink href={`mailto:${COMPANY.investorEmail}?subject=${encodeURIComponent("GUMA OS: 20-minute investor call")}`} onDark>O mag-book ng 20-minute call</SecondaryLink>
          </Item>
        </Stagger>
        <dl className="lg:col-span-5 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/10">
          {[
            ["Kategorya", COMPANY.category],
            ["Unang market", `Philippine MSMEs, ${COMPANY.beachhead} muna`],
            ["Lead product", "GumaKart, live sa kart.guma.one"],
            ["Stage", `Naghahanda para sa pre-seed round. ${PRODUCTS.length} GUMA OS tools: ${["live", "mvp", "development"].map((s) => [PRODUCTS.filter((p) => p.stage === s).length, s]).filter(([n]) => n).map(([n, s]) => `${n} ${s === "mvp" ? "sa MVP stage" : s === "live" ? "live" : "in development"}`).join(", ")}`],
          ].map(([k, v]) => (
            <div key={k} className="bg-night-2 p-5">
              <dt className="t-small text-haze">{k}</dt>
              <dd className="mt-1 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PageNav() {
  return (
    <nav aria-label="Sa page na ito" className="sticky top-[120px] z-30 bg-white shadow-[0_10px_24px_-18px_rgba(15,47,81,0.35)]">
      <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-3 py-1.5 t-small font-semibold text-slate2 hover:bg-tone hover:text-night">{label}</a>
        ))}
      </div>
    </nav>
  );
}

/* Ang seed thesis sa tatlong layer: ang libreng pasukan, ang shared layer, at ang kitang lumalaki sa ibabaw nito. */
const LAYERS = [
  ["Ang wedge", "GumaKart", "Libreng storefront at order ledger na nag-aayos ng gulo ng social selling at humahawak ng products, buyers at orders ng merchant mula sa unang araw."],
  ["Ang infrastructure", "GUMA OS", "Ang shared identity at data layer na pinagtatayuan ng bawat module, para iisang account at iisang record lang ang hawak ng merchant sa halip na pagdugtungin ang mga tool."],
  ["Ang expansion", "mga module sa loob ng GumaKart", "Paid plans para sa payment checks (GumaPay) at courier booking, tapos BayanGo delivery margins at ang AI closer (GumaChat), bawat isa bagong kita mula sa merchant na nakuha na. Kasama ang Veyron POS para sa mga shop na may counter din."],
];

export default function Investors() {
  return (
    <PageShell>
      <Proposition />
      <PageNav />

      <Section id="market" eyebrow="Ang problema at ang market" title="Sa chat nangyayari ang commerce. Nag-iisa ang bawat tool."
        lead="Sa Pilipinas at Southeast Asia, sa chat thread bumibili ang tao, hindi sa Western shopping cart. Araw-araw, pinagtatagpi-tagpi ng lumalaking merchant ang lima o higit pang tool na hindi konektado.">
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PROBLEM_STEPS.map(([t, b], i) => (
            <li key={t} className="rounded-[24px] bg-tone p-5">
              <span className="grid size-7 place-items-center rounded-full bg-night font-spartan font-bold text-[13px] text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-1.5 t-small text-slate2">{b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-[70ch]">
          <span className="font-semibold">Ang resulta:</span> oras ng paulit-ulit na admin, nawawalang order, error sa bayad at humihinto ang growth. Ang mga global platform gaya ng Shopify, naka-presyo at gawa para sa ibang market, at mahina ang fit sa chat-first selling, cash on delivery at QR Ph.
        </p>
        <h3 className="mt-14 font-spartan font-bold text-[1.375rem] text-night">Gaano kalaki ang market</h3>
        <div className="mt-4 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Micro, small at medium na negosyo kada market</caption>
            <thead className="bg-tone t-small text-slate2">
              <tr><th className="px-5 py-3 font-bold">Market</th><th className="px-5 py-3 font-bold">MSME</th><th className="px-5 py-3 font-bold">Kaugnayan</th><th className="px-5 py-3 font-bold">Pinagmulan</th></tr>
            </thead>
            <tbody>
              {MARKETS.map((m) => (
                <tr key={m.country} className="border-t border-tone-2">
                  <td className="px-5 py-3 font-semibold">{m.country}</td>
                  <td className="px-5 py-3 font-spartan font-bold">{m.count}</td>
                  <td className="px-5 py-3 text-slate2">{m.role}</td>
                  <td className="px-5 py-3"><a href={m.url} target="_blank" rel="noopener" className="t-small underline underline-offset-4">{m.source}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 t-small text-slate2 max-w-[70ch]">
          Mga bilang ng negosyo mula sa pinakabagong published figures ng bawat gobyerno; magkakaiba ang taon at depinisyon, at karamihan sa total ng Indonesia ay micro businesses. Sa lahat ng sampung bansa ng ASEAN, humigit-kumulang 70 milyong MSME ang bilang ng ASEAN Secretariat. Mga bilang ito, hindi revenue projections.
        </p>
        <MarketFunnel />
      </Section>

      <Section id="why-now" tone="tone" eyebrow="Bakit ngayon" title="Nandiyan na ang ugali. Wala pa ang system.">
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_NOW.map(([t, b]) => (
            <div key={t} className="rounded-[24px] bg-white p-6"><h3 className="t-lead font-semibold">{t}</h3><p className="mt-3 text-slate2">{b}</p></div>
          ))}
        </div>
      </Section>

      <Section id="building" eyebrow="Ang solusyon" title="Isang loop muna. Mas malaki ang kita sa parehong seller sa bawat module."
        lead="Tatlong layer. Ang owner ang nag-a-approve sa lahat ng mahalaga.">
        <dl className="mt-10 grid gap-x-8 gap-y-8 lg:grid-cols-3">
          {LAYERS.map(([layer, name, body]) => (
            <div key={layer} className="border-t-2 border-night pt-5">
              <dt className="t-lead font-semibold"><span className="text-sunink">{layer}:</span> {name}</dt>
              <dd className="mt-2 text-slate2">{body}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-14 grid md:grid-cols-2 gap-4">
          {PILLARS.map(([t, b, keys]) => (
            <li key={t} className="flex flex-col rounded-[24px] bg-tone p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
              <p className="mt-auto pt-4 flex flex-wrap gap-2">
                {keys.map((k) => productByKey[k] && (
                  <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 t-small font-semibold text-night">
                    <img src={productByKey[k].icon} alt="" className="size-5 object-contain" />{productByKey[k].name}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="products" tone="tone" eyebrow="Mga intelligent tool" title="Isang system na ginawa. Isang loop ang pipatunayan muna."
        lead="Pinatutunayan ng pre-seed round ang core loop: magbenta sa GumaKart, magpabayad sa GumaPay, mag-deliver sa BayanGo. Ang mga add-on tool, nagpapatuloy sa paglaki ng negosyo kapag gumagana na ang loop.">
        <div id="gtm" className="mt-12 scroll-mt-48">
          <h3 className="font-spartan font-bold text-[1.375rem] text-night">Go-to-market: land muna, tapos expand</h3>
          <p className="mt-2 text-slate2 max-w-[70ch]">Nangunguna ang GumaKart sa bawat merchant rollout bilang araw-araw na workspace. Inilalabas ang mga module sa loob ng GumaKart, simula sa Central Luzon at saka sa buong Pilipinas at Southeast Asia, para kumita pa ang bawat bagong kakayahan mula sa merchants na nasa platform na. Ang unang tatlong phase ang bumubuo ng core loop.</p>
        <div className="mt-4 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[760px] text-left">
            <thead className="t-small text-slate2 bg-tone">
              <tr><th className="px-5 py-3 font-bold">Phase</th><th className="px-5 py-3 font-bold">Mga tool</th><th className="px-5 py-3 font-bold">Benepisyo sa merchant</th><th className="px-5 py-3 font-bold">Revenue driver</th><th className="px-5 py-3 font-bold">Stage ngayon</th></tr>
            </thead>
            <tbody>
              {PHASES.map(([phase, tools, value, revenue, stage]) => (
                <tr key={phase} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-spartan font-bold text-sunink whitespace-nowrap">{phase}</td>
                  <td className="px-5 py-4 font-semibold">{tools}</td>
                  <td className="px-5 py-4">{value}</td>
                  <td className="px-5 py-4 text-slate2">{revenue}</td>
                  <td className="px-5 py-4"><StageBadge stage={stage} className="!text-[12px] !px-2 !py-0.5" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 t-small text-slate2">Ipinapakita ng stage ngayon ang lead tool ng bawat phase.</p>
        </div>

        {[["Ang core loop", CORE_TOOLS], ["Mga add-on tool", ADDON_TOOLS]].map(([heading, tools]) => (
          <div key={heading} className="mt-12 first:mt-12">
            <h3 className="font-spartan font-bold text-[1.375rem] text-night">{heading}</h3>
            <ul className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((p) => (
                <li key={p.key} className="flex flex-col rounded-[24px] bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                    <div className="flex min-w-0 items-center gap-4">
                      <img src={p.icon} alt="" className="w-12 h-12 shrink-0 rounded-xl" loading="lazy" />
                      <div className="min-w-0"><h4 className="t-lead font-semibold leading-tight">{p.name}</h4><p className="t-small text-sunink font-semibold">{p.function}</p></div>
                    </div>
                    <StageBadge stage={p.stage} />
                  </div>
                  <p className="mt-4 mb-5">{p.purpose}</p>
                  <p className="mt-auto border-t border-tone-2 pt-4 t-small text-slate2"><span className="font-bold text-night">Role nito sa GUMA OS.</span> {p.osRole}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-6"><SecondaryLink to="/apps">Customer, problema at role ng bawat tool</SecondaryLink></p>
      </Section>

      <Section id="connect" eyebrow="Paano konektado ang mga produkto" title="Pumasok kahit saan, lumaki sa iba pa.">
        <EcosystemFlow />
      </Section>

      <Section id="different" tone="tone" eyebrow="Pagkakaiba sa kompetisyon" title="Isang tool lang ang benta ng iba. Ang GUMA, kinokonekta ang buong negosyo.">
        <div className="mt-12 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <thead className="t-small text-slate2 bg-tone-2">
              <tr><th className="px-5 py-3 font-bold">Alternatibo</th><th className="px-5 py-3 font-bold">Ano ang alok</th><th className="px-5 py-3 font-bold">Ano ang kulang</th></tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.alt} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-semibold">{c.alt}</td><td className="px-5 py-4">{c.gives}</td><td className="px-5 py-4 text-slate2">{c.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {EDGES.map(([t, b]) => (
            <div key={t} className="rounded-[24px] bg-white p-6"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-slate2">{b}</p></div>
          ))}
        </div>
        <p className="mt-4 t-small text-slate2 max-w-[70ch]">Walang order ledger ang standalone chat tools, at ang global platforms tulad ng Shopify ay ginawa para sa web-first carts, hindi para sa Taglish na pagbebenta sa Messenger. Ang lamang ng GUMA ay ang paghawak sa GumaKart order record at ang pagkonekta rito ng GCash at Maya reconciliation (GumaPay) at local dispatch (BayanGo) sa iisang account. Kailangang kitain ang defensibility na iyon: lumalaki ang switching costs sa bawat order, at kapag mahigit isang module lang ang ginagamit ng merchant.</p>
      </Section>

      <Section id="model" eyebrow="Business at revenue model" title="Isang merchant, iba't ibang kita."
        lead="Land and expand ang model: libreng pasukan, tapos subscriptions at fees habang dumarami ang produktong ginagamit ng merchant. Nagpapalakas ang bawat revenue line dahil isang customer lang ang pinagsisilbihan. Proposed pa lahat at vina-validate pa sa pilots; wala pang naiuulat na revenue.">
        <div className="mt-12 overflow-x-auto rounded-[24px] ring-1 ring-tone-3">
          <table className="w-full min-w-[720px] text-left">
            <thead className="t-small text-slate2 bg-tone">
              <tr><th className="px-5 py-3 font-bold">Layer</th><th className="px-5 py-3 font-bold">Ano ang ibinebenta</th><th className="px-5 py-3 font-bold">Bakit mahalaga</th><th className="px-5 py-3 font-bold">Status</th></tr>
            </thead>
            <tbody>
              {REVENUE.map(([l, w, y, s]) => (
                <tr key={l} className="border-t border-tone-2 align-top">
                  <td className="px-5 py-4 font-semibold">{l}</td><td className="px-5 py-4">{w}</td><td className="px-5 py-4 text-slate2">{y}</td><td className="px-5 py-4 t-small font-semibold text-slate2">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[70ch]"><span className="font-semibold">Bakit mahalaga:</span> hindi gaya ng software na subscription lang, kumikita ang GUMA sa buong transaction. Habang dumarami ang benta ng merchant, lumalaki rin ang kita kada merchant, at ito ang basehan ng retention. Ang retention at lifetime value, iuulat mula sa pilot cohorts, hindi i-proproject dito.</p>
      </Section>

      <Section id="expansion" tone="tone" eyebrow="Unang market at paglawak" title="Central Luzon muna. Bawat hakbang ang nagbubukas ng susunod.">
        <ol className="mt-12 grid md:grid-cols-3 gap-4">
          {EXPANSION.map(([when, where, body]) => (
            <li key={where} className="rounded-[24px] bg-white p-6">
              <p className="font-spartan font-bold text-sunink">{when}</p>
              <h3 className="mt-2 t-lead font-semibold">{where}</h3>
              <p className="mt-2 text-slate2">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="status" eyebrow="Kasalukuyang status ng company at produkto" title="Ano ang meron ngayon, at ano ang wala.">
        <div className="mt-12 grid lg:grid-cols-2 gap-4">
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <h3 className="t-lead font-semibold">Gawa na ngayon</h3>
            <ul className="mt-5 space-y-3">{STATUS_TODAY.built.map((t) => <li key={t} className="flex gap-3"><Check size={20} className="shrink-0 mt-0.5 text-leaf" />{t}</li>)}</ul>
          </div>
          <div className="rounded-[24px] bg-tone p-6 sm:p-8">
            <h3 className="t-lead font-semibold">Wala pa</h3>
            <ul className="mt-5 space-y-3">{STATUS_TODAY.notYet.map((t) => <li key={t} className="flex gap-3"><Minus size={20} className="shrink-0 mt-0.5 text-slate2" />{t}</li>)}</ul>
          </div>
        </div>
        <p className="mt-4 t-small text-slate2">Mga stage: In market (ginagamit ng publiko at kumikita), Live · payments pending (pampublikong magagamit, kinukumpleto ang payments at registration), In pilot (may tinukoy na pilot group), In development, Planned. Walang produktong namarkahan na In market o In pilot hangga't hindi kumpirmado ang paggamit.</p>
      </Section>

      <Section id="team" tone="tone" eyebrow="Founder at team" title="Isang founder na nagpatakbo muna ng negosyo.">
        <div className="mt-12 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-8">
            <p>{FOUNDER.oneLiner} Galing ang GUMA sa mga problemang pinagdaanan niya: order na nawawala sa Messenger, bayad na hinahabol sa text, at rider na hindi naabot ang barangay.</p>
            <dl className="mt-6 space-y-3">
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Founder</dt><dd className="font-semibold">{FOUNDER.name.placeholder || FOUNDER.role.placeholder ? <Placeholder>{FOUNDER.name.value}, {FOUNDER.role.value}</Placeholder> : `${FOUNDER.name.value}, ${FOUNDER.role.value}`}</dd></div>
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Background</dt><dd>{FOUNDER.credentials.placeholder ? <Placeholder>{FOUNDER.credentials.value}</Placeholder> : FOUNDER.credentials.value}</dd></div>
              {!FOUNDER.linkedin.placeholder && (
                <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Profile</dt><dd><a href={FOUNDER.linkedin.value} target="_blank" rel="noopener" className="font-semibold underline decoration-sun underline-offset-4">LinkedIn<span className="sr-only"> (magbubukas sa bagong tab)</span></a></dd></div>
              )}
              <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="text-slate2">Company</dt><dd className="font-semibold">{COMPANY.legalName} · {COMPANY.registration}</dd></div>
            </dl>
          </div>
          <div className="lg:col-span-5 rounded-[24px] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <p className="t-lead font-semibold">Pinopondohan ng pre-seed round ang unang dalawang hire: senior engineer para sa AI closer at payments, at growth lead para sa pilot sellers at referrals.</p>
            <SecondaryLink to="/about">Basahin ang founder story</SecondaryLink>
          </div>
        </div>
      </Section>

      <Section id="milestones" eyebrow="Pre-seed round" title="Ang pre-seed round, at para saan ito."
        lead="Naghahanda ang Guma One ng pre-seed round para patunayan ang loop ng GumaKart kasama ang pilot sellers, buksan ang paid plan at umabot sa 1,000 active merchants sa loob ng 12 hanggang 14 na buwan, simula sa Central Luzon. Ang halaga, instrument at terms, ibinabahagi nang one to one sa qualified investors, hindi ipinapublish dito.">
        <ol className="mt-12 grid md:grid-cols-3 gap-4">
          {MILESTONES.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-tone p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-[24px] bg-tone p-6 sm:p-8">
          <p className="t-lead font-semibold">Saan napupunta ang pondo</p>
          <ul className="mt-5 space-y-4">
            {FUNDS.map(([pct, t, b]) => (
              <li key={t}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{t}</span>
                  <span className="font-spartan font-bold text-sunink tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-sunink" style={{ width: `${pct}%` }} /></div>
                <p className="mt-1.5 t-small text-slate2">{b}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 rounded-[24px] bg-night p-6 sm:p-8 text-white">
          <p className="t-lead font-semibold">Mga target ng pre-seed</p>
          <dl className="mt-5 grid gap-5 md:grid-cols-3">
            {TARGETS.map(([n, t]) => (
              <div key={t}>
                <dt className="font-spartan font-bold text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-none text-sun-2">{n}</dt>
                <dd className="mt-2 text-haze">{t}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 t-small text-haze">Mga target, hindi resulta: wala pang naiuulat na revenue.</p>
        </div>
      </Section>

      <Section id="risks" tone="tone" eyebrow="Mga risk at execution" title="Ang mga risk, at paano namin hahawakan ang mga ito.">
        <div className="mt-12 overflow-x-auto rounded-[24px] bg-white ring-1 ring-tone-3">
          <table className="w-full min-w-[640px] text-left">
            <thead className="t-small text-slate2 bg-tone-2">
              <tr><th className="px-5 py-3 font-bold">Risk</th><th className="px-5 py-3 font-bold">Ano ang puwedeng mali</th><th className="px-5 py-3 font-bold">Paano namin hahawakan</th></tr>
            </thead>
            <tbody>
              {RISKS.map(([r, w, m]) => (
                <tr key={r} className="border-t border-tone-2 align-top"><td className="px-5 py-4 font-semibold">{r}</td><td className="px-5 py-4">{w}</td><td className="px-5 py-4 text-slate2">{m}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <section id="contact" className="bg-night text-white scroll-mt-40">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="t-head">Maki-partner sa amin.</h2>
            <p className="mt-5 text-haze">Hinahanap namin ang mga angel investor, operator at early-stage fund na nakakaunawa sa payments, software at logistics ng emerging market. Sabihin kung sino ka at ano ang gusto mo; ang founder mismo ang sasagot.</p>
            <ul className="mt-8 space-y-3 text-haze">
              <li><span className="font-semibold text-white">Investor brief.</span> Maikling nakasulat na case: market, model, milestones at saan napupunta ang pondo.</li>
              <li><span className="font-semibold text-white">20-minute call.</span> Kasama ang founder.</li>
              <li><span className="font-semibold text-white">Data room, kapag hiniling.</span> Investment memo, financial model at product demo, ibinabahagi pagkatapos ng unang usapan sa ilalim ng confidentiality agreement.</li>
            </ul>
            <p className="mt-8 text-haze">Mas gusto mo email? <a href={`mailto:${COMPANY.investorEmail}`} className="font-semibold text-white underline decoration-sun underline-offset-4">{COMPANY.investorEmail}</a></p>
          </div>
          <div className="lg:col-span-7"><InquiryForm source="investors" /></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <p className="t-small text-haze/80 max-w-[70ch]">
            Ipinapaliwanag ng page na ito ang strategy at mga planong produkto. Hindi ito verified revenue, traction o financial forecast, at hindi ito offer na magbenta o solicitation na bumili ng securities. Hindi nag-aalok ng shares sa publiko ang Guma One. Ang anumang financing ay sumasailalim sa due diligence, definitive agreements at applicable Philippine law. <Link to="/privacy-policy" className="underline underline-offset-4">Privacy policy</Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
