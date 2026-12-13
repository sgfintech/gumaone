import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Wallet, Bike, ScanSearch, Check, Hammer } from "lucide-react";
import { Stagger, Item } from "./Payong";
import { AgentPanel, LedgerPanel, RoutePanel, DossierPanel } from "./Fragments";
import { MARQUEE_LOGOS } from "@/tl/lib/apps";

/*
  The investor "why": four parts built once and shared by every app.
  Pick a part to see its screen, what it does for merchants, why it matters to
  the business, and which apps use it. Below, a toggle shows what a new app has
  to build without the engine versus with it. Statuses mirror the copy:
  nothing here claims a part is live when it is not.
*/
const PILLARS = [
  {
    key: "brain", title: "GUMA ABIOS", tl: "the brain", Icon: BrainCircuit, Panel: AgentPanel,
    status: "In development",
    body: "AI that answers inquiries, prepares quotes and follows up. It works inside set permissions, and a person reviews anything important.",
    merchant: "Customers get answers at night and on weekends, without hiring more staff.",
    business: "Support and sales follow-up are built to scale with software, not headcount.",
    apps: ["gumakart", "printair", "kuyaeddie", "gumadial", "aistudio"],
  },
  {
    key: "pocket", title: "Shared identity and payments", tl: "the pocket", Icon: Wallet, Panel: LedgerPanel,
    status: "On the roadmap",
    body: "Simpler sign-in, payments and reconciliation across the apps that join. A single shared wallet is not live yet.",
    merchant: "One sign-in and one place to see what was paid, across every app they use.",
    business: "A customer of one app is already signed in to the next, so cross-selling costs less.",
    apps: ["gumakart", "kuyaeddie", "printair", "veyron", "bayango"],
  },
  {
    key: "legs", title: "BayanGo", tl: "the legs", Icon: Bike, Panel: RoutePanel,
    status: "In development",
    body: "Local delivery for merchants and marketplaces. Where it runs will depend on coverage and how many rider partners we have.",
    merchant: "Orders reach provincial towns that national couriers often skip.",
    business: "Delivery becomes a shared revenue line that every commerce app can sell.",
    apps: ["gumakart", "kuyaeddie", "rekta", "seafoodsgo", "farmmer", "gumalo"],
  },
  {
    key: "eyes", title: "Guma Intelligence", tl: "the eyes", Icon: ScanSearch, Panel: DossierPanel,
    status: "In planning",
    body: "Helps us find merchants who could use these apps, get them set up and suggest their next sale.",
    merchant: "Each business is pointed to the app that fits what it actually needs.",
    business: "Finding and onboarding merchants is planned to cost less as the data grows.",
    apps: ["gumaweb", "gumadial", "gumakart", "abios"],
  },
];

const BUILD = [
  ["App features", true],
  ["Sign-in and accounts", false],
  ["Payments and payouts", false],
  ["Delivery", false],
  ["AI support and follow-up", false],
  ["Finding merchants", false],
];

function Logos({ keys }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {keys.map((k) =>
        MARQUEE_LOGOS[k] ? (
          <li key={k} className="h-10 px-3 rounded-xl bg-white ring-1 ring-night/5 flex items-center">
            <img src={MARQUEE_LOGOS[k]} alt={k} loading="lazy" className="max-h-7 max-w-[104px] w-auto object-contain" />
          </li>
        ) : null
      )}
    </ul>
  );
}

/* Without the engine every block is built again; with it, only the app itself. */
function Compounding({ reduce }) {
  const [withEngine, setWith] = useState(true);
  return (
    <div className="mt-20 rounded-[28px] bg-white p-7 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-5">
        <h3 className="t-head max-w-[12ch]">Why it compounds.</h3>
        <p className="mt-5 max-w-[42ch]">
          A typical new app has to build all of this before it sells anything. The Guma One engine is designed to supply five of the six, so the next app only builds what makes it different. The shared parts are still being built.
        </p>
        <div role="radiogroup" aria-label="Compare building a new app" className="mt-8 inline-flex rounded-full bg-tone p-1">
          {[["Without Guma One", false], ["With Guma One", true]].map(([label, v]) => (
            <button
              key={label}
              role="radio"
              aria-checked={withEngine === v}
              onClick={() => setWith(v)}
              className={`rounded-full px-4 sm:px-5 py-2.5 t-small font-semibold transition-colors duration-300 ${withEngine === v ? "bg-night text-white" : "text-night hover:bg-tone-2"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-4 t-small text-slate2 max-w-[44ch]">An illustration of the model, not measured cost or time savings.</p>
      </div>

      <div className="lg:col-span-7">
      <p className="flex items-baseline gap-3 mb-4" aria-live="polite">
        <motion.span key={withEngine ? "w" : "wo"} initial={reduce ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`display t-head leading-none ${withEngine ? "text-sunink" : "text-night"}`}>
          {withEngine ? "1" : "6"} of 6
        </motion.span>
        <span className="font-semibold text-slate2">{withEngine ? "parts to build. The engine covers the rest." : "parts to build before the first sale."}</span>
      </p>
      <ul className="grid gap-2.5">
        {BUILD.map(([label, own], i) => {
          const build = own || !withEngine;
          return (
            <motion.li
              key={label}
              layout={!reduce}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : i * 0.04 }}
              className={`flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-colors duration-500 ${
                build ? (own ? "bg-night text-white" : "bg-tone-2 text-night") : "bg-leaf-soft text-night"
              }`}
            >
              <span className="font-semibold">{label}</span>
              <span className={`inline-flex items-center gap-1.5 t-small font-semibold whitespace-nowrap ${build ? (own ? "text-sun-2" : "text-slate2") : "text-leaf"}`}>
                {build ? <Hammer size={15} /> : <Check size={15} />}
                {build ? (own ? "Built for this app" : "Build from scratch") : "Shared from the engine"}
              </span>
            </motion.li>
          );
        })}
      </ul>
      </div>
    </div>
  );
}

export default function Engine() {
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => !document.hidden && setOpen((v) => (v + 1) % PILLARS.length), 7000);
    return () => clearInterval(t);
  }, [auto, reduce]);

  const pick = (i) => { setOpen(i); setAuto(false); };
  const p = PILLARS[open];

  return (
    <section id="inside" className="bg-tone text-night scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <Stagger className="lg:grid lg:grid-cols-12 lg:gap-10 items-end">
          <Item as="h2" className="lg:col-span-7 t-head max-w-[15ch]">Build it once. Every app gets it.</Item>
          <Item as="p" className="lg:col-span-5 mt-6 lg:mt-0 max-w-[46ch]">
            Four parts sit under every Guma One app. They are the reason each new app is designed to cost less to launch than the last, and the reason one customer can use many apps.
          </Item>
        </Stagger>

        {/* the four parts as tabs */}
        <div role="tablist" aria-label="Parts of the Guma One engine" className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {PILLARS.map((x, i) => {
            const on = open === i;
            return (
              <button
                key={x.key}
                role="tab"
                id={`engine-tab-${x.key}`}
                aria-selected={on}
                aria-controls="engine-panel"
                onClick={() => pick(i)}
                className={`group relative overflow-hidden text-left rounded-2xl p-5 transition-[background-color,transform,box-shadow] duration-300 ${
                  on ? "bg-night text-white shadow-[0_18px_40px_-18px_rgba(15,47,81,.6)]" : "bg-white hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(15,47,81,.35)]"
                }`}
              >
                <span className={`flex items-center justify-between`}>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${on ? "bg-sun text-night" : "bg-tone text-sunink group-hover:bg-leaf-soft"}`}>
                    <x.Icon size={20} />
                  </span>
                  <span className={`hidden sm:inline text-[12px] font-semibold rounded-full px-2.5 py-1 ${on ? "bg-white/10 text-sun-2" : "bg-tone text-slate2"}`}>{x.status}</span>
                </span>
                <span className="mt-4 block font-semibold leading-snug">{x.title}</span>
                <span className={`block t-small font-semibold ${on ? "text-sun-2" : "text-sunink"}`}>{x.tl}</span>
                <span className={`sm:hidden mt-2 block text-[12px] font-semibold ${on ? "text-haze" : "text-slate2"}`}>{x.status}</span>
                {on && auto && !reduce && (
                  <motion.span key={`bar-${open}`} className="absolute left-0 bottom-0 h-1 bg-sun origin-left w-full" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 7, ease: "linear" }} />
                )}
              </button>
            );
          })}
        </div>

        {/* the chosen part, in detail */}
        <div id="engine-panel" role="tabpanel" aria-labelledby={`engine-tab-${p.key}`} className="mt-6 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-[28px] bg-white p-7 sm:p-9 flex flex-col">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.key}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full"
              >
                <h3 className="t-lead">{p.title} <span className="text-sunink">· {p.tl}</span></h3>
                <p className="mt-3">{p.body}</p>
                <dl className="mt-8 space-y-5">
                  <div className="border-l-[3px] border-sun pl-4">
                    <dt className="t-small font-semibold text-slate2">For merchants</dt>
                    <dd className="mt-1 font-semibold">{p.merchant}</dd>
                  </div>
                  <div className="border-l-[3px] border-mango pl-4">
                    <dt className="t-small font-semibold text-slate2">Why it matters to the business</dt>
                    <dd className="mt-1 font-semibold">{p.business}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-8">
                  <p className="t-small font-semibold text-slate2 mb-3">Used by</p>
                  <Logos keys={p.apps} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 relative rounded-[28px] bg-night p-6 sm:p-10 min-h-[460px] flex items-center justify-center overflow-hidden">
            <span className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-sun g1-spin" style={{ animationDuration: "40s" }} aria-hidden="true">
              <span className="absolute bottom-6 left-6 w-6 h-6 rounded-full bg-mango" />
            </span>
            <span className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full border-[18px] border-white/5" aria-hidden="true" />
            <div className="relative w-full grid">
              {PILLARS.map(({ Panel: P, key }, i) => (
                <motion.div
                  key={key}
                  aria-hidden={i !== open}
                  initial={false}
                  animate={i === open ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", visibility: "visible" } : { opacity: 0, y: 16, scale: 0.98, filter: "blur(6px)", transitionEnd: { visibility: "hidden" } }}
                  transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`[grid-area:1/1] flex justify-center items-center ${i === open ? "relative z-10" : "pointer-events-none z-0"}`}
                >
                  <P />
                </motion.div>
              ))}
            </div>
            <p className="absolute left-6 sm:left-10 bottom-5 t-small text-haze">Sample screen with illustrative data</p>
          </div>
        </div>

        <Compounding reduce={reduce} />
      </div>
    </section>
  );
}
