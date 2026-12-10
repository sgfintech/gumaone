import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BellRing, Pause, Play, RotateCcw } from "lucide-react";
import { PRODUCTS } from "@/lib/company";

/*
  "Liza's day": an autoplaying story that follows a small shop owner's day and business cycle
  through GUMA OS: check the business, promote, sell, get paid, deliver right away, restock
  supplies when they run low, learn what worked, and go again. Products are made and packed
  before they sell; PrintAir supplies printed cups, labels and boxes in bulk, never per order.
  It plays by itself while on screen (see useAutoplay); the rail and dots let visitors jump.

  Desktop: a stage whose whole field changes colour with each step. The phone starts
  in chat chaos (bubbles wobble, notifications pop, the unread count climbs), then the shop's
  "today" card stamps a row as each app does its job. A route draws itself for the rider. A playful
  "owner's headache" meter drains as the work is handled, and a rail on the right fills with
  the cycle. The story ends on the business model: one shop, six apps, six revenue lines.
  Phones: the same steps as coloured cards. Reduced motion: fades only, no travel or loops.
  It is an illustration of how GUMA OS is designed to work, and says so under the stage.
*/
const EASE = [0.23, 1, 0.32, 1];
const POP = { type: "spring", stiffness: 420, damping: 22 };

const STEPS = [
  { key: "chaos", label: "Today", bg: "#FCE4DF", title: "This is a normal day.", body: "Orders arrive by chat, payments by screenshot, riders by text. Cups and labels run out without warning. Liza keeps the rest in her head.", headache: 100 },
  { key: "morning", label: "Morning", bg: "#E4EEF8", app: "GumaPulse", icon: "/logos/icon-gumapulse.svg", title: "Start the day knowing.", body: "Before the shop opens, GumaPulse shows yesterday's sales, today's orders and what is running low.", row: ["Today", "3 orders waiting · cups low"], pill: "Opening", headache: 85 },
  { key: "gumaads", label: "Promote", bg: "#FFF0D4", app: "GumaAds", icon: "/logos/icon-gumaads.svg", title: "One prompt, a payday ad.", body: "“Buy 2, payday weekend” becomes a short video for Facebook and TikTok, made from the menu already in Guma Kart.", row: ["Ad", "Payday promo posted"], pill: "Promo live", headache: 72 },
  { key: "gumakart", label: "Ordered", bg: "#DDF0EC", app: "Guma Kart", icon: "/logos/icon-gumakart.png", title: "Ana orders from the ad.", body: "Guma Kart turns her chat into an order: what, how many and where.", row: ["Order", "2 milk tea, large"], pill: "New order", headache: 58 },
  { key: "gumapay", label: "Paid", bg: "#E1ECFB", app: "GumaPay", icon: "/logos/icon-gumapay.svg", title: "Paid, and matched.", body: "GumaPay links the GCash payment to the order. Nobody scrolls back for the screenshot.", row: ["Paid", "₱240 by GCash"], pill: "Paid", headache: 45 },
  { key: "bayango", label: "Delivered", bg: "#E6F2D6", app: "BayanGo", icon: "/logos/icon-bayango.png", title: "Out the door right away.", body: "The milk tea is already made and sealed. Once it is paid, BayanGo books a local rider, and Ana can watch it come down the road.", row: ["Delivery", "Rider booked · Porac"], pill: "On the way", headache: 32 },
  { key: "printair", label: "Restock", bg: "#FBE3EE", app: "PrintAir", icon: "/logos/icon-printair.png", title: "Running low? Reorder.", body: "Printed cups, labels and boxes are bought in bulk, not per order. When they run low, Liza reorders on PrintAir before the weekend rush.", row: ["Supplies", "500 printed cups ordered"], pill: "Restocking", headache: 20 },
  { key: "learn", label: "Learn", bg: "#D9F1EE", app: "GumaPulse", icon: "/logos/icon-gumapulse.svg", title: "See what worked. Go again.", body: "GumaPulse shows the payday ad brought in 38 orders and that Ana reorders on Fridays. Liza knows when to restock and when to advertise next.", row: ["Insight", "Payday ad, 38 orders"], pill: "Week review", headache: 8 },
  { key: "payoff", label: "Revenue", bg: "#0F2F51", title: "One shop. Six revenue lines.", body: "Every turn of the cycle earns for GUMA OS, and every new app adds another line.", headache: 0 },
];
const APP_STEPS = STEPS.filter((s) => s.app);
const DELIVERY = STEPS.findIndex((s) => s.key === "bayango");
/* The finale: one tile per app, in the order the money comes in over a cycle. */
const REVENUE = [
  ["gumakart", "Store plan"], ["gumapay", "Payment fee"], ["bayango", "Delivery fee"],
  ["printair", "Supply orders"], ["gumaads", "Ads plan"], ["learn", "Insights plan"],
].map(([key, label]) => ({ ...STEPS.find((s) => s.key === key), label }));
/* The phone card shows the latest rows only (fewer while the rider's route is drawn), so it never runs off the screen. */
const CARD_ROWS = 4;
const CARD_ROWS_WITH_ROUTE = 3;

const CHATS = [
  { who: "Ana", text: "Ate, 2 milk tea po, large", x: "5%", y: "16%", r: -4 },
  { who: "You", text: "Sige po! ₱240 po lahat", x: "28%", y: "27%", r: 3, me: true },
  { who: "Ana", text: "Paid na po", shot: true, x: "3%", y: "38%", r: -2 },
  { who: "Ana", text: "Pa-deliver sa Porac?", x: "25%", y: "56%", r: 4 },
  { who: "Rider", text: "Boss, saan po pick-up?", x: "6%", y: "68%", r: -5 },
  { who: "Supplier", text: "Ubos na po yung printed cups", x: "27%", y: "80%", r: 2 },
];
const PINGS = ["GCash: You received ₱240.00", "Supplier: Out of printed cups", "Rider: Nasaan na po?", "Ana: Hello po?"];

function Bubble({ c }) {
  return (
    <div className={`rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug max-w-full ${c.me ? "ml-auto bg-sunink text-white" : "bg-white text-night"}`}>
      <span className={`block text-[12px] font-bold ${c.me ? "text-white/80" : "text-slate2"}`}>{c.who}</span>
      {c.text}
      {c.shot && (
        <span className="mt-2 block rounded-lg bg-[#0B6CFF] px-3 py-2 text-white">
          <span className="block text-[11px] opacity-80">GCash · Sent</span>
          <span className="font-spartan font-bold text-[18px]">₱240.00</span>
        </span>
      )}
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 text-[12px] font-bold text-night">
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-night" />
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[5, 7, 9, 11].map((h) => <span key={h} className="w-[3px] rounded-sm bg-current" style={{ height: h }} />)}
      </span>
    </div>
  );
}

/* A counter that loops while `active` (the unread badge, the notification in view). */
function useTicker(active, reduce, every, max) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active || reduce) { setN(max); return undefined; }
    setN(0);
    const id = setInterval(() => setN((v) => (v + 1) % (max + 1)), every);
    return () => clearInterval(id);
  }, [active, reduce, every, max]);
  return n;
}

/* Shown on the delivery step only: the rider sets off from the shop and arrives at Ana's. */
function Route({ reduce }) {
  const d = "M18 52 C 70 52, 70 14, 130 18 S 200 50, 262 26";
  return (
    <div className="relative mt-3 overflow-hidden rounded-2xl bg-[#E6EFF5]">
      <svg viewBox="0 0 280 70" className="block w-full" aria-hidden="true">
        <path d={d} fill="none" stroke="#C9DAE6" strokeWidth="8" strokeLinecap="round" />
        <motion.path d={d} fill="none" stroke="#016F65" strokeWidth="4" strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 2.2, delay: reduce ? 0 : 0.5, ease: [0.77, 0, 0.175, 1] }} />
        <rect x="6" y="42" width="22" height="20" rx="4" fill="#0F2F51" />
        <path d="M250 22 l12 -10 l12 10 v14 h-24z" fill="#8DC63F" />
      </svg>
      <motion.span
        className="absolute left-0 top-0"
        style={{ offsetPath: `path("${d}")`, offsetRotate: "0deg" }}
        initial={{ offsetDistance: reduce ? "100%" : "0%" }}
        animate={{ offsetDistance: "100%" }}
        transition={{ duration: reduce ? 0 : 2.2, delay: reduce ? 0 : 0.5, ease: [0.77, 0, 0.175, 1] }}
      >
        <span className="block -translate-x-1/2 -translate-y-[85%]"><Scooter /></span>
      </motion.span>
      <span className="absolute bottom-1.5 left-2 text-[11px] font-bold text-white">Shop</span>
      <span className="absolute bottom-1.5 right-2 text-[11px] font-bold text-night">Ana, Porac</span>
    </div>
  );
}

function Scooter() {
  return (
    <svg width="34" height="24" viewBox="0 0 38 26" aria-hidden="true">
      <circle cx="8" cy="20" r="5" fill="#0F2F51" />
      <circle cx="30" cy="20" r="5" fill="#0F2F51" />
      <path d="M8 20 L14 11 H24 L30 20" fill="none" stroke="#016F65" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="17" y="3" width="11" height="9" rx="2" fill="#8DC63F" />
      <path d="M24 11 L27 6 H31" fill="none" stroke="#0F2F51" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* The phone: chaos first, then the shop's "today" card stamping a row per job. `stage` is the step index. */
function Phone({ stage, reduce }) {
  const chaos = stage === 0;
  const done = APP_STEPS.filter((_, i) => stage >= i + 1);
  const rows = done.slice(-(stage === DELIVERY ? CARD_ROWS_WITH_ROUTE : CARD_ROWS));
  const pill = done.at(-1)?.pill ?? "Opening";
  const unread = useTicker(chaos, reduce, 600, 9);
  const ping = useTicker(chaos, reduce, 1400, PINGS.length - 1);
  return (
    <div role="img" aria-label="Illustration: a milk tea shop's day moving from scattered chats into one GUMA OS view" className="relative mx-auto aspect-[9/18.5] h-full max-h-[620px] rounded-[48px] bg-night p-3">
      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-[#EEF4F8]">
        <StatusBar />
        <motion.div className="flex items-center justify-between px-5 pt-3" animate={{ opacity: chaos ? 1 : 0 }} transition={{ duration: 0.3 }}>
          <span className="font-spartan font-bold text-[20px] text-night">Chats</span>
          <span className="grid min-w-7 place-items-center rounded-full bg-[#E5484D] px-2 py-0.5 text-[13px] font-bold text-white tabular-nums">{reduce ? 9 : Math.max(3, unread)}</span>
        </motion.div>
        <AnimatePresence mode="popLayout">
          {chaos && (
            <motion.div
              key={ping}
              className="absolute inset-x-3 top-[11%] z-10 flex items-center gap-2 rounded-2xl bg-night px-3 py-2.5 text-[13px] font-semibold text-white"
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-18px) scale(0.96)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              exit={{ opacity: 0, transform: reduce ? "none" : "translateY(-10px)" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <BellRing size={16} className="shrink-0 text-sun-2" aria-hidden="true" />{PINGS[ping]}
            </motion.div>
          )}
        </AnimatePresence>
        {CHATS.map((c, i) => (
          <motion.div
            key={i}
            className="absolute w-[74%]"
            style={{ left: c.x, top: c.y }}
            initial={false}
            animate={chaos
              ? (reduce ? { opacity: 1, rotate: c.r } : { opacity: 1, x: 0, y: 0, scale: 1, rotate: [c.r, c.r + 2.5, c.r - 2, c.r] })
              : { opacity: 0, x: reduce ? 0 : (i % 2 ? -50 : 50), y: reduce ? 0 : 140 - i * 34, scale: 0.8, rotate: 0 }}
            transition={chaos && !reduce
              ? { rotate: { duration: 1.6 + i * 0.2, repeat: Infinity, ease: "easeInOut" }, default: { duration: 0.45, ease: EASE, delay: i * 0.05 } }
              : { duration: 0.45, ease: EASE }}
          >
            <Bubble c={c} />
          </motion.div>
        ))}
        <AnimatePresence>
          {!chaos && (
            <motion.div
              key="card"
              className="absolute inset-x-3 top-12 rounded-[28px] bg-white p-4"
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(30px) scale(0.94)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-sun-2 font-spartan font-bold text-night">L</span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-spartan font-bold text-[16px]">Liza's Milk Tea</p>
                  <motion.span key={pill} initial={reduce ? false : { scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={POP}
                    className="mt-1 inline-block origin-left whitespace-nowrap rounded-full bg-leaf-soft px-2 py-0.5 text-[11px] font-bold text-leaf">
                    {pill}
                  </motion.span>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                <AnimatePresence initial={false} mode="popLayout">
                  {rows.map((s) => (
                    <motion.li
                      key={s.key}
                      layout={!reduce}
                      className="flex items-center gap-3 rounded-2xl bg-tone px-3 py-2.5"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={reduce ? { duration: 0.2 } : POP}
                    >
                      <motion.img src={s.icon} alt="" width={30} height={30} className="size-[30px] shrink-0 object-contain"
                        initial={reduce ? false : { rotate: -25, scale: 1.6 }} animate={{ rotate: 0, scale: 1 }} transition={POP} />
                      <span className="min-w-0 leading-tight">
                        <span className="block text-[12px] font-bold text-slate2">{s.row[0]} · {s.app}</span>
                        <span className="block text-[14px] font-semibold text-night">{s.row[1]}</span>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {stage === DELIVERY && <Route reduce={reduce} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* A playful meter: the owner's headache drains as each job is handled. */
function Headache({ value }) {
  return (
    <div className="max-w-[360px]">
      <div className="flex items-center justify-between text-[14px] font-semibold text-night">
        <span>Owner's headache</span>
        <span className="tabular-nums">{value >= 100 ? "maximum" : `${value}%`}</span>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
        <motion.div className="h-full w-full origin-left rounded-full"
          initial={false}
          animate={{ scaleX: value / 100, backgroundColor: value > 60 ? "#E5484D" : value > 25 ? "#F2A93B" : "#6EAE1E" }}
          transition={{ duration: 0.6, ease: EASE }} />
      </div>
    </div>
  );
}

/* The investor finale: coins stack into six labelled revenue lanes. */
function Finale({ reduce }) {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6 sm:gap-3" aria-label="Six revenue lines from one shop">
        {REVENUE.map((s, i) => (
          <div key={s.key} className="flex flex-col items-center text-center">
            <div className="flex h-20 sm:h-24 w-full flex-col-reverse items-center gap-1 overflow-hidden rounded-2xl bg-white/10 p-2">
              {[0, 1, 2].map((k) => (
                <motion.span key={k} className="block h-4 w-[80%] max-w-12 rounded-full bg-sun-2"
                  initial={reduce ? false : { y: -130, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18, delay: 0.15 + i * 0.12 + k * 0.18 }} />
              ))}
            </div>
            <img src={s.icon} alt="" width={30} height={30} className="mt-3 size-[30px] rounded-full bg-white object-contain p-0.5" />
            <span className="mt-1.5 text-[13px] font-bold leading-tight text-white">{s.label}</span>
            <span className="text-[12px] text-haze">{s.app}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link to="/investors" className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-[transform,background-color] duration-200 hover:bg-white active:scale-[0.97]">
          See the investor case <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        <a href="https://kart.guma.one" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-sun decoration-2 underline-offset-[6px]">
          Try Guma Kart, it is live <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

/* The step rail. Every step is a button, so the story can be jumped to any point. */
function Rail({ stage, onPick, dark }) {
  return (
    <div className="relative h-[64%] max-h-[430px]">
      <span className={`absolute left-[7px] top-0 h-full w-0.5 rounded ${dark ? "bg-white/20" : "bg-white"}`} />
      <motion.span className="absolute left-[7px] top-0 h-full w-0.5 origin-top rounded bg-sunink" initial={false} animate={{ scaleY: stage / (STEPS.length - 1) }} transition={{ duration: 0.5, ease: EASE }} />
      <ol className="relative flex h-full flex-col justify-between">
        {STEPS.map((s, i) => (
          <li key={s.key}>
            <button type="button" onClick={() => onPick(i)} aria-current={i === stage ? "step" : undefined} className="group flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sunink">
              <span className={`size-4 shrink-0 rounded-full transition-[background-color,transform] duration-300 group-hover:scale-125 ${i <= stage ? "bg-sunink" : dark ? "bg-night-2" : "bg-white"}`} />
              <span className={`whitespace-nowrap text-[13px] font-semibold transition-colors duration-300 ${i === stage ? (dark ? "text-white" : "text-night") : dark ? "text-haze group-hover:text-white" : "text-slate2 group-hover:text-night"}`}>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      {/* the story is a cycle: after the revenue step the owner's day starts again */}
      <button type="button" onClick={() => onPick(1)} className={`absolute -bottom-8 left-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full text-[12px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sunink ${dark ? "text-haze hover:text-white" : "text-slate2 hover:text-night"}`}>
        <RotateCcw size={14} aria-hidden="true" />And again
      </button>
    </div>
  );
}

/* How long each step stays before the story moves on (ms). The opening chaos and the revenue finale get longer. */
const HOLD = { chaos: 5200, payoff: 9000 };
const holdFor = (key) => HOLD[key] ?? 4400;

/*
  Autoplay: the story plays by itself while it is on screen, and pauses when it scrolls away,
  while the visitor hovers or tabs into it, or when they press pause. Reduced motion: no autoplay;
  the visitor steps through it. Any manual pick restarts that step's timer.
*/
function useAutoplay(ref, reduce) {
  const [stage, setStage] = useState(0);
  const [held, setHeld] = useState(false); // hover or keyboard focus inside
  const [paused, setPaused] = useState(false); // the pause button
  const inView = useInView(ref, { amount: 0.35 });
  const playing = !reduce && inView && !held && !paused;
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => setStage((s) => (s + 1) % STEPS.length), holdFor(STEPS[stage].key));
    return () => clearTimeout(id);
  }, [stage, playing]);
  // start from the top each time the story comes back on screen
  const wasInView = useRef(false);
  useEffect(() => {
    if (inView && !wasInView.current) setStage(0);
    wasInView.current = inView;
  }, [inView]);
  const holdProps = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); },
  };
  return { stage, setStage, playing, paused, setPaused, holdProps };
}

/* The thin bar that fills while a step is showing, so visitors can see the story is moving. */
function StepTimer({ stage, playing, dark }) {
  return (
    <div className={`h-1 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-white/70"}`} aria-hidden="true">
      {playing && (
        <motion.div key={stage} className="h-full origin-left rounded-full bg-sunink" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: holdFor(STEPS[stage].key) / 1000, ease: "linear" }} />
      )}
    </div>
  );
}

function PlayPause({ paused, setPaused, reduce, dark }) {
  if (reduce) return null;
  const Icon = paused ? Play : Pause;
  return (
    <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the shop story" : "Pause the shop story"}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${dark ? "bg-white/15 text-white hover:bg-white/25" : "bg-white text-night hover:bg-night hover:text-white"}`}>
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}

/* The small print: built from the product register, so it always matches the stages shown elsewhere. */
function listNames(names) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

export default function OrderStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { stage, setStage, playing, paused, setPaused, holdProps } = useAutoplay(ref, reduce);
  const step = STEPS[stage];
  const dark = step.key === "payoff";
  const live = PRODUCTS.filter((p) => p.stage === "live").map((p) => p.name);
  const mvp = PRODUCTS.filter((p) => p.stage === "mvp").map((p) => p.name);

  return (
    <div ref={ref} {...holdProps}>
      {/* Desktop: a stage that plays the order through by itself */}
      <div className="relative mt-12 hidden lg:block">
        <motion.div
          className="relative grid h-[680px] grid-cols-12 items-center gap-8 overflow-hidden rounded-[36px] px-10 pt-6 pb-20"
          initial={false}
          animate={{ backgroundColor: step.bg }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="col-span-5 flex h-[88%] items-center justify-center">
            <Phone stage={stage} reduce={reduce} />
          </div>
          <div className={`col-span-6 ${dark ? "text-white" : "text-night"}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step.key}
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(18px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-12px)" }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                {step.app && (
                  <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-spartan font-bold text-night">
                    <img src={step.icon} alt="" width={22} height={22} className="size-[22px] object-contain" />{step.app}
                  </p>
                )}
                <h3 className="mt-4 font-spartan font-bold tracking-[-0.025em] leading-[1.02] text-[clamp(2.5rem,1.2rem+2.8vw,4.25rem)] max-w-[15ch]">{step.title}</h3>
                <p className={`mt-5 t-lead max-w-[42ch] ${dark ? "text-haze" : "text-night/80"}`}>{step.body}</p>
                {dark && <Finale reduce={reduce} />}
                {step.key === "chaos" && <p className="mt-6 font-semibold">Watch GUMA OS sort it out.</p>}
              </motion.div>
            </AnimatePresence>
            {!dark && <div className="mt-10"><Headache value={step.headache} /></div>}
          </div>
          <div className="col-span-1 flex h-full items-center">
            <Rail stage={stage} onPick={setStage} dark={dark} />
          </div>
          {/* controls along the bottom edge of the stage */}
          <div className="absolute inset-x-10 bottom-6 flex items-center gap-4">
            <PlayPause paused={paused} setPaused={setPaused} reduce={reduce} dark={dark} />
            <div className="flex-1"><StepTimer stage={stage} playing={playing} dark={dark} /></div>
            <span className={`t-small tabular-nums ${dark ? "text-haze" : "text-night/70"}`}>{stage + 1} / {STEPS.length}</span>
          </div>
        </motion.div>
      </div>

      {/* Phones and tablets: the same story, one card at a time, playing by itself */}
      <div className="mt-10 lg:hidden">
        <motion.div
          // fixed to the tallest step (the revenue finale) so the page below never jumps as the story plays
          className={`relative min-h-[800px] sm:min-h-[680px] overflow-hidden rounded-[28px] p-6 pb-24 ${dark ? "text-white" : "text-night"}`}
          initial={false}
          animate={{ backgroundColor: step.bg }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step.key}
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateX(24px)" }}
              animate={{ opacity: 1, transform: "translateX(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateX(-24px)" }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {step.key === "chaos" && (
                <div className="mb-5 space-y-2" aria-hidden="true">
                  {CHATS.slice(0, 4).map((c, j) => (
                    <motion.div key={j} style={{ rotate: c.r / 2 }} animate={reduce ? undefined : { rotate: [c.r / 2, c.r / 2 + 2, c.r / 2] }} transition={{ duration: 1.8 + j * 0.2, repeat: Infinity, ease: "easeInOut" }}>
                      <Bubble c={c} />
                    </motion.div>
                  ))}
                </div>
              )}
              {step.app && (
                <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-spartan font-bold text-night">
                  <img src={step.icon} alt="" width={22} height={22} className="size-[22px] object-contain" />{step.app}
                </p>
              )}
              <h3 className="mt-3 font-spartan font-bold text-[1.85rem] leading-tight">{step.title}</h3>
              <p className={`mt-2 ${dark ? "text-haze" : "text-night/80"}`}>{step.body}</p>
              {step.row && (
                <p className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-[14px] font-semibold text-night">{step.row[0]}: {step.row[1]}</p>
              )}
              {!dark && <div className="mt-5"><Headache value={step.headache} /></div>}
              {dark && <Finale reduce={reduce} />}
            </motion.div>
          </AnimatePresence>
          {/* step dots, timer and pause */}
          <div className="absolute inset-x-6 bottom-5 space-y-3">
            <StepTimer stage={stage} playing={playing} dark={dark} />
            <div className="flex items-center justify-between gap-3">
              <ol className="flex items-center gap-1.5">
                {STEPS.map((s, i) => (
                  <li key={s.key}>
                    <button type="button" onClick={() => setStage(i)} aria-label={`Step ${i + 1}: ${s.label}`} aria-current={i === stage ? "step" : undefined}
                      className={`block h-2.5 rounded-full transition-[width,background-color] duration-300 ${i === stage ? "w-6 bg-sunink" : dark ? "w-2.5 bg-white/30" : "w-2.5 bg-white"}`} />
                  </li>
                ))}
              </ol>
              <PlayPause paused={paused} setPaused={setPaused} reduce={reduce} dark={dark} />
            </div>
          </div>
        </motion.div>
      </div>

      <p className="mt-6 t-small text-slate2 max-w-[70ch]">
        An illustration of how GUMA OS is designed to work, with a sample shop and sample figures. {listNames(live)} {live.length === 1 ? "is" : "are"} live today; {listNames(mvp)} {mvp.length === 1 ? "is" : "are"} in the MVP stage, and the connections between the apps are being built.
      </p>
    </div>
  );
}
