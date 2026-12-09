import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

/*
  "One order's day": a scroll story that follows one ordinary order through GUMA OS.
  Desktop: a pinned stage; scrolling moves through the steps. The chat chaos on the phone
  collapses into one order card that fills in row by row, and the story ends on the
  business model (one order, five apps, five revenue lines).
  Phones: the same steps as a stack of cards that animate in as they arrive.
  Reduced motion: no travel, only fades.
  It is an illustration of how GUMA OS is designed to work, and says so under the stage.
*/
const EASE = [0.23, 1, 0.32, 1];

const STEPS = [
  { key: "chaos", title: "This is one order.", body: "It comes in by chat, gets paid by screenshot, printed after a phone call and delivered after a text. The owner keeps the rest in their head." },
  { key: "gumakart", app: "Guma Kart", icon: "/logos/icon-gumakart.webp", title: "Caught the moment she says yes.", body: "Guma Kart turns the chat into an order: what, how many, for whom and where.", row: ["Order", "2 milk tea, large · Ana, Porac"] },
  { key: "gumapay", app: "GumaPay", icon: "/logos/icon-gumapay.webp", title: "Paid, and matched.", body: "GumaPay links the payment to the order. Nobody scrolls back to find the screenshot.", row: ["Paid", "₱240 by GCash"] },
  { key: "printair", app: "PrintAir", icon: "/logos/icon-printair.webp", title: "Labels, printed.", body: "PrintAir prints the cup labels with the order details already on them.", row: ["Printed", "2 cup labels"] },
  { key: "bayango", app: "BayanGo", icon: "/logos/icon-bayango.webp", title: "Rider on the way.", body: "BayanGo books a local rider, and Ana can see where her milk tea is.", row: ["Delivery", "Rider booked · Porac"] },
  { key: "gumapulse", app: "GumaPulse", icon: "/logos/icon-gumapulse.svg", title: "Next order, suggested.", body: "GumaPulse notices Ana orders on Fridays and reminds the owner to say hello.", row: ["Insight", "Ana usually reorders Fridays"] },
  { key: "payoff", title: "One order. Five apps.", body: "Each app is designed to earn from the same order: the store plan, a payment fee, a print job, a delivery fee and the insights plan. One merchant, five revenue lines." },
];
const APP_STEPS = STEPS.filter((s) => s.app);

const CHATS = [
  { who: "Ana", text: "Ate, 2 milk tea po, large", x: "4%", y: "6%", r: -4 },
  { who: "You", text: "Sige po! ₱240 po lahat", x: "30%", y: "19%", r: 3, me: true },
  { who: "Ana", text: "Paid na po", shot: true, x: "2%", y: "31%", r: -2 },
  { who: "Ana", text: "Pa-deliver sa Porac?", x: "26%", y: "50%", r: 4 },
  { who: "Print shop", text: "Ilang labels po ulit?", x: "6%", y: "63%", r: -5 },
  { who: "Rider", text: "Boss, saan po pick-up?", x: "28%", y: "77%", r: 2 },
];

function Bubble({ c }) {
  return (
    <div className={`rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug max-w-[78%] ${c.me ? "bg-sunink text-white" : "bg-white text-night"}`}>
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

/* The phone: chaos first, then the order card filling in. `stage` is the step index. */
function Phone({ stage, reduce }) {
  const chaos = stage === 0;
  const rows = APP_STEPS.filter((_, i) => stage >= i + 1);
  return (
    <div role="img" aria-label="Illustration: one milk tea order moving from scattered chats into a single GUMA order" className="relative mx-auto w-full max-w-[360px] aspect-[9/16] rounded-[44px] bg-night p-3">
      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#E8F1F7]">
        <div className="absolute inset-x-0 top-0 flex h-10 items-center justify-center">
          <span className="h-5 w-24 rounded-full bg-night" />
        </div>
        {/* chaos */}
        {CHATS.map((c, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: c.x, top: c.y, width: "92%" }}
            initial={false}
            animate={chaos
              ? { opacity: 1, transform: `translate(0px,0px) rotate(${c.r}deg) scale(1)` }
              : { opacity: 0, transform: reduce ? "none" : `translate(${i % 2 ? -40 : 40}px, ${120 - i * 30}px) rotate(0deg) scale(0.85)` }}
            transition={{ duration: 0.45, ease: EASE, delay: chaos ? i * 0.05 : 0 }}
          >
            <Bubble c={c} />
          </motion.div>
        ))}
        {/* the order card */}
        <AnimatePresence>
          {!chaos && (
            <motion.div
              key="card"
              className="absolute inset-x-3 top-14 rounded-3xl bg-white p-4"
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(24px) scale(0.96)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className="flex items-center justify-between">
                <p className="font-spartan font-bold text-[17px]">Order #1042</p>
                <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${stage >= 4 ? "bg-leaf-soft text-leaf" : "bg-tone text-slate2"}`}>
                  {stage >= 4 ? "On the way" : stage >= 2 ? "Paid" : "New"}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                <AnimatePresence initial={false}>
                  {rows.map((s) => (
                    <motion.li
                      key={s.key}
                      layout={!reduce}
                      className="flex items-center gap-3 rounded-2xl bg-tone px-3 py-2.5"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateX(-16px)" }}
                      animate={{ opacity: 1, transform: "translateX(0px)" }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <img src={s.icon} alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />
                      <span className="min-w-0 leading-tight">
                        <span className="block text-[12px] font-bold text-slate2">{s.row[0]} · {s.app}</span>
                        <span className="block text-[14px] font-semibold text-night">{s.row[1]}</span>
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              {/* the road: a scooter crosses once the rider is booked */}
              {stage >= 4 && (
                <div className="relative mt-3 h-10 overflow-hidden rounded-2xl bg-[#DDE9F1]">
                  <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-[#B5CBDD]" />
                  <motion.span
                    className="absolute top-1/2 -translate-y-1/2"
                    initial={{ left: "4%" }}
                    animate={{ left: stage >= 5 ? "64%" : "40%" }}
                    transition={{ duration: reduce ? 0 : 1.4, ease: [0.77, 0, 0.175, 1] }}
                  >
                    <Scooter />
                  </motion.span>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[12px] font-bold text-night">Porac</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Scooter() {
  return (
    <svg width="38" height="26" viewBox="0 0 38 26" aria-hidden="true">
      <circle cx="8" cy="20" r="5" fill="#0F2F51" />
      <circle cx="30" cy="20" r="5" fill="#0F2F51" />
      <path d="M8 20 L14 11 H24 L30 20" fill="none" stroke="#016F65" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="17" y="3" width="11" height="9" rx="2" fill="#8DC63F" />
      <path d="M24 11 L27 6 H31" fill="none" stroke="#0F2F51" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* The investor pay-off: one coin drops into each app's lane. */
function Lanes({ reduce }) {
  return (
    <div className="mt-8 grid grid-cols-5 gap-3" aria-hidden="true">
      {APP_STEPS.map((s, i) => (
        <div key={s.key} className="flex flex-col items-center">
          <div className="relative h-28 w-full overflow-hidden rounded-2xl bg-white">
            <motion.span
              className="absolute left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-sun-2 font-spartan font-bold text-night"
              initial={{ top: reduce ? "62%" : "-30%", opacity: reduce ? 1 : 0 }}
              animate={{ top: "62%", opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.34, 1.4, 0.64, 1], delay: reduce ? 0 : 0.15 + i * 0.12 }}
            >
              ₱
            </motion.span>
          </div>
          <img src={s.icon} alt="" width={32} height={32} className="mt-3 size-8 object-contain" />
          <span className="mt-1 text-center text-[13px] font-semibold leading-tight">{s.app}</span>
        </div>
      ))}
    </div>
  );
}

function Dots({ stage }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Steps">
      {STEPS.map((s, i) => (
        <li key={s.key} aria-current={i === stage ? "step" : undefined}>
          {s.icon ? (
            <img src={s.icon} alt={s.app} width={36} height={36} className={`size-9 rounded-full bg-white object-contain p-1 transition-[transform,opacity,filter] duration-300 ${i <= stage ? "opacity-100" : "opacity-35 grayscale"} ${i === stage ? "scale-110" : ""}`} />
          ) : (
            <span className={`block size-2.5 rounded-full transition-colors duration-300 ${i <= stage ? "bg-sunink" : "bg-tone-3"}`} />
          )}
        </li>
      ))}
    </ol>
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

  return (
    <>
      {/* Desktop: a pinned stage driven by scroll */}
      <div ref={ref} className="relative mt-12 hidden lg:block" style={{ height: `${STEPS.length * 70}vh` }}>
        <div className="sticky top-[150px] grid h-[calc(100vh-180px)] min-h-[560px] grid-cols-12 items-center gap-10">
          <div className="col-span-5 h-full max-h-[640px]">
            <Phone stage={stage} reduce={reduce} />
          </div>
          <div className="col-span-7">
            <Dots stage={stage} />
            <AnimatePresence mode="wait">
              <motion.div
                key={step.key}
                initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(16px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(-12px)" }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mt-8"
              >
                {step.app && <p className="font-spartan font-bold text-sunink">{step.app}</p>}
                <h3 className="mt-1 font-spartan font-bold tracking-[-0.02em] leading-[1.05] text-[clamp(2.25rem,1.2rem+2.4vw,3.75rem)] max-w-[16ch]">{step.title}</h3>
                <p className="mt-5 t-lead text-slate2 max-w-[44ch]">{step.body}</p>
                {step.key === "payoff" && <Lanes reduce={reduce} />}
                {step.key === "chaos" && <p className="mt-8 font-semibold text-night">Scroll to watch it go through GUMA OS.</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the same story as cards */}
      <ol className="mt-10 space-y-4 lg:hidden">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.key}
            className={`rounded-[24px] p-6 ${s.key === "payoff" ? "bg-night text-white" : "bg-white"}`}
            initial={reduce ? false : { opacity: 0, transform: "translateY(24px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {s.key === "chaos" && (
              <div className="mb-5 space-y-2" aria-hidden="true">
                {CHATS.slice(0, 4).map((c, j) => (
                  <div key={j} style={{ transform: `rotate(${c.r / 2}deg)` }} className={c.me ? "flex justify-end" : ""}><Bubble c={c} /></div>
                ))}
              </div>
            )}
            {s.icon && <img src={s.icon} alt="" width={40} height={40} className="size-10 object-contain" />}
            {s.app && <p className="mt-3 font-spartan font-bold text-sunink">{s.app}</p>}
            <h3 className="mt-1 font-spartan font-bold text-[1.75rem] leading-tight">{s.title}</h3>
            <p className={`mt-2 ${s.key === "payoff" ? "text-haze" : "text-slate2"}`}>{s.body}</p>
            {s.row && (
              <p className="mt-4 inline-flex rounded-full bg-tone px-3 py-1.5 text-[14px] font-semibold text-night">{s.row[0]}: {s.row[1]}</p>
            )}
            {i === 0 && <p className="mt-4 font-semibold">Keep scrolling.</p>}
          </motion.li>
        ))}
      </ol>

      <p className="mt-6 t-small text-slate2 max-w-[70ch]">
        An illustration of how GUMA OS is designed to work. Guma Kart, PrintAir and Kuya Eddie are live today; GumaPay, BayanGo and GumaPulse are in development, and the connections between the apps are being built.
      </p>
    </>
  );
}
