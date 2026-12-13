import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CountUp from "./CountUp";
import AppWheel from "./AppWheel";
import { APPS, CORE_APPS } from "@/tl/lib/apps";
import DotField from "./DotField";

/* The full business loop every Guma One app plugs into. */
const LOOP = ["Get found", "Sell", "Get paid", "Deliver", "Sell again"];

const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
const EASE = [0.22, 1, 0.36, 1];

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

export default function Hero() {
  const live = APPS.filter((a) => a.url && (a.status === "live" || a.status === "beta"));
  const reduce = useReducedMotion();
  const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease: EASE } });
  return (
    <section className="relative bg-white text-night pt-20 overflow-hidden">
      <DotField rest="72% 45%" />
      <div className="relative max-w-7xl mx-auto px-6 pt-12 lg:pt-20 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-6">
          <motion.p {...fade(0)} className="mb-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-night px-4 py-2.5 text-white">
            <span className="font-spartan font-bold tracking-[-0.01em]">Guma One:</span>
            <span className="font-semibold text-sun-2">AI-engineered.</span>
            <span className="font-semibold text-[#7FD0F2]">Human-led.</span>
            <span className="text-haze">Business optimization for SMBEs.</span>
          </motion.p>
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
            Your online store, payments, printing, riders and repeat customers, built to work as one loop for Filipino small businesses. Start free with the app you need today.
          </motion.p>
          <motion.ol {...fade(0.25)} aria-label="The Guma One business loop" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 t-small font-semibold text-night">
            <LoopSteps reduce={reduce} />
          </motion.ol>
          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button onClick={() => scrollTo("#apps")} className="group inline-flex items-center gap-2 rounded-full bg-sunink text-white px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]">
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
              <span className="font-spartan font-bold t-lead tracking-[-0.03em] text-night"><CountUp to={CORE_APPS.length} /></span> core apps, one ecosystem
              <span className="mx-3 text-tone-3" aria-hidden="true">·</span>
              <span className="font-spartan font-bold t-lead tracking-[-0.03em] text-night"><CountUp to={live.length} /></span> to try today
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
          <AppWheel />
        </div>
      </div>
    </section>
  );
}
