import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, BellRing } from "lucide-react";

/*
  "One order's day": a scroll story that follows one ordinary order through GUMA OS.

  Desktop: a pinned stage whose whole field changes colour with each step. The phone starts
  in chat chaos (bubbles wobble, notifications pop, the unread count climbs), then one order
  card fills in as each app stamps its row. A route draws itself for the rider. A playful
  "owner's headache" meter drains as the work is handled, and a rail on the right fills with
  the scroll. The story ends on the business model: one order, five apps, five revenue lines.
  Phones: the same steps as coloured cards. Reduced motion: fades only, no travel or loops.
  It is an illustration of how GUMA OS is designed to work, and says so under the stage.
*/
const EASE = [0.23, 1, 0.32, 1];
const POP = { type: "spring", stiffness: 420, damping: 22 };

const STEPS = [
  { key: "chaos", label: "One order", bg: "#FCE4DF", title: "This is one order.", body: "It comes in by chat, gets paid by screenshot, printed after a phone call and delivered after a text. The owner keeps the rest in their head.", headache: 100 },
  { key: "gumakart", label: "Ordered", bg: "#DDF0EC", app: "Guma Kart", icon: "/logos/icon-gumakart.webp", title: "Caught the moment she says yes.", body: "Guma Kart turns the chat into an order: what, how many, for whom and where.", row: ["Order", "2 milk tea, large"], headache: 80 },
  { key: "gumapay", label: "Paid", bg: "#E1ECFB", app: "GumaPay", icon: "/logos/icon-gumapay.webp", title: "Paid, and matched.", body: "GumaPay links the payment to the order. Nobody scrolls back to find the screenshot.", row: ["Paid", "₱240 by GCash"], headache: 60 },
  { key: "printair", label: "Printed", bg: "#FBE3EE", app: "PrintAir", icon: "/logos/icon-printair.webp", title: "Labels, printed.", body: "PrintAir prints the cup labels with the order details already on them.", row: ["Printed", "2 cup labels"], headache: 42 },
  { key: "bayango", label: "On the way", bg: "#E6F2D6", app: "BayanGo", icon: "/logos/icon-bayango.webp", title: "Rider on the way.", body: "BayanGo books a local rider, and Ana can watch her milk tea come down the road.", row: ["Delivery", "Rider booked · Porac"], headache: 24 },
  { key: "gumapulse", label: "Insight", bg: "#D9F1EE", app: "GumaPulse", icon: "/logos/icon-gumapulse.svg", title: "Next order, suggested.", body: "GumaPulse notices Ana orders on Fridays and reminds the owner to say hello.", row: ["Insight", "Ana usually reorders Fridays"], headache: 8 },
  { key: "payoff", label: "Revenue", bg: "#0F2F51", title: "One order. Five apps.", body: "Each app is designed to earn from the same order. One merchant, five revenue lines, and every new app adds another.", headache: 0 },
];
const APP_STEPS = STEPS.filter((s) => s.app);
const REVENUE = { gumakart: "Store plan", gumapay: "Payment fee", printair: "Print job", bayango: "Delivery fee", gumapulse: "Insights plan" };

const CHATS = [
  { who: "Ana", text: "Ate, 2 milk tea po, large", x: "5%", y: "16%", r: -4 },
  { who: "You", text: "Sige po! ₱240 po lahat", x: "28%", y: "27%", r: 3, me: true },
  { who: "Ana", text: "Paid na po", shot: true, x: "3%", y: "38%", r: -2 },
  { who: "Ana", text: "Pa-deliver sa Porac?", x: "25%", y: "56%", r: 4 },
  { who: "Print shop", text: "Ilang labels po ulit?", x: "6%", y: "68%", r: -5 },
  { who: "Rider", text: "Boss, saan po pick-up?", x: "27%", y: "80%", r: 2 },
];
const PINGS = ["GCash: You received ₱240.00", "Print shop: 2 missed calls", "Rider: Nasaan na po?", "Ana: Hello po?"];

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

function Route({ stage, reduce }) {
  const d = "M18 52 C 70 52, 70 14, 130 18 S 200 50, 262 26";
  return (
    <div className="relative mt-3 overflow-hidden rounded-2xl bg-[#E6EFF5]">
      <svg viewBox="0 0 280 70" className="block w-full" aria-hidden="true">
        <path d={d} fill="none" stroke="#C9DAE6" strokeWidth="8" strokeLinecap="round" />
        <motion.path d={d} fill="none" stroke="#016F65" strokeWidth="4" strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: stage >= 5 ? 1 : 0.55 }} transition={{ duration: reduce ? 0 : 1.2, ease: [0.77, 0, 0.175, 1] }} />
        <rect x="6" y="42" width="22" height="20" rx="4" fill="#0F2F51" />
        <path d="M250 22 l12 -10 l12 10 v14 h-24z" fill="#8DC63F" />
      </svg>
      <motion.span
        className="absolute left-0 top-0"
        style={{ offsetPath: `path("${d}")`, offsetRotate: "0deg" }}
        initial={{ offsetDistance: reduce ? "55%" : "0%" }}
        animate={{ offsetDistance: stage >= 5 ? "100%" : "55%" }}
        transition={{ duration: reduce ? 0 : 1.2, ease: [0.77, 0, 0.175, 1] }}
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

/* The phone: chaos first, then the order card filling in. `stage` is the step index. */
function Phone({ stage, reduce }) {
  const chaos = stage === 0;
  const rows = APP_STEPS.filter((_, i) => stage >= i + 1);
  const unread = useTicker(chaos, reduce, 600, 9);
  const ping = useTicker(chaos, reduce, 1400, PINGS.length - 1);
  return (
    <div role="img" aria-label="Illustration: one milk tea order moving from scattered chats into a single GUMA order" className="relative mx-auto aspect-[9/18.5] h-full max-h-[620px] rounded-[48px] bg-night p-3">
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
                <span className="grid size-10 place-items-center rounded-full bg-sun-2 font-spartan font-bold text-night">A</span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate font-spartan font-bold text-[16px]">Ana · Porac</p>
                  <p className="text-[12px] text-slate2">Order #1042</p>
                </div>
                <motion.span key={stage >= 4 ? "way" : stage >= 2 ? "paid" : "new"} initial={reduce ? false : { scale: 1.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={POP}
                  className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${stage >= 4 ? "bg-leaf-soft text-leaf" : stage >= 2 ? "bg-[#E1ECFB] text-[#0B4FB3]" : "bg-tone text-slate2"}`}>
                  {stage >= 4 ? "On the way" : stage >= 2 ? "Paid" : "New"}
                </motion.span>
              </div>
              <ul className="mt-4 space-y-2">
                <AnimatePresence initial={false}>
                  {rows.map((s) => (
                    <motion.li
                      key={s.key}
                      className="flex items-center gap-3 rounded-2xl bg-tone px-3 py-2.5"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
                      animate={{ opacity: 1, scale: 1 }}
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
              {stage >= 4 && <Route stage={stage} reduce={reduce} />}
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

/* The investor finale: coins stack into five labelled revenue lanes. */
function Finale({ reduce }) {
  return (
    <div className="mt-8">
      <div className="grid grid-cols-5 gap-2 sm:gap-3" aria-label="Five revenue lines from one order">
        {APP_STEPS.map((s, i) => (
          <div key={s.key} className="flex flex-col items-center text-center">
            <div className="flex h-28 w-full flex-col-reverse items-center gap-1 overflow-hidden rounded-2xl bg-white/10 p-2">
              {[0, 1, 2].map((k) => (
                <motion.span key={k} className="block h-4 w-[80%] max-w-12 rounded-full bg-sun-2"
                  initial={reduce ? false : { y: -130, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18, delay: 0.15 + i * 0.12 + k * 0.18 }} />
              ))}
            </div>
            <img src={s.icon} alt="" width={30} height={30} className="mt-3 size-[30px] rounded-full bg-white object-contain p-0.5" />
            <span className="mt-1.5 text-[13px] font-bold leading-tight text-white">{REVENUE[s.key]}</span>
            <span className="text-[12px] text-haze">{s.app}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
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

function Rail({ stage, progress, dark }) {
  const fill = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div className="relative h-[70%] max-h-[460px]">
      <span className={`absolute left-[7px] top-0 h-full w-0.5 rounded ${dark ? "bg-white/20" : "bg-white"}`} />
      <motion.span className="absolute left-[7px] top-0 h-full w-0.5 origin-top rounded bg-sunink" style={{ scaleY: fill }} />
      <ol className="relative flex h-full flex-col justify-between">
        {STEPS.map((s, i) => (
          <li key={s.key} className="flex items-center gap-3" aria-current={i === stage ? "step" : undefined}>
            <span className={`size-4 shrink-0 rounded-full transition-colors duration-300 ${i <= stage ? "bg-sunink" : dark ? "bg-night-2" : "bg-white"}`} />
            <span className={`whitespace-nowrap text-[13px] font-semibold transition-colors duration-300 ${i === stage ? (dark ? "text-white" : "text-night") : dark ? "text-haze" : "text-slate2"}`}>{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function OrderStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(Math.max(0, Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 0.999))));
  });
  const step = STEPS[stage];
  const dark = step.key === "payoff";

  return (
    <>
      {/* Desktop: a pinned stage driven by scroll */}
      <div ref={ref} className="relative mt-12 hidden lg:block" style={{ height: `${STEPS.length * 75}vh` }}>
        <motion.div
          className="sticky top-[140px] grid h-[calc(100vh-170px)] min-h-[600px] grid-cols-12 items-center gap-8 overflow-hidden rounded-[36px] px-10"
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
                {step.key === "chaos" && <p className="mt-6 font-semibold">Scroll, and watch GUMA OS sort it out.</p>}
              </motion.div>
            </AnimatePresence>
            {!dark && <div className="mt-10"><Headache value={step.headache} /></div>}
          </div>
          <div className="col-span-1 flex h-full items-center">
            <Rail stage={stage} progress={scrollYProgress} dark={dark} />
          </div>
        </motion.div>
      </div>

      {/* Phones and tablets: the same story as coloured cards */}
      <ol className="mt-10 space-y-4 lg:hidden">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.key}
            className={`rounded-[28px] p-6 ${s.key === "payoff" ? "text-white" : "text-night"}`}
            style={{ backgroundColor: s.bg }}
            initial={reduce ? false : { opacity: 0, transform: "translateY(28px) scale(0.98)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {s.key === "chaos" && (
              <div className="mb-5 space-y-2" aria-hidden="true">
                {CHATS.slice(0, 4).map((c, j) => (
                  <motion.div key={j} style={{ rotate: c.r / 2 }} animate={reduce ? undefined : { rotate: [c.r / 2, c.r / 2 + 2, c.r / 2] }} transition={{ duration: 1.8 + j * 0.2, repeat: Infinity, ease: "easeInOut" }}>
                    <Bubble c={c} />
                  </motion.div>
                ))}
              </div>
            )}
            {s.app && (
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-spartan font-bold text-night">
                <img src={s.icon} alt="" width={22} height={22} className="size-[22px] object-contain" />{s.app}
              </p>
            )}
            <h3 className="mt-3 font-spartan font-bold text-[1.85rem] leading-tight">{s.title}</h3>
            <p className={`mt-2 ${s.key === "payoff" ? "text-haze" : "text-night/80"}`}>{s.body}</p>
            {s.row && (
              <p className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-[14px] font-semibold text-night">{s.row[0]}: {s.row[1]}</p>
            )}
            {s.key !== "payoff" && <div className="mt-5"><Headache value={s.headache} /></div>}
            {s.key === "payoff" && <Finale reduce={reduce} />}
            {i === 0 && <p className="mt-4 font-semibold">Keep scrolling.</p>}
          </motion.li>
        ))}
      </ol>

      <p className="mt-6 t-small text-slate2 max-w-[70ch]">
        An illustration of how GUMA OS is designed to work, with a sample order. Guma Kart, PrintAir and Kuya Eddie are live today; GumaPay, BayanGo and GumaPulse are in development, and the connections between the apps are being built.
      </p>
    </>
  );
}
