import React from "react";
import { AnimatePresence, motion, useReducedMotion, useMotionValue, useSpring, useTransform, useMotionTemplate, animate } from "framer-motion";
import { APPS } from "@/tl/lib/apps";
import { PRODUCTS } from "@/tl/lib/company";
import { WAITLIST as WAITLIST_PAGES } from "@/tl/lib/waitlist";

/*
  The hero wheel: GUMA OS at the centre, running the business as one automated system.
  The hub is the star. The tools are small, unlabelled icons on the rim, and an automation cycle lights
  them up one at a time, in the order one order flows through the business (order, payment, delivery,
  stock, supply, restock, marketing, follow-up), while a caption says what GUMA OS just did.
  The motion is unchanged from before: the disc tilts back in perspective, slowly rocks and spins, and
  leans toward the pointer; every icon is a billboard that faces the viewer and bobs over its shadow.
  Reduced motion: no spin, no cycle, one still caption.
*/

/* Clockwise from the top, in the order of a business day (the order of the register in company.js). */
const CORE = PRODUCTS.map((p) => ({ key: p.key, label: p.name, icon: p.icon, job: p.job }));

/* One order setting the whole system moving: what GUMA OS does at each step, and which tool does it. */
const AUTOMATION = [
  ["gumakart", "New order from a chat, logged"],
  ["gumapay", "Payment matched to the order"],
  ["bayango", "Rider booked for delivery"],
  ["veyron", "Stock count updated"],
  ["gumapulse", "Low stock spotted, supplier reorder lined up"],
  ["printair", "Printed cups restocked in bulk"],
  ["aistudio", "Payday ad drafted from the menu"],
  ["gumachat", "Regulars reminded, replies coming in"],
].filter(([k]) => CORE.some((c) => c.key === k));
const STEP_MS = 2400;

/* The floating-icon look: a 3 px stacked edge (the "thickness"), then a soft drop shadow. drop-shadow follows the icon's own shape. */
const FLOAT_3D = [
  "drop-shadow(0 1px 0 rgba(15,47,81,0.28))",
  "drop-shadow(0 1px 0 rgba(15,47,81,0.22))",
  "drop-shadow(0 1px 0 rgba(15,47,81,0.16))",
  "drop-shadow(0 9px 10px rgba(15,47,81,0.28))",
].join(" ");
const SPOKE_R = 37; // % of the wheel, from the centre to each tool
const RIM_R = 51.5; // % of the wheel, a faint outer ring for depth
const TURN = "120s";

const at = (r, deg) => {
  const t = (deg * Math.PI) / 180;
  return { left: `${50 + r * Math.sin(t)}%`, top: `${50 - r * Math.cos(t)}%` };
};

/*
  A tool links to its live site; a live tool without a public link goes to its page here;
  a tool not yet live goes to its waitlist page. A tool missing from the registry is not a link.
*/
const hrefFor = (key) => {
  const app = APPS.find((a) => a.key === key);
  if (!app) return null;
  if (app.url) return app.url;
  if (app.status === "live") return `/apps/${key}`;
  return WAITLIST_PAGES[key] ? `/waitlist/${key}` : `/apps/${key}`;
};

/* The disc's tilt: a slow rock, plus a lean toward the pointer on mouse devices. */
function useTilt(reduce) {
  const baseX = useMotionValue(reduce ? 0 : 8);
  const baseY = useMotionValue(0);
  const ptrX = useSpring(0, { stiffness: 60, damping: 14 });
  const ptrY = useSpring(0, { stiffness: 60, damping: 14 });
  React.useEffect(() => {
    if (reduce) return;
    // ease in from nearly flat, then rock gently forever
    const a = animate(baseX, [8, 46, 34, 46], { duration: 14, times: [0, 0.18, 0.6, 1], ease: "easeInOut", repeat: Infinity, repeatType: "mirror" });
    const b = animate(baseY, [0, -14, 12, 0], { duration: 18, ease: "easeInOut", repeat: Infinity, repeatType: "loop" });
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      ptrY.set(nx * 16);
      ptrX.set(-ny * 10);
    };
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    return () => { a.stop(); b.stop(); window.removeEventListener("pointermove", move); };
  }, [reduce, baseX, baseY, ptrX, ptrY]);
  const rx = useTransform([baseX, ptrX], ([b, p]) => b + p);
  const ry = useTransform([baseY, ptrY], ([b, p]) => b + p);
  return { rx, ry };
}

/* Steps through the automation cycle while motion is allowed. */
function useCycle(reduce) {
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setStep((s) => (s + 1) % AUTOMATION.length), STEP_MS);
    return () => clearInterval(id);
  }, [reduce]);
  return reduce ? null : AUTOMATION[step];
}

const TiltContext = React.createContext(null);

/* Undo the disc's tilt so its children face the viewer, lifted off the disc by `lift` px. */
function Billboard({ lift = 0, className = "", children }) {
  const { rx, ry } = React.useContext(TiltContext);
  const nx = useTransform(rx, (v) => -v);
  const ny = useTransform(ry, (v) => -v);
  const transform = useMotionTemplate`rotateY(${ny}deg) rotateX(${nx}deg) translateZ(${lift}px)`;
  return <motion.div className={className} style={{ transform, transformStyle: "preserve-3d" }}>{children}</motion.div>;
}

export default function AppWheel() {
  const reduce = useReducedMotion();
  const spin = reduce ? undefined : { animation: `g1-spin ${TURN} linear infinite` };
  const upright = reduce ? undefined : { animation: `g1-spin-rev ${TURN} linear infinite` };
  const tilt = useTilt(reduce);
  const plane = useMotionTemplate`rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
  const p3d = { transformStyle: "preserve-3d" };
  const current = useCycle(reduce);
  const activeKey = current?.[0];
  const activeTool = CORE.find((c) => c.key === activeKey);

  return (
    <TiltContext.Provider value={tilt}>
    <div className="relative mx-auto w-full max-w-[600px] aspect-square" style={{ perspective: "1400px" }}>
     <motion.div className="absolute inset-0" style={{ ...p3d, transform: plane }}>

      {/* the turning wheel */}
      <div className="absolute inset-0" style={{ ...spin, ...p3d }}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          <circle cx="50" cy="50" r={RIM_R} fill="none" stroke="#D6E4EE" strokeWidth="0.25" strokeDasharray="0.8 1.6" />
          <circle cx="50" cy="50" r={SPOKE_R} fill="none" stroke="#B5CBDD" strokeWidth="0.45" />
          {CORE.map((c, i) => {
            const deg = (360 / CORE.length) * i;
            const t = (deg * Math.PI) / 180;
            const x = 50 + SPOKE_R * Math.sin(t), y = 50 - SPOKE_R * Math.cos(t);
            const d = `M50 50 L${x} ${y}`;
            const on = c.key === activeKey;
            return (
              <g key={c.key}>
                <path d={d} stroke={on ? "#016F65" : "#D6E4EE"} strokeWidth={on ? 1.1 : 0.6} style={{ transition: "stroke 300ms, stroke-width 300ms" }} />
                {/* GUMA OS acts: a pulse runs from the hub out to the tool it is driving right now */}
                {on && (
                  <circle key={`pulse-${c.key}`} r="1.3" fill="#F2A93B">
                    <animateMotion dur="1.2s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* the tools at the spoke ends: small and quiet, lit up only when GUMA OS drives them */}
        {CORE.map((c, i) => {
          const href = hrefFor(c.key);
          const ext = !!href && href.startsWith("http");
          const Tag = href ? "a" : "div";
          const on = c.key === activeKey;
          return (
            <div key={c.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...at(SPOKE_R, (360 / CORE.length) * i), ...p3d }}>
              <div style={{ ...upright, ...p3d }}>
               <Billboard lift={34}>
                <Tag
                  {...(href ? { href } : {})}
                  {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                  title={`${c.label}: ${c.job}`}
                  className="group flex flex-col items-center"
                >
                  <motion.span
                    className="relative flex flex-col items-center"
                    initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: reduce || !activeKey || on ? 1 : 0.5, scale: on ? 1.22 : 1 }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {on && <span aria-hidden="true" className="absolute -inset-2 rounded-full ring-2 ring-sun-2/70 g1-ripple" />}
                    <img
                      src={c.icon}
                      alt=""
                      className="g1-bob w-9 h-9 sm:w-[50px] sm:h-[50px] object-contain transition-transform duration-200 group-hover:scale-110"
                      style={{ filter: FLOAT_3D, animationDelay: `${-i * 0.55}s` }}
                      draggable={false}
                    />
                    <span aria-hidden="true" className="g1-bob-shadow -mt-0.5 h-1.5 w-6 sm:w-8 rounded-[50%] bg-night/25 blur-[3px]" style={{ animationDelay: `${-i * 0.55}s` }} />
                  </motion.span>
                  <span className="sr-only">{c.label}: {c.job}{ext ? " (opens in a new tab)" : ""}</span>
                </Tag>
               </Billboard>
              </div>
            </div>
          );
        })}
      </div>

      {/* the hub: GUMA OS, lifted highest off the disc, always facing the viewer */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={p3d}>
       <Billboard lift={70}>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="relative flex flex-col items-center justify-center w-[128px] h-[128px] sm:w-[176px] sm:h-[176px] rounded-full bg-night text-white ring-4 ring-white shadow-[0_24px_48px_-20px_rgba(15,47,81,0.6)]"
        >
          {!reduce && <span className="absolute inset-0 rounded-full ring-2 ring-sun-2/60 g1-ripple" aria-hidden="true" />}
          {!reduce && <span className="absolute -inset-3 rounded-full ring-1 ring-sun-2/30 g1-ripple" style={{ animationDelay: "1.2s" }} aria-hidden="true" />}
          {/* GUMA OS mark (Connected G) and the custom wordmark, versions drawn for dark backgrounds */}
          <img src="/logos/guma-os-mark-dark.svg" alt="" className="w-11 h-11 sm:w-16 sm:h-16" draggable={false} />
          <img src="/logos/guma-os-wordmark-dark.svg" alt="GUMA OS" className="mt-2 h-[13px] sm:h-[18px] w-auto" draggable={false} />
          <span className="mt-1 text-[10px] sm:text-[12px] text-[#D9F0B8]">by Guma One</span>
        </motion.div>
       </Billboard>
      </div>
     </motion.div>

      {/* what GUMA OS just did: outside the tilting disc, so it always reads flat */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[1%] flex justify-center px-4" aria-live="off">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={activeKey ?? "still"}
            className="flex max-w-full items-center gap-2 rounded-2xl sm:rounded-full bg-white/95 px-3.5 py-2 leading-snug text-[13px] sm:text-[14px] font-semibold text-night shadow-[0_10px_24px_-12px_rgba(15,47,81,0.45)] ring-1 ring-tone-3"
            initial={{ opacity: 0, transform: "translateY(6px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-6px)" }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="font-spartan font-bold text-sunink whitespace-nowrap">GUMA OS</span>
            <span aria-hidden="true" className="text-slate2">·</span>
            {activeTool && <img src={activeTool.icon} alt="" className="size-5 shrink-0 object-contain" />}
            <span className="min-w-0 sm:truncate">{current ? current[1] : "One record. Every step automated."}</span>
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="sr-only">
        GUMA OS at the centre, running the business as one automated system: an order flows through {AUTOMATION.map(([k, t]) => `${CORE.find((c) => c.key === k)?.label} (${t.toLowerCase()})`).join(", ")}.
      </p>
    </div>
    </TiltContext.Provider>
  );
}
