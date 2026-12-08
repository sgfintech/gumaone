import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PhoneScreen } from "./Fragments";
import { APPS } from "@/lib/apps";

/*
  The hero wheel. GUMA OS is the hub, the seven core apps sit at the ends of
  the spokes, and the apps still on the waitlist ride the outer rim as faint
  silhouettes. A phone sits behind it all: the place a merchant actually runs it.
  The wheel turns slowly; every logo counter-turns so it stays upright.
*/

const CORE = [
  { key: "gumakart", label: "Guma Kart", icon: "/logos/icon-gumakart.webp" },
  { key: "gumaweb", label: "GumaWeb", icon: "/logos/icon-gumaweb.webp" },
  { key: "printair", label: "PrintAir", icon: "/logos/icon-printair.webp" },
  { key: "kuyaeddie", label: "Kuya Eddie", icon: "/logos/icon-kuyaeddie.webp" },
  { key: "aistudio", label: "Guma AI Studio", icon: "/logos/icon-aistudio.webp" },
  { key: "veyron", label: "Veyron POS", icon: "/logos/icon-veyron.webp" },
  { key: "bayango", label: "BayanGo", icon: "/logos/icon-bayango.webp" },
];
const CORE_KEYS = new Set(CORE.map((c) => c.key));
const SILHOUETTES = new Set(["gumaprint", "rekta", "seafoodsgo", "farmmer", "abios", "gumadial", "gumalo", "rektafuel", "solarekta"]);
const WAITLIST = APPS.filter((a) => !CORE_KEYS.has(a.key) && SILHOUETTES.has(a.key));

const SPOKE_R = 37; // % of the wheel, from the centre to each core app
const RIM_R = 45; // % of the wheel, where the waitlist apps ride
const TURN = "120s";

const at = (r, deg) => {
  const t = (deg * Math.PI) / 180;
  return { left: `${50 + r * Math.sin(t)}%`, top: `${50 - r * Math.cos(t)}%` };
};

const hrefFor = (key) => APPS.find((a) => a.key === key)?.url || `/apps/${key}`;

/* The chat is laid out at a fixed phone size (276 x 596) and scaled to fit the photo's screen. */
const SCREEN_W = 276, SCREEN_H = 596;
function ScaledScreen() {
  const ref = React.useRef(null);
  const [k, setK] = React.useState(1);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / SCREEN_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute overflow-hidden rounded-[10%/4.9%] bg-[#F6F7FB]" style={{ left: "3.96%", top: "1.85%", right: "5.04%", bottom: "2.02%" }}>
      <div style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${k})`, transformOrigin: "top left" }}>
        <PhoneScreen />
      </div>
    </div>
  );
}

export default function AppWheel() {
  const reduce = useReducedMotion();
  const spin = reduce ? undefined : { animation: `g1-spin ${TURN} linear infinite` };
  const upright = reduce ? undefined : { animation: `g1-spin-rev ${TURN} linear infinite` };

  return (
    <div className="relative mx-auto w-full max-w-[600px] aspect-square">
      {/* the phone, behind the wheel */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        {/* A real iPhone photo (Pexels, Katrin Bolovtsova; screen cut out) with the chat on its screen. */}
        <div className="relative w-[46%] aspect-[556/1137] opacity-[0.34]">
          <ScaledScreen />
          <img src="/photos/iphone-frame.webp" alt="" width={556} height={1137} decoding="async" className="absolute inset-0 w-full h-full select-none" draggable={false} />
        </div>
      </motion.div>

      {/* rim glow */}
      <div className="absolute inset-[3%] rounded-full bg-[radial-gradient(circle,rgba(141,198,63,0.10)_0%,rgba(43,168,224,0.08)_45%,transparent_70%)]" aria-hidden="true" />

      {/* the turning wheel */}
      <div className="absolute inset-0" style={spin}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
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
          const deg = (360 / WAITLIST.length) * i + 360 / CORE.length / 2;
          return (
            <div key={a.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={at(RIM_R, deg)}>
              <div style={upright}>
                <img
                  src={`/logos/silhouette-${a.key}.webp`}
                  alt={`${a.name}, on the waitlist`}
                  title={`${a.name} · waitlist`}
                  className="h-4 sm:h-5 w-auto max-w-[52px] sm:max-w-[92px] object-contain opacity-[0.22] hover:opacity-50 transition-opacity"
                  draggable={false}
                />
              </div>
            </div>
          );
        })}

        {/* core apps at the spoke ends */}
        {CORE.map((c, i) => {
          const href = hrefFor(c.key);
          const ext = href.startsWith("http");
          return (
            <div key={c.key} className="absolute -translate-x-1/2 -translate-y-1/2 z-10" style={at(SPOKE_R, (360 / CORE.length) * i)}>
              <div style={upright}>
                <motion.a
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 + i * 0.08 }}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span className="ui-card flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white ring-1 ring-tone-2 transition-transform duration-300 group-hover:scale-110">
                    <img src={c.icon} alt="" className="w-8 h-8 sm:w-11 sm:h-11 object-contain" draggable={false} />
                  </span>
                  <span className="hidden sm:block whitespace-nowrap rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-semibold text-night shadow-sm">{c.label}</span>
                  <span className="sr-only sm:hidden">{c.label}</span>
                </motion.a>
              </div>
            </div>
          );
        })}
      </div>

      {/* the hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative flex flex-col items-center justify-center w-[104px] h-[104px] sm:w-[136px] sm:h-[136px] rounded-full bg-night text-white shadow-[0_18px_50px_-12px_rgba(15,47,81,0.55)] ring-4 ring-white"
        >
          {!reduce && <span className="absolute inset-0 rounded-full ring-2 ring-sun-2/60 g1-ripple" aria-hidden="true" />}
          <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white"><img src="/icon-192.png" alt="" className="w-6 h-6 sm:w-8 sm:h-8" /></span>
          <span className="mt-1.5 font-spartan font-bold tracking-[0.02em] text-[15px] sm:text-[19px] leading-none">GUMA OS</span>
          <span className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#D9F0B8]">by Guma One</span>
        </motion.div>
      </div>

      <p className="sr-only">
        GUMA OS at the centre, connecting seven core apps: {CORE.map((c) => c.label).join(", ")}. On the waitlist: {WAITLIST.map((a) => a.name).join(", ")}.
      </p>
    </div>
  );
}
