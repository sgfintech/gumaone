import React from "react";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, useMotionTemplate, animate } from "framer-motion";
import { APPS } from "@/lib/apps";
import { WAITLIST as WAITLIST_PAGES } from "@/lib/waitlist";

/*
  The hero wheel. GUMA OS is the hub, the core apps sit at the ends of
  the spokes, and the apps still on the waitlist ride the outer rim as faint
  silhouettes. The wheel is a disc in 3D space: it tilts back in perspective,
  slowly rocks and spins, and leans toward the pointer. Every logo is a
  billboard: it counter-spins and undoes the tilt, so the real logos always
  face the viewer, while the far side of the wheel recedes in depth.
*/

/* Clockwise from the top, in the order a sale moves: sell, get paid, produce, deliver, serve, then the intelligence. */
const CORE = [
  { key: "gumakart", label: "Guma Kart", icon: "/logos/icon-gumakart.png" },
  { key: "gumapay", label: "GumaPay", icon: "/logos/icon-gumapay.svg" },
  { key: "printair", label: "PrintAir", icon: "/logos/icon-printair.png" },
  { key: "bayango", label: "BayanGo", icon: "/logos/icon-bayango.png" },
  { key: "kuyaeddie", label: "Kuya Eddie", icon: "/logos/icon-kuyaeddie.png" },
  { key: "aistudio", label: "GumaAds", icon: "/logos/icon-gumaads.svg" },
  { key: "gumapulse", label: "GumaPulse", icon: "/logos/icon-gumapulse.svg" },
  { key: "gumaweb", label: "GumaWeb", icon: "/logos/icon-gumaweb.png" },
];
const CORE_KEYS = new Set(CORE.map((c) => c.key));

/* The floating-icon look: a 3 px stacked edge (the "thickness"), then a soft drop shadow. drop-shadow follows the icon's own shape. */
const FLOAT_3D = [
  "drop-shadow(0 1px 0 rgba(15,47,81,0.28))",
  "drop-shadow(0 1px 0 rgba(15,47,81,0.22))",
  "drop-shadow(0 1px 0 rgba(15,47,81,0.16))",
  "drop-shadow(0 9px 10px rgba(15,47,81,0.28))",
].join(" ");
const SILHOUETTES = new Set(["gumaprint", "rekta", "seafoodsgo", "farmmer", "abios", "gumadial", "gumalo", "rektafuel", "solarekta"]);
const WAITLIST = APPS.filter((a) => !CORE_KEYS.has(a.key) && SILHOUETTES.has(a.key));

const SPOKE_R = 37; // % of the wheel, from the centre to each core app
const RIM_R = 51.5; // % of the wheel, the outer ring where the waitlist apps ride

/*
  Waitlist angles: each sits in a gap between two core apps, never on a spoke, so
  no core app (or its label) covers it. Eight gaps for nine logos: one side gap
  (where logos stack vertically, not side by side) takes two, 8 degrees either side
  of the gap's centre. The rest sit at a gap's centre.
*/
const GAP = 360 / CORE.length;
const WAITLIST_DEG = [
  GAP * 0.5,
  GAP * 1.5 - 8, GAP * 1.5 + 8,
  GAP * 2.5,
  GAP * 3.5,
  GAP * 4.5,
  GAP * 5.5,
  GAP * 6.5,
  GAP * 7.5,
];
const TURN = "120s";

const at = (r, deg) => {
  const t = (deg * Math.PI) / 180;
  return { left: `${50 + r * Math.sin(t)}%`, top: `${50 - r * Math.cos(t)}%` };
};

/* Phones: the second logo of the side pair is hidden and the rest sit at gap centres. */
const NARROW_HIDE = new Set([2]);
const NARROW_DEG = [GAP * 0.5, GAP * 1.5, null, GAP * 2.5, GAP * 3.5, GAP * 4.5, GAP * 5.5, GAP * 6.5, GAP * 7.5];

function useNarrow() {
  const q = "(max-width: 639px)";
  const [narrow, setNarrow] = React.useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  React.useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return narrow;
}

/* A core app links to its live site or its page here; an app missing from the registry is not a link. */
const hrefFor = (key) => {
  const app = APPS.find((a) => a.key === key);
  if (!app) return null;
  return app.url || (WAITLIST_PAGES[key] ? `/waitlist/${key}` : `/apps/${key}`);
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
  const narrow = useNarrow();
  const plane = useMotionTemplate`rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
  const p3d = { transformStyle: "preserve-3d" };

  return (
    <TiltContext.Provider value={tilt}>
    <div className="relative mx-auto w-full max-w-[600px] aspect-square" style={{ perspective: "1400px" }}>
     <motion.div className="absolute inset-0" style={{ ...p3d, transform: plane }}>
      {/* rim glow */}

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
            const col = i % 2 ? "#2BA8E0" : "#6EAE1E";
            return (
              <g key={c.key}>
                <path d={d} stroke="#D6E4EE" strokeWidth="0.7" />
                {!reduce && (
                  <circle r="0.9" fill={col}>
                    <animateMotion dur={`${2.4 + (i % 3) * 0.4}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* waitlist apps: small silhouettes on the rim */}
        {WAITLIST.map((a, i) => {
          // On phones the core icons are relatively larger, so only one logo per gap is shown, at its centre.
          if (narrow && NARROW_HIDE.has(i)) return null;
          const deg = narrow ? NARROW_DEG.at(i) : WAITLIST_DEG.at(i) ?? (360 / WAITLIST.length) * i;
          return (
            <div key={a.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...at(narrow ? 50 : RIM_R, deg), ...p3d }}>
              <div style={{ ...upright, ...p3d }}>
               <Billboard lift={6}>
                <img
                  src={`/logos/silhouette-${a.key}.webp`}
                  alt={`${a.name}, on the waitlist`}
                  title={`${a.name} · waitlist`}
                  className="h-3.5 sm:h-5 w-auto max-w-[32px] sm:max-w-[60px] object-contain opacity-[0.3] hover:opacity-60 transition-opacity"
                  draggable={false}
                />
               </Billboard>
              </div>
            </div>
          );
        })}

        {/* core apps at the spoke ends */}
        {CORE.map((c, i) => {
          const href = hrefFor(c.key);
          const ext = !!href && href.startsWith("http");
          const Tag = href ? motion.a : motion.div;
          return (
            <div key={c.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...at(SPOKE_R, (360 / CORE.length) * i), ...p3d }}>
              <div style={{ ...upright, ...p3d }}>
               <Billboard lift={34}>
                <Tag
                  {...(href ? { href } : {})}
                  {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                  initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.4 + i * 0.05 }}
                  className="group flex flex-col items-center gap-1.5"
                >
                  {/* Floating 3D icon: no tile. A stacked edge gives depth, a soft shadow lifts it, and it bobs over its own ground shadow. */}
                  <span className="relative flex flex-col items-center transition-transform duration-200 group-hover:scale-[1.08] group-active:scale-[0.97]">
                    <img
                      src={c.icon}
                      alt=""
                      className="g1-bob w-12 h-12 sm:w-[68px] sm:h-[68px] object-contain"
                      style={{ filter: FLOAT_3D, animationDelay: `${-i * 0.55}s` }}
                      draggable={false}
                    />
                    <span aria-hidden="true" className="g1-bob-shadow -mt-0.5 h-1.5 w-7 sm:w-10 rounded-[50%] bg-night/25 blur-[3px]" style={{ animationDelay: `${-i * 0.55}s` }} />
                  </span>
                  <span className="hidden sm:block whitespace-nowrap rounded-full bg-white/90 px-2.5 py-0.5 text-[13px] font-semibold text-night">{c.label}</span>
                  {c.note && <span className="hidden sm:block -mt-0.5 whitespace-nowrap rounded-full bg-night px-2 py-px text-[10px] font-semibold tracking-[0.02em] text-[#D9F0B8]">{c.note}</span>}
                  <span className="sr-only sm:hidden">{c.label}{c.note ? ` (${c.note})` : ""}</span>
                </Tag>
               </Billboard>
              </div>
            </div>
          );
        })}
      </div>

      {/* the hub: lifted highest off the disc, always facing the viewer */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={p3d}>
       <Billboard lift={70}>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="relative flex flex-col items-center justify-center w-[104px] h-[104px] sm:w-[136px] sm:h-[136px] rounded-full bg-night text-white ring-4 ring-white"
        >
          {!reduce && <span className="absolute inset-0 rounded-full ring-2 ring-sun-2/60 g1-ripple" aria-hidden="true" />}
          {/* GUMA OS mark (Connected G) and the custom wordmark, versions drawn for dark backgrounds */}
          <img src="/logos/guma-os-mark-dark.svg" alt="" className="w-9 h-9 sm:w-12 sm:h-12" draggable={false} />
          <img src="/logos/guma-os-wordmark-dark.svg" alt="GUMA OS" className="mt-1.5 h-[11px] sm:h-[15px] w-auto" draggable={false} />
          <span className="mt-1 text-[10px] sm:text-[12px] text-[#D9F0B8]">by Guma One</span>
        </motion.div>
       </Billboard>
      </div>
     </motion.div>

      <p className="sr-only">
        GUMA OS at the centre, connecting {CORE.length} core apps: {CORE.map((c) => (c.note ? `${c.label} (${c.note})` : c.label)).join(", ")}. On the waitlist: {WAITLIST.map((a) => a.name).join(", ")}.
      </p>
    </div>
    </TiltContext.Provider>
  );
}
