import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PayongMark } from "./Payong";
import CountUp from "./CountUp";
import { BayanGoTrack, PhoneSale, Chip } from "./Fragments";
import { APPS } from "@/lib/apps";
import DotField from "./DotField";

/* The full business loop every Guma One app plugs into. */
const LOOP = ["Get found", "Sell", "Get paid", "Deliver", "Sell again"];

const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
const EASE = [0.22, 1, 0.36, 1];
const url = (key) => APPS.find((a) => a.key === key)?.url;

/* The phone sits under the payong; the apps float around it on slowly turning rings. */
const FLOATERS = [
  { kind: "chip", img: "/logos/icon-gumaweb.webp", label: "GumaWeb", pos: "left-[6%] top-[-2%]", delay: 1.6, href: url("gumaweb") || "/apps/gumaweb" },
  { kind: "chip", img: "/logos/icon-aistudio.webp", label: "Guma AI Studio", pos: "right-[4%] top-[1%]", delay: 0.4, href: url("aistudio") || "/apps/aistudio" },
  { kind: "chip", img: "/logos/icon-gumakart.webp", label: "Guma Kart", pos: "left-[0%] top-[18%]", delay: 0, href: url("gumakart") },
  { kind: "chip", img: "/logos/icon-kuyaeddie.webp", label: "Kuya Eddie", pos: "right-[0%] top-[22%]", delay: 1.1, href: url("kuyaeddie") },
  { kind: "chip", img: "/logos/icon-printair.webp", label: "PrintAir", pos: "left-[2%] top-[48%]", delay: 2.2, href: url("printair") },
  { kind: "chip", img: "/logos/icon-bayango.webp", label: "BayanGo", pos: "right-[2%] top-[54%]", delay: 0.7, href: url("bayango") },
  { kind: "chip", img: "/logos/icon-veyron.webp", label: "Veyron POS", pos: "left-[0%] top-[76%]", delay: 1.9, href: url("veyron") },
  { kind: "card", C: BayanGoTrack, pos: "right-[-4%] bottom-[2%]", delay: 2.8, desk: true },
];

const DOTS = [
  ["top-[1%] left-1/2", "bg-sun", "w-4 h-4"],
  ["bottom-[6%] left-[18%]", "bg-mango", "w-3 h-3"],
  ["top-[38%] right-[0%]", "bg-night", "w-2.5 h-2.5"],
];

/*
  Lines from each app into the phone: orders flow in from the apps on the left
  and right, payouts and riders flow out at the bottom. Drawn in the orbit's
  own 100 x 102 box so they stay attached to the chips at every size.
*/
const FLOWS = [
  { d: "M17 3 Q32 9 46 40", dir: 1 },
  { d: "M83 6 Q69 12 54 40", dir: 1 },
  { d: "M12 79 Q30 76 46 62", dir: 1 },
  { d: "M11 21 Q28 21 47 44", dir: 1 },
  { d: "M89 25 Q72 24 53 44", dir: 1 },
  { d: "M13 51 Q30 58 46 52", dir: 1 },
  { d: "M87 57 Q70 63 54 54", dir: 1 },
  { d: "M53 72 Q67 78 80 86", dir: 1, desk: true },
];

function FlowLines({ reduce }) {
  return (
    <svg viewBox="0 0 100 102" preserveAspectRatio="none" className="absolute inset-0 w-full h-full z-[5] pointer-events-none" aria-hidden="true">
      {FLOWS.map((f, i) => (
        <g key={i} className={f.desk ? "hidden sm:inline" : undefined}>
          <path d={f.d} fill="none" stroke="#D6E4EE" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          <path d={f.d} fill="none" stroke={i % 2 ? "#2BA8E0" : "#6EAE1E"} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="g1-flow" style={{ animationDelay: `${-i * 0.3}s` }} />
          {!reduce && (
            <circle r="0.9" fill={i % 2 ? "#2BA8E0" : "#6EAE1E"}>
              <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${i * 0.45}s`} repeatCount="indefinite" path={f.d} />
            </circle>
          )}
        </g>
      ))}
    </svg>
  );
}

/* The whole scene leans a few degrees toward the pointer (mouse only). */
function useTilt(reduce) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 120, damping: 18 }), sy = useSpring(ry, { stiffness: 120, damping: 18 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      ry.set(nx * 8); rx.set(-ny * 6);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, rx, ry]);
  return { rotateX: sx, rotateY: sy, transformPerspective: 1400 };
}

/* The loop strip lights up one step at a time, round and round. */
function LoopSteps({ reduce }) {
  const [on, setOn] = useState(reduce ? -1 : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => !document.hidden && setOn((v) => (v + 1) % LOOP.length), 1500);
    return () => clearInterval(t);
  }, [reduce]);
  return LOOP.map((step, i) => (
    <li key={step} className="inline-flex items-center gap-2">
      <span className={`rounded-full px-3 py-1.5 transition-colors duration-500 ${on === i ? "bg-sunink text-white" : "bg-tone text-night"}`}>{step}</span>
      <span className={`transition-colors duration-500 ${on === i ? "text-sun" : "text-sunink"}`} aria-hidden="true">{i < LOOP.length - 1 ? "→" : "↺"}</span>
    </li>
  ));
}

function Orbit() {
  const reduce = useReducedMotion();
  const tilt = useTilt(reduce);
  return (
    <motion.div style={tilt} className="relative mx-auto w-full max-w-[620px] aspect-[1/1.02] [transform-style:preserve-3d]">
      <div className="absolute inset-[4%] rounded-full bg-tone g1-spin">
        {DOTS.map(([p, c, sz]) => (
          <span key={p} className={`absolute ${p} ${c} ${sz} rounded-full`} />
        ))}
      </div>
      <div className="absolute inset-[20%] rounded-full bg-tone-2 g1-spin-rev">
        <span className="absolute top-[8%] left-[12%] w-3 h-3 rounded-full bg-sun" />
        <span className="absolute bottom-[10%] right-[14%] w-2.5 h-2.5 rounded-full bg-mango" />
      </div>

      <FlowLines reduce={reduce} />

      <div className="absolute left-1/2 top-[3%] -translate-x-1/2 z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        >
          <div className="flex flex-col items-center origin-top scale-[0.66] sm:scale-[0.86] lg:scale-[0.88] xl:scale-100">
            <PayongMark className="w-[270px] -mb-5 relative z-10" />
            <PhoneSale />
          </div>
        </motion.div>
      </div>

      {FLOATERS.map((f, i) => {
        const Tag = f.href ? "a" : "div";
        const link = !f.href ? {} : f.href.startsWith("http") ? { href: f.href, target: "_blank", rel: "noopener" } : { href: f.href };
        return (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 + i * 0.12 }}
            className={`absolute z-20 ${f.pos} ${f.desk ? "hidden sm:block" : ""}`}
          >
            <div className={f.kind === "card" ? "origin-center scale-[0.8] lg:scale-[0.86] xl:scale-[0.92]" : "origin-center scale-[0.85] sm:scale-100"}>
              <div className="g1-float" style={{ animationDelay: `-${f.delay}s` }}>
                <Tag {...link} data-ui className="block transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.04]">
                  {f.kind === "chip" ? <Chip img={f.img} label={f.label} /> : <f.C />}
                </Tag>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function Hero() {
  const live = APPS.filter((a) => a.url && (a.status === "live" || a.status === "beta"));
  const reduce = useReducedMotion();
  const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease: EASE } });
  return (
    <section className="relative bg-white text-night pt-20 overflow-hidden">
      <DotField rest="72% 45%" />
      <div className="relative max-w-7xl mx-auto px-6 pt-12 lg:pt-20 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-6">
          <motion.h1 {...fade(0.1)} className="t-display lg:!text-[clamp(3rem,1.6rem+3.2vw,4.75rem)] max-w-[20ch]">
            <span className="block">Sell, get&nbsp;paid, deliver.</span>
            <span className="block">All in one place.</span>
            <span className="block text-sunink">
              <span className="relative inline-block">
                Free to start.
                <svg viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute left-0 -bottom-[0.12em] w-full h-[0.2em] overflow-visible" aria-hidden="true">
                  <motion.path
                    d="M3 10 C 70 3, 170 2, 297 7"
                    fill="none" stroke="#6EAE1E" strokeWidth="6" strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
                  />
                </svg>
              </span>
            </span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-8 t-lead text-night max-w-[34ch]">
            Your online store, payments, printing, riders and repeat customers, connected in one loop for Filipino small businesses. One free account runs it all.
          </motion.p>
          <motion.ol {...fade(0.25)} aria-label="The Guma One business loop" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 t-small font-semibold text-night">
            <LoopSteps reduce={reduce} />
          </motion.ol>
          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button onClick={() => scrollTo("#apps")} className="group inline-flex items-center gap-2 rounded-full bg-sunink text-white px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]">
              Start free <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollTo("#engine")} className="font-semibold text-night underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-night transition-colors">
              How it works
            </button>
            <Link to="/investors" className="font-semibold text-slate2 hover:text-night transition-colors">
              Investor? See the case &rarr;
            </Link>
          </motion.div>
          <motion.div {...fade(0.4)} className="mt-12">
            <p className="text-slate2">
              <span className="font-spartan font-bold t-lead tracking-[-0.03em] text-night"><CountUp to={APPS.length} /></span> apps, one account
              <span className="mx-3 text-tone-3" aria-hidden="true">·</span>
              <span className="font-spartan font-bold t-lead tracking-[-0.03em] text-night"><CountUp to={live.length} /></span> live today
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {live.map((a) => (
                <a key={a.key} href={a.url} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 rounded-full bg-tone px-4 py-2 font-semibold text-night transition-colors hover:bg-night hover:text-white">
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-leaf text-leaf g1-pulse" aria-hidden="true" />
                  {a.name}
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <Orbit />
        </div>
      </div>
    </section>
  );
}
